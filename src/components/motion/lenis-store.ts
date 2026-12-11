import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTarget(target: string) {
  const element = document.querySelector(target);
  if (!(element instanceof HTMLElement)) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset: 0 });
    return;
  }

  element.scrollIntoView({ behavior: "smooth", block: "start" });
}
