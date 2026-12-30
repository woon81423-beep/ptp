//스무더 스크롤
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

//page7
document.querySelectorAll(".page7 .flow").forEach((flow) => {
  flow.innerHTML += flow.innerHTML;
});
//
let smoother = ScrollSmoother.create({
  smooth: 1,
  effects: true,
  normalizeScroll: true,
});

const sections = gsap.utils.toArray("#container section");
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
      if (y > page6ST.start && y < page6ST.end) return progress;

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
});

//page05
const book = new St.PageFlip(document.getElementById("book"), {
  width: 800,
  height: 800,
  showCover: false,
});
book.loadFromHTML(document.querySelectorAll(".page"));

//page6


//page6  ← 여기로 이동
const page6 = document.querySelector(".page6");
const cols = page6.querySelectorAll(".col");
const left = cols[0].querySelectorAll(".panel");
const right = cols[1].querySelectorAll(".panel");

function updatePanels(self) {
  const scrolled = self.progress * (self.end - self.start);
  left.forEach((panel, i) => {
    const show = scrolled > i * innerHeight + 50;
    panel.classList.toggle("onn", show);
    right[i]?.classList.toggle("onn", show);
  });
}

const page6ST = ScrollTrigger.create({
  trigger: page6,
  start: "top top",
  end: () => "+=" + left.length * innerHeight,
  pin: true,
  anticipatePin: 1,
  onUpdate: updatePanels,
  onRefresh: updatePanels,
});
//page 8
document.querySelector(".top-btn").addEventListener("click", () => {
  smoother.scrollTo(0, true);
});

//네비 + 헤더 메뉴
const navItems = document.querySelectorAll("#navi li");
const menuItems = document.querySelectorAll("header .menu li");
const marks = [
  ".visual",
  ".page01",
  ".page02",
  ".page03",
  ".page04",
  ".page05",
  ".page6",
  ".page7",
  ".page8",
].map((name) => ScrollTrigger.create({ trigger: name, start: "top top" }));

function updateNavi() {
  let current = 0;
  marks.forEach((mark, i) => {
    if (window.scrollY >= mark.start - innerHeight / 2) current = i;
  });
  navItems.forEach((li, i) => li.classList.toggle("ok", i === current));
}

ScrollTrigger.create({
  start: 0,
  end: "max",
  onUpdate: updateNavi,
  onRefresh: updateNavi,
});

function goTo(i) {
  smoother.scrollTo(marks[i].start, true);
}

navItems.forEach((li, i) => li.addEventListener("click", () => goTo(i)));

menuItems.forEach((li, i) => {
  li.addEventListener("click", (e) => {
    e.preventDefault();
    goTo(i);
    document
      .querySelectorAll("header ul, .ham div")
      .forEach((el) => el.classList.remove("off"));
  });
});

window.addEventListener("load", () => {
  // ScrollTrigger.sort();
  ScrollTrigger.refresh();
});
