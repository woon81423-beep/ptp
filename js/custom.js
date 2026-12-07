gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

let smoother = ScrollSmoother.create({
  smooth: 1,
  effects: true,
  normalizeScroll: true,
});

const sections = gsap.utils.toArray(".conteiner section");
const triggers = sections.map((sec) =>
  ScrollTrigger.create({ trigger: sec, start: "top top" })
);

ScrollTrigger.create({
  snap: {
    snapTo: (progress) => {
      const max = ScrollTrigger.maxScroll(window);
      const y = progress * max;
      const starts = triggers.map((t) => t.start);

      // visual 구간은 자유 스크롤, 그 뒤부터 스냅
      if (y < starts[0]) return progress;

      return gsap.utils.snap(starts, y) / max;
    },
    duration: { min: 0.2, max: 0.6 },
    delay: 0.1,
    ease: "power1.inOut",
  },
});

gsap.to(".title", {
  opacity: 0,
  scrollTrigger: {
    trigger: ".visual",
    start: "bottom center",
    end: "bottom-=500 top",
    scrub: true,
  },
});

// con01 page01 text
let split, animation;

function setup() {
  animation && animation.revert();
  split && split.revert();

  split = SplitText.create(".text", { type: "chars" });

  animation = gsap.from(split.chars, {
    x: 150,
    opacity: 0,
    ease: "power4",
    stagger: 0.04,
    scrollTrigger: {
      trigger: ".text",
      start: "top 85%",
      end:"top 15%",
      scrub: true,
      // markers: true,
    },
  });
}

document.fonts.ready.then(() => {
  setup();
  window.addEventListener("resize", setup);
});