// animations.ts — Movimiento de la landing (GSAP + SplitText)
//
// Hay un solo momento de movimiento automático: la entrada del hero, donde el
// corchete "<" y el ">" del isotipo se cierran mientras sube el titular.
// El resto del movimiento responde a acciones de la persona (abrir una pregunta).
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const EASE = "power3.out";

const animateHero = () => {
  const title = document.querySelector<HTMLElement>("[data-hero-title]");
  if (!title) return;

  // Recargando a mitad de página el hero no se ve: se muestra sin animar
  if (window.scrollY > window.innerHeight * 0.5) {
    gsap.set(title, { visibility: "visible" });
    gsap.set("[data-hero-fade], [data-mark]", { opacity: 1 });
    return;
  }

  // Corchetes: cada mitad llega desde su lado y se encaja con la otra
  gsap
    .timeline({ defaults: { ease: EASE, duration: 1.1 } })
    .fromTo("[data-mark='open']", { x: -220, opacity: 0 }, { x: 0, opacity: 1 }, 0.1)
    .fromTo("[data-mark='close']", { x: 220, opacity: 0 }, { x: 0, opacity: 1 }, 0.1)
    .fromTo(
      "[data-hero-fade]",
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
      0.6,
    );

  // Titular por líneas. autoSplit vuelve a dividir cuando cargan las fuentes o
  // cambia el ancho, así los cortes de línea siempre son los reales.
  SplitText.create(title, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit(self) {
      gsap.set(title, { visibility: "visible" });
      return gsap.from(self.lines, {
        yPercent: 105,
        duration: 0.9,
        ease: EASE,
        stagger: 0.09,
      });
    },
  });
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
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    animateHero();
    animateFaq();
  });
};
