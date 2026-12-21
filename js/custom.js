//스무더 스크롤
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

let smoother = ScrollSmoother.create({
  smooth: 1,
  effects: true,
  normalizeScroll: true,
});

const sections = gsap.utils.toArray(".container section");
const triggers = sections.map((sec) =>
  ScrollTrigger.create({ trigger: sec, start: "top top" }),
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
//비주얼 타이틀
gsap.to(".title", {
  opacity: 0,
  scrollTrigger: {
    trigger: ".visual",
    start: "bottom center",
    end: "bottom-=400 top",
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
      end: "top 15%",
      scrub: true,
      // markers: true,
    },
  });
}

document.fonts.ready.then(() => {
  setup();
  window.addEventListener("resize", setup);
});

//page01 글자효과
Splitting();

//page04 한쪽만 올라가기 효과
ScrollTrigger.create({
  trigger: ".intro",
  start: "top top",
  end: "bottom bottom",
  pin: ".intro .left",
  pinSpacing: false,
  markers: true,
});

//page05
섹션별;
gsap.registerPlugin(ScrollTrigger);

var panels = gsap.utils.toArray(".section");
panels.pop();

panels.forEach((panel, i) => {
  let innerpanel = panel.querySelector(".section-inner");

  let panelHeight = innerpanel.offsetHeight;
  console.log(panelHeight);

  let windowHeight = window.innerHeight;

  let difference = panelHeight - windowHeight;

  let fakeScrollRatio =
    difference > 0 ? difference / (difference + windowHeight) : 0;

  if (fakeScrollRatio) {
    panel.style.marginBottom = panelHeight * fakeScrollRatio + "px";
  }

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: panel,
      start: "bottom bottom",
      end: () =>
        fakeScrollRatio ? `+=${innerpanel.offsetHeight}` : "bottom top",
      pinSpacing: false,
      pin: true,
      scrub: true,
    },
  });

  if (fakeScrollRatio) {
    tl.to(innerpanel, {
      yPercent: -100,
      y: window.innerHeight,
      duration: 1 / (1 - fakeScrollRatio) - 1,
      ease: "none",
    });
  }
  tl.fromTo(
    panel,
    { scale: 1, opacity: 1 },
    { scale: 0.7, opacity: 0.5, duration: 0.9 },
  ).to(panel, { opacity: 0, duration: 0.1 });
});
