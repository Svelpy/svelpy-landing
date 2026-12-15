// animations.ts — Movimiento de la landing (GSAP + SplitText + ScrollTrigger)
//
// Hay un solo momento de movimiento automático: la entrada del hero. El titular
// se escribe letra por letra y de cada letra saltan migajas con los colores del
// isotipo, que vuelan hasta él y lo van armando: la primera mitad del titular
// arma el "<" y la segunda el ">".
// El resto del movimiento responde a acciones de la persona: el isotipo del hero
// sigue al mouse, los isotipos de fondo se desplazan con el scroll y las
// preguntas frecuentes se abren animando su altura.
// (Otras animaciones viven en su componente: cambio de tema en ThemeToggle,
// corchetes de Servicios y botón de enviar en Contact, con CSS.)
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

// ScrollTrigger solo hace falta para el parallax de los isotipos de fondo, que
// están lejos del hero: se descarga aparte para que la entrada arranque antes.
gsap.registerPlugin(SplitText);

const EASE = "power3.out";
const { random } = gsap.utils;

// Ritmo de escritura
const START_DELAY = 0.25; // s antes de la primera letra
const CHAR_STEP = 0.038; // s entre letras, con ±30 % de variación, como al teclear
const WORD_PAUSE = 0.07; // pausa extra al terminar cada palabra
const CRUMBS_PER_CHAR = 3;

// Isotipo en unidades del viewBox: cada trazo es una recta que nace en el
// vértice de su corchete, de 112 de grosor y con las puntas redondas.
const STROKE_WIDTH = 112;
const CAP = STROKE_WIDTH / 2;

type Point = { x: number; y: number };

type Stroke = {
  path: SVGPathElement;
  bracket: string;
  from: Point;
  dir: Point; // dirección del trazo (unitaria)
  normal: Point; // perpendicular, para repartir las migajas a lo ancho
  length: number;
  crumbs: number; // migajas que recibe en total
  target: number; // hasta dónde debe llegar el dibujo (0–1)
  progress: number; // cuánto está dibujado (0–1)
  width: number; // grosor actual
};

