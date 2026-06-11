import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroMarquee = document.querySelector(".hero-marquee");

if (!reducedMotion) {
  gsap.set(".hero-word", { y: -40, opacity: 0 });
  gsap.set(".hero-image", { clipPath: "inset(0 100% 0 0)" });
  gsap.set(".hero-actions .button", { scale: 0.9, opacity: 0 });
}

const playHeroEntrance = () => {
  if (reducedMotion) {
    heroMarquee?.classList.add("is-running");
    return;
  }

  gsap.timeline({ onComplete: () => heroMarquee?.classList.add("is-running") })
    .to(".hero-word", { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }, 0)
    .to(".hero-image", { clipPath: "inset(0 0% 0 0)", duration: 0.78, ease: "power4.inOut" }, 0.08)
    .to(".hero-actions .button", { scale: 1, opacity: 1, duration: 0.38, stagger: 0.08, ease: "power3.out" }, 0.72);
};

const finishPreloader = () => {
  document.body.classList.remove("is-loading");
  document.querySelector(".preloader")?.remove();
  playHeroEntrance();
  ScrollTrigger.refresh();
};

if (reducedMotion) {
  finishPreloader();
} else {
  const ragaNames = gsap.utils.toArray(".preloader-ragas span");
  const preloaderTimeline = gsap.timeline({ onComplete: finishPreloader });

  preloaderTimeline
    .fromTo(".preloader-mark", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "power4.out" })
    .set(ragaNames[0], { opacity: 1 }, 0.35)
    .set(ragaNames[0], { opacity: 0 }, 0.75)
    .set(ragaNames[1], { opacity: 1 }, 0.75)
    .set(ragaNames[1], { opacity: 0 }, 1.15)
    .set(ragaNames[2], { opacity: 1 }, 1.15)
    .set(ragaNames[2], { opacity: 0 }, 1.55)
    .to(".preloader-content", { opacity: 0, duration: 0.18 }, 1.55)
    .to(".preloader-panel-top", { yPercent: -100, duration: 0.62, ease: "power4.inOut" }, 1.62)
    .to(".preloader-panel-bottom", { yPercent: 100, duration: 0.62, ease: "power4.inOut" }, 1.62);
}

menuButton?.addEventListener("click", () => {
  const open = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

ScrollTrigger.create({
  start: "top -80",
  end: 99999,
  toggleClass: { targets: header, className: "is-scrolled" },
});

if (!reducedMotion) {
  gsap.from(".instruments .section-heading > *", {
    scrollTrigger: { trigger: ".instruments", start: "top 80%" },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.08,
    ease: "power4.out",
  });

  gsap.from(".instrument", {
    scrollTrigger: { trigger: ".instruments", start: "top 80%" },
    y: 80,
    opacity: 0,
    duration: 0.85,
    stagger: 0.12,
    ease: "power4.out",
  });

  gsap.timeline({ scrollTrigger: { trigger: ".coaching", start: "top 80%" } })
    .from(".coach-photo", { x: -100, opacity: 0, duration: 0.9, ease: "power4.out" }, 0)
    .from(".coach-copy", { x: 100, opacity: 0, duration: 0.9, ease: "power4.out" }, 0)
    .from(".coach-copy > .section-number, .coach-copy h2", { y: 60, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power4.out" }, 0.12);

  gsap.from(".sessions-title > *, .sessions > .section-number", {
    scrollTrigger: { trigger: ".sessions", start: "top 80%" },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.08,
    ease: "power4.out",
  });

  gsap.timeline({ scrollTrigger: { trigger: ".sessions", start: "top 80%" } })
    .from(".session-list a", { y: 32, opacity: 0, duration: 0.65, stagger: 0.1, ease: "power3.out" }, 0.15)
    .from(".event-underline", { scaleX: 0, duration: 0.55, stagger: 0.1, ease: "power3.out" }, 0.15);
}
