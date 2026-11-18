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

// Preguntas frecuentes: abre y cierra cada <details> animando la altura
const animateFaq = () => {
  document.querySelectorAll<HTMLDetailsElement>("details.faq-item").forEach((details) => {
    const summary = details.querySelector("summary");
    const content = details.querySelector<HTMLElement>("[data-faq-content]");
    if (!summary || !content) return;

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      gsap.killTweensOf(content);

      if (details.open) {
        gsap.to(content, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            details.open = false;
            gsap.set(content, { clearProps: "all" });
          },
        });
      } else {
        details.open = true;
        gsap.fromTo(
          content,
          { height: 0, opacity: 0, overflow: "hidden" },
          {
            height: "auto",
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
            onComplete: () => gsap.set(content, { clearProps: "all" }),
          },
        );
      }
    });
  });
};

export const initAnimations = () => {
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    animateHero();
    animateFaq();
  });
};