const toStroke = (path: SVGPathElement): Stroke => {
  const [x1, y1, x2, y2] = (path.getAttribute("d")?.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const length = Math.hypot(x2 - x1, y2 - y1);
  const dir = { x: (x2 - x1) / length, y: (y2 - y1) / length };
  return {
    path,
    bracket: path.dataset.stroke ?? "",
    from: { x: x1, y: y1 },
    dir,
    normal: { x: -dir.y, y: dir.x },
    length,
    crumbs: 0,
    target: 0,
    progress: 0,
    width: STROKE_WIDTH,
  };
};

// Dibuja el trazo desde el vértice hasta `progress`, con el grosor actual
const draw = (stroke: Stroke) => {
  const style = stroke.path.style;
  style.strokeDasharray = `${stroke.progress * stroke.length} ${stroke.length * 4}`;
  style.strokeWidth = String(stroke.width);
};

// `onReady` se llama cuando el hero queda completo, animado o no
const animateHero = async (onReady: () => void) => {
  const hero = document.querySelector<HTMLElement>("#hero");
  const title = document.querySelector<HTMLElement>("[data-hero-title]");
  const mark = document.querySelector<SVGSVGElement>("[data-hero-mark]");
  const layer = document.querySelector<HTMLElement>("[data-hero-crumbs]");
  const caret = document.querySelector<HTMLElement>("[data-hero-caret]");
  const fades = document.querySelectorAll<HTMLElement>("[data-hero-fade]");
  if (!hero || !title || !mark || !layer || !caret) return;

  const strokes = [...mark.querySelectorAll<SVGPathElement>("[data-stroke]")].map(toStroke);

  // Desactiva la red de seguridad de global.css: desde aquí manda el script
  hero.dataset.animated = "";

  const showStatic = () => {
    gsap.set(title, { visibility: "visible" });
    gsap.set(fades, { opacity: 1 });
    strokes.forEach((stroke) => (stroke.path.style.visibility = "visible"));
    onReady();
  };

  // Recargando a mitad de página el hero no se ve, y si la página tardó mucho en
  // cargar la entrada ya no aporta: en ambos casos se muestra sin animar.
  if (window.scrollY > window.innerHeight * 0.5 || performance.now() > 2500) {
    showStatic();
    return;
  }

  // Con las fuentes ya cargadas las letras no cambian de forma mientras se escriben
  await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1000))]);

  const split = SplitText.create(title, { type: "words,chars" });
  const chars = split.chars as HTMLElement[];
  if (!chars.length) {
    split.revert();
    showStatic();
    return;
  }

  // La última letra de cada palabra lleva una pausa extra
  const wordEnds = new Set(
    chars.filter((char, i) => chars[i + 1]?.parentElement !== char.parentElement),
  );

  // Reparto: cada letra suelta varias migajas hacia los dos trazos de su corchete
  // (primera mitad del titular "<", segunda ">"). Cada migaja sabe en qué punto
  // del trazo aterriza, así el trazo crece en orden desde el vértice.
  const half = Math.ceil(chars.length / 2);
  const plans = chars.map((_, i) => {
    const pair = strokes.filter((stroke) => stroke.bracket === (i < half ? "open" : "close"));
    return Array.from({ length: CRUMBS_PER_CHAR }, (_, k) => {
      const stroke = pair[(i * CRUMBS_PER_CHAR + k) % pair.length];
      return { stroke, index: stroke.crumbs++ };
    });
  });
  const totalCrumbs = chars.length * CRUMBS_PER_CHAR;
  let landed = 0;

  gsap.set(chars, { opacity: 0 });
  gsap.set(title, { visibility: "visible" });
  strokes.forEach((stroke) => {
    stroke.progress = 0;
    draw(stroke);
  });

  const fontSize = parseFloat(getComputedStyle(title).fontSize);
  gsap.set(caret, { width: Math.max(2, fontSize * 0.05) });

  const placeCaret = (char: HTMLElement, side: "before" | "after") => {
    const origin = hero.getBoundingClientRect();
    const box = char.getBoundingClientRect();
    const x = side === "after" ? box.right + fontSize * 0.06 : box.left - fontSize * 0.08;
    gsap.set(caret, {
      x: x - origin.left,
      y: box.top - origin.top + box.height * 0.1,
      height: box.height * 0.82,
      opacity: 1,
    });
  };

  const finish = () => {
    strokes.forEach((stroke) => {
      stroke.path.style.removeProperty("stroke-dasharray");
      stroke.path.style.removeProperty("stroke-width");
    });
    // Pulso suave: el isotipo quedó completo
    gsap.fromTo(
      mark,
      { scale: 1 },
      { scale: 1.035, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "50% 50%" },
    );
    onReady();
  };

  // La migaja llega: el trazo aparece (la primera vez, con un pequeño rebote)
  // y crece hasta el punto donde aterrizó.
  const land = (stroke: Stroke, reach: number, crumbWidth: number) => {
    if (stroke.path.style.visibility !== "visible") {
      stroke.path.style.visibility = "visible";
      stroke.width = crumbWidth;
      gsap.to(stroke, {
        width: STROKE_WIDTH,
        duration: 0.45,
        ease: "back.out(2.5)",
        onUpdate: () => draw(stroke),
      });
    }
    if (reach > stroke.target) {
      stroke.target = reach;
      gsap.to(stroke, {
        progress: reach,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: () => draw(stroke),
      });
    }
    if (++landed === totalCrumbs) gsap.delayedCall(0.25, finish);
  };

  // Migajas de una letra: saltan de la letra y vuelan en arco hasta la punta
  // del trazo que les toca, con el color de ese trazo.
  const spawnCrumbs = (char: HTMLElement, plan: (typeof plans)[number]) => {
    const matrix = mark.getScreenCTM();
    if (!matrix) return;
    const origin = hero.getBoundingClientRect();
    const box = char.getBoundingClientRect();
    const scale = Math.hypot(matrix.a, matrix.b);
    const baseSize = gsap.utils.clamp(4, 11, STROKE_WIDTH * scale * 0.2);

    plan.forEach(({ stroke, index }) => {
      const reach = (index + 1) / stroke.crumbs;
      const along = reach * stroke.length + CAP * 0.8;
      const across = random(-0.55, 0.55) * CAP;
      const target = new DOMPoint(
        stroke.from.x + stroke.dir.x * along + stroke.normal.x * across,
        stroke.from.y + stroke.dir.y * along + stroke.normal.y * across,
      ).matrixTransform(matrix);

      const size = baseSize * random(0.6, 1.15);
      const crumb = document.createElement("span");
      Object.assign(crumb.style, {
        position: "absolute",
        top: "0",
        left: "0",
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        background: getComputedStyle(stroke.path).stroke,
        willChange: "transform",
      });
      layer.append(crumb);

      const start = {
        x: box.left - origin.left + random(0.15, 0.85) * box.width - size / 2,
        y: box.top - origin.top + random(0.3, 0.8) * box.height - size / 2,
      };
      const pop = {
        x: start.x + random(-0.6, 0.6) * box.width,
        y: start.y - random(0.15, 0.55) * box.height,
      };
      const end = { x: target.x - origin.left - size / 2, y: target.y - origin.top - size / 2 };

      // Curva cuadrática con el punto de control desplazado a un lado al azar
      const dx = end.x - pop.x;
      const dy = end.y - pop.y;
      const distance = Math.hypot(dx, dy) || 1;
      const bend = random(-0.35, 0.35) * distance;
      const control = {
        x: pop.x + dx / 2 - (dy / distance) * bend,
        y: pop.y + dy / 2 + (dx / distance) * bend,
      };

      const setX = gsap.quickSetter(crumb, "x", "px");
      const setY = gsap.quickSetter(crumb, "y", "px");
      const flight = { t: 0 };

      gsap
        .timeline({
          onComplete: () => {
            crumb.remove();
            land(stroke, reach, size / scale);
          },
        })
        .fromTo(
          crumb,
          { x: start.x, y: start.y, scale: 0 },
          { x: pop.x, y: pop.y, scale: 1, duration: random(0.18, 0.28), ease: "power2.out" },
        )
        .to(flight, {
          t: 1,
          duration: random(0.6, 0.85),
          ease: "power2.in",
          onUpdate: () => {
            const t = flight.t;
            const u = 1 - t;
            setX(u * u * pop.x + 2 * u * t * control.x + t * t * end.x);
            setY(u * u * pop.y + 2 * u * t * control.y + t * t * end.y);
          },
        });
    });
  };

  const typeChar = (char: HTMLElement, i: number) => {
    gsap.to(char, { opacity: 1, duration: 0.08, ease: "none" });
    placeCaret(char, "after");
    spawnCrumbs(char, plans[i]);
  };

  // Escritura: una llamada por letra en su momento, con ritmo irregular
  const timeline = gsap.timeline({ delay: START_DELAY });
  timeline.call(placeCaret, [chars[0], "before"], 0);

  let time = 0.2;
  chars.forEach((char, i) => {
    timeline.call(typeChar, [char, i], time);
    time += CHAR_STEP * random(0.7, 1.3) + (wordEnds.has(char) ? WORD_PAUSE : 0);
  });

  // Descripción y botones aparecen cuando el titular está por terminar
  timeline.fromTo(
    fades,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: EASE },
    time * 0.8,
  );

  // El cursor parpadea dos veces y se va
  timeline
    .set(caret, { opacity: 0 }, time + 0.35)
    .set(caret, { opacity: 1 }, time + 0.75)
    .set(caret, { opacity: 0 }, time + 1.15)
    .set(caret, { opacity: 1 }, time + 1.55)
    .to(caret, { opacity: 0, duration: 0.3 }, time + 1.95);
};

