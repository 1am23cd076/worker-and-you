const impactData = [
  {
    title: "30+ Reliable Services",
    text: "We provide a wide range of local home services — plumbing, electrical, cleaning, carpentry, painting, gardening, AC repair, and more. Everything you need for your home, in one place.",
    img: "../images/about-services.jpg",
    bullets: ["Electrician, Plumber, Cleaning", "Painter, Carpenter, Gardener", "AC Repair, Mechanic & more"]
  },
  {
    title: "Verified Experts Only",
    text: "Every professional on our platform goes through a thorough ID check, background screening, and skill assessment. You can book with full confidence knowing who is coming to your home.",
    img: "../images/experts.jpg",
    bullets: ["Aadhaar & ID verified", "Skill tested & certified", "Rated by real customers"]
  },
  {
    title: "Book in Under 2 Minutes",
    text: "Our streamlined booking experience lets you select a service, choose a time slot, enter your address, and confirm — all within 2 minutes. No calls, no waiting, no hassle.",
    img: "../images/fast.jpg",
    bullets: ["Same-day availability", "Instant booking confirmation", "Pay only after service"]
  },
  {
    title: "Growing Every Day",
    text: "We are steadily expanding our network of professionals and services across more cities and neighbourhoods — bringing reliable local help closer to every home that needs it.",
    img: "../images/growth.jpg",
    bullets: ["New services added regularly", "More cities covered", "Free re-visit guarantee"]
  }
];

// ── AUTO PLAY ─────────────────────────────────────────────────
let currentIndex = 0;
let autoTimer = null;

function startAutoPlay() {
  autoTimer = setInterval(() => {
    currentIndex = (currentIndex + 1) % impactData.length;
    changeImpact(currentIndex);
  }, 3000);
}

function stopAutoPlay() {
  clearInterval(autoTimer);
}

// ── CHANGE IMPACT ─────────────────────────────────────────────
function changeImpact(index) {
  stopAutoPlay();
  currentIndex = index;
  startAutoPlay();

  const title   = document.getElementById("impact-title");
  const text    = document.getElementById("impact-text");
  const img     = document.getElementById("impact-img");
  const bullets = document.getElementById("impact-bullets");
  const points  = document.querySelectorAll(".timeline-point");
  const progress= document.getElementById("timeline-progress");

  img.style.opacity   = "0";
  img.style.transform = "scale(0.97)";

  setTimeout(() => {
    const d = impactData[index];
    title.innerText      = d.title;
    text.innerText       = d.text;
    img.src              = d.img;
    img.style.opacity    = "1";
    img.style.transform  = "scale(1)";
    img.style.transition = "opacity 0.4s, transform 0.4s";

    bullets.innerHTML = "";
    d.bullets.forEach(b => {
      const div = document.createElement("div");
      div.className   = "impact-bullet";
      div.textContent = b;
      bullets.appendChild(div);
    });
  }, 200);

  points.forEach(p => p.classList.remove("active"));
  points[index].classList.add("active");

  const widths = ["0%", "28%", "56%", "84%"];
  progress.style.width = widths[index];
}

// ── FAQ ───────────────────────────────────────────────────────
function toggleFAQ(el) { el.classList.toggle("active"); }

// ── REVEAL ON SCROLL ──────────────────────────────────────────
function revealOnScroll() {
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80)
      el.classList.add("active");
  });
}

window.addEventListener("scroll", revealOnScroll);

// ── INIT ──────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  changeImpact(0);
  revealOnScroll();
  startAutoPlay();

  const impactImg = document.getElementById("impact-img");
  if (impactImg) {
    impactImg.addEventListener("click", () => {
      impactImg.classList.add("glass-click");
      setTimeout(() => impactImg.classList.remove("glass-click"), 250);
    });
  }
});