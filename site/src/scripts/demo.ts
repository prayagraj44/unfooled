/*
 * Drives the switches beside the example shop. The frame runs the real extension on settings that
 * live only in that frame (see public/demo/shim.js), and reports back what it found.
 */
interface Report {
  unfooledDemo: "report";
  height: number;
  prices: number;
  tricks: number;
  kinds: Record<string, number>;
}
/** Sent on by the frame, so that Lenis can keep the page gliding. */
interface Wheel extends Pick<WheelEvent, "deltaX" | "deltaY" | "deltaMode"> {
  unfooledDemo: "wheel";
}

const START_DELAY_MS = 900;

const frame = document.querySelector<HTMLIFrameElement>("#shop")!;
const main = document.querySelector<HTMLInputElement>("#main")!;
const summary = document.querySelector<HTMLElement>("#summary")!;
const rows = [...document.querySelectorAll<HTMLInputElement>("[data-pattern]")];
const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
const offText = summary.textContent!;
const onText = summary.dataset.on!;
let wasUsed = false;

let isConnected = false;
let hasMoved = false;
for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
  addEventListener(type, () => (hasMoved = true), { once: true, passive: true });
}

function send(message: object): void {
  // The frame holds nothing private, and its origin is opaque where the page is previewed.
  frame.contentWindow?.postMessage(message, "*");
}

function save(): void {
  send({
    unfooledDemo: "save",
    change: {
      isPaused: !main.checked,
      disabled: rows
        .filter((row) => !row.checked)
        .map((row) => row.dataset.pattern),
    },
  });
}

function turnOn(): void {
  if (wasUsed) return;
  main.checked = true;
  save();
}

/** The shop's height is known late, and moves what a link such as /#data has already jumped to. */
function resize(height: number): void {
  if (frame.height === `${height}`) return;
  frame.height = `${height}`;
  if (hasMoved || !location.hash) return;
  document
    .getElementById(location.hash.slice(1))
    ?.scrollIntoView({ behavior: "instant" });
}

function show({ height, prices, tricks, kinds }: Report): void {
  resize(height);
  const text = main.checked
    ? onText.replace("{prices}", `${prices}`).replace("{tricks}", `${tricks}`)
    : offText;
  if (summary.textContent !== text) summary.textContent = text;
  for (const row of rows) {
    const id = row.dataset.pattern!;
    const count = id === "honestPrice" ? prices : (kinds[id] ?? 0);
    const tag = document.querySelector(`[data-count="${id}"]`)!;
    tag.textContent = main.checked && row.checked && count ? `${count}` : "";
  }
}

/** Runs once the frame has answered, so the switches never do nothing. */
function connect(): void {
  main.disabled = false;
  main.addEventListener("change", () => {
    wasUsed = true;
    save();
  });
  for (const row of rows) {
    row.disabled = false;
    row.addEventListener("change", () => {
      wasUsed = true;
      if (row.checked) main.checked = true;
      save();
    });
  }

  if (isStill) {
    turnOn();
    return;
  }
  // The shop's own version shows first. The marks follow once the visitor is looking at it.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setTimeout(turnOn, START_DELAY_MS);
    },
    { rootMargin: "0px 0px -45% 0px" },
  );
  observer.observe(frame);
}

window.addEventListener(
  "message",
  ({ source, data }: MessageEvent<Report | Wheel>) => {
    if (source !== frame.contentWindow) return;
    if (data?.unfooledDemo === "wheel") {
      const { deltaX, deltaY, deltaMode } = data;
      const init = {
        deltaX,
        deltaY,
        deltaMode,
        bubbles: true,
        cancelable: true,
      };
      frame.dispatchEvent(new WheelEvent("wheel", init));
    }
    if (data?.unfooledDemo !== "report") return;
    if (!isConnected) {
      isConnected = true;
      connect();
    }
    show(data);
  },
);

const askForReport = () => send({ unfooledDemo: "hello", isSmooth: !isStill });
frame.addEventListener("load", askForReport);
askForReport();