// Hero: el isotipo sigue al mouse. Los dos corchetes se desplazan hacia el
// cursor (el "<" un poco menos, como si estuviera más lejos) y se separan sobre
// su diagonal cuando el cursor se acerca. Solo con mouse, una vez armado.
const VIEWBOX_SIZE = 912;
const BRACKET_AXIS = { x: 0.897, y: 0.441 }; // del centro del "<" al del ">"
const FOLLOW_REACH = 14; // px máximos hacia el cursor
const FOLLOW_SPREAD = 10; // px máximos de separación entre corchetes

const followCursor = () => {
  const hero = document.querySelector<HTMLElement>("#hero");
  const mark = document.querySelector<SVGSVGElement>("[data-hero-mark]");
  const open = mark?.querySelector<SVGGElement>("[data-bracket='open']");
  const close = mark?.querySelector<SVGGElement>("[data-bracket='close']");
  if (!hero || !mark || !open || !close) return;

  const quick = (target: Element) => ({
    x: gsap.quickTo(target, "x", { duration: 0.8, ease: "power3" }),
    y: gsap.quickTo(target, "y", { duration: 0.8, ease: "power3" }),
  });
  const moveOpen = quick(open);
  const moveClose = quick(close);

  // Valores en unidades del viewBox (los corchetes son grupos del SVG)
  const place = (shift: Point, spread: number) => {
    moveOpen.x(shift.x * 0.6 - BRACKET_AXIS.x * spread);
    moveOpen.y(shift.y * 0.6 - BRACKET_AXIS.y * spread);
    moveClose.x(shift.x + BRACKET_AXIS.x * spread);
    moveClose.y(shift.y + BRACKET_AXIS.y * spread);
  };

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const box = mark.getBoundingClientRect();
    if (!box.width) return;
    const units = VIEWBOX_SIZE / box.width;
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    const distance = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, distance / box.width) * FOLLOW_REACH * units;
    const near = gsap.utils.clamp(0, 1, 1 - distance / (box.width * 1.6));
    place({ x: (dx / distance) * reach, y: (dy / distance) * reach }, near * FOLLOW_SPREAD * units);
  });

  hero.addEventListener("pointerleave", () => place({ x: 0, y: 0 }, 0));
};

