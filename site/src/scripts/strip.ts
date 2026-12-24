/* The two buttons above the strip of panel pictures. */
const strip = document.querySelector<HTMLElement>("#panel ul")!;
const steps = document.querySelector<HTMLElement>("#panel .steps")!;
const buttons = [...steps.querySelectorAll<HTMLButtonElement>("button")];

function showEnds(): void {
  const end = strip.scrollWidth - strip.clientWidth;
  steps.hidden = end <= 1;
  buttons[0].disabled = strip.scrollLeft <= 1;
  buttons[1].disabled = strip.scrollLeft >= end - 1;
}
for (const button of buttons) {
  button.addEventListener("click", () => {
    const [first, second] = strip.children as HTMLCollectionOf<HTMLElement>;
    const width = second.offsetLeft - first.offsetLeft;
    const count = Math.max(1, Math.floor(strip.clientWidth / width) - 1);
    strip.scrollBy({ left: Number(button.dataset.step) * width * count });
  });
}
strip.addEventListener("scroll", showEnds, { passive: true });
new ResizeObserver(showEnds).observe(strip);
