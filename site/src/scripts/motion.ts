/*
 * All scroll motion. Lenis runs on the GSAP ticker, so scrolling and effects share one clock.
 * Only transform and opacity are animated here, and the menu bar's size in its own CSS. With reduced motion none of this is loaded, and
 * without it everything is simply visible.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "power3.out" });

const COMPACT_AFTER_PX = 120;

function startLenis(): void {
  const lenis = new Lenis({ lerp: 0.085, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  const bar = document.querySelector("header.bar")!;
  lenis.on("scroll", ({ scroll, direction }) => {
    if (scroll < COMPACT_AFTER_PX || direction < 0) bar.classList.remove("compact");
    else if (direction > 0) bar.classList.add("compact");
  });
  gsap.ticker.add((seconds) => lenis.raf(seconds * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** The headline sinks back while the demo slides over it. */
function moveHero(): void {
  gsap.to(".hero .intro", {
    y: 110,
    opacity: 0.15,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom 15%",
      scrub: true,
    },
  });
}

/** The strokes slide behind the glass, which is what makes the glass read as glass. */
function moveStrokes(): void {
  for (const [stroke, x] of [
    [".stroke.one", 420],
    [".stroke.two", 620],
  ] as const) {
    gsap.fromTo(
      stroke,
      { x },
      {
        x: -x * 0.6,
        ease: "none",
        scrollTrigger: {
          trigger: "#demo",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  }
}

/** The panes arrive at different speeds. The switch stays still, because it is sticky on phones. */
function moveStage(): void {
  for (const [pane, y] of [
    [".window", 90],
    [".list", 170],
  ] as const) {
    gsap.from(pane, {
      y,
      ease: "none",
      scrollTrigger: {
        trigger: ".stage",
        start: "top bottom",
        end: "top 25%",
        scrub: true,
      },
    });
  }
}

function revealText(): void {
  for (const heading of document.querySelectorAll(
    ".item h2, .panels h2, .details h2",
  )) {
    SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.1,
          scrollTrigger: { trigger: heading, start: "top 85%", once: true },
        }),
    });
  }
  for (const row of document.querySelectorAll(
    ".item picture, .item li, .emi, .panels figure, .details li, .details .data p, .details dl div",
  )) {
    gsap.from(row, {
      y: 36,
      opacity: 0,
      duration: 0.9,
      scrollTrigger: { trigger: row, start: "top 92%", once: true },
    });
  }
}

/** The haiku is read out line by line. */
function readHaiku(): void {
  gsap.fromTo(
    ".haiku span",
    { opacity: 0.14, x: -28 },
    {
      opacity: 1,
      x: 0,
      ease: "none",
      stagger: 0.6,
      scrollTrigger: {
        trigger: ".haiku",
        start: "top 90%",
        endTrigger: "footer",
        end: "bottom bottom", // the last line is lit just as the page ends
        scrub: true,
      },
    },
  );
}

startLenis();
void document.fonts.ready.then(() => {
  moveHero();
  moveStrokes();
  moveStage();
  revealText();
  readHaiku();
});

// The demo grows and shrinks as marks go on and off, which moves everything below it.
let timer = 0;
new ResizeObserver(() => {
  clearTimeout(timer);
  timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
}).observe(document.querySelector("#shop")!);