// Isotipos de fondo (Nosotros, Contacto): al hacer scroll se mueven más lento
// que el contenido y giran apenas, para dar profundidad.
const parallaxBackdrops = async (context: gsap.Context) => {
  const backdrops = gsap.utils.toArray<HTMLElement>("[data-backdrop]");
  if (!backdrops.length) return;
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);
  // Se agrega al contexto de matchMedia para que se deshaga si cambia la preferencia
  context.add(() => backdrops.forEach((backdrop) => {
    gsap.fromTo(
      backdrop,
      { yPercent: -7, rotate: -3 },
      {
        yPercent: 7,
        rotate: 3,
        ease: "none",
        scrollTrigger: {
          trigger: backdrop.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      },
    );
  }));
};

// Preguntas frecuentes: abre y cierra cada <details> animando la altura.
// Solo una queda abierta a la vez.
const animateFaq = () => {
  const items = [...document.querySelectorAll<HTMLDetailsElement>("details.faq-item")];
  const contentOf = (details: HTMLDetailsElement) =>
    details.querySelector<HTMLElement>("[data-faq-content]");

  // El atributo name cierra las demás de golpe; aquí lo hacemos con animación
  items.forEach((details) => details.removeAttribute("name"));

  const close = (details: HTMLDetailsElement) => {
    const content = contentOf(details);
    if (!content) return;
    gsap.killTweensOf(content);
    gsap.to(content, {
      height: 0,
      paddingBottom: 0,
      opacity: 0,
      overflow: "hidden",
      duration: 0.3,
      ease: "power2.inOut",
      onComplete: () => {
        details.open = false;
        gsap.set(content, { clearProps: "all" });
      },
    });
  };

  const open = (details: HTMLDetailsElement) => {
    const content = contentOf(details);
    if (!content) return;
    gsap.killTweensOf(content);
    gsap.set(content, { clearProps: "all" });
    details.open = true;
    gsap.from(content, {
      height: 0,
      paddingBottom: 0,
      opacity: 0,
      overflow: "hidden",
      duration: 0.4,
      ease: "power2.out",
      clearProps: "all",
    });
  };

  items.forEach((details) => {
    details.querySelector("summary")?.addEventListener("click", (event) => {
      event.preventDefault();
      if (details.open) {
        close(details);
        return;
      }
      items.filter((other) => other !== details && other.open).forEach(close);
      open(details);
    });
  });
};

export const initAnimations = () => {
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", (context) => {
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    animateHero(() => {
      if (hasMouse) followCursor();
    });
    animateFaq();
    parallaxBackdrops(context);
  });
};
