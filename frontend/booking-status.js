const STATUS_STEPS = [
  {
    icon: "✅",
    title: "Booking Confirmed",
    desc: "Your booking has been received and confirmed successfully.",
    time: "Just now",
    state: "done"
  },
  {
    icon: "👤",
    title: "Professional Assigned",
    desc: "A verified professional has been matched to your booking.",
    time: "Within 10 minutes",
    state: "active"
  },
  {
    icon: "📞",
    title: "Professional Will Call You",
    desc: "Your assigned professional will call to confirm arrival time.",
    time: "Before visit",
    state: "pending"
  },
  {
    icon: "🚗",
    title: "Professional On the Way",
    desc: "The professional is heading to your location.",
    time: "On your booking date",
    state: "pending"
  },
  {
    icon: "🔧",
    title: "Service In Progress",
    desc: "The professional is at your home completing the service.",
    time: "During visit",
    state: "pending"
  },
  {
    icon: "⭐",
    title: "Service Completed",
    desc: "Job done! Please pay and leave a review for the professional.",
    time: "After completion",
    state: "pending"
  }
];
 
// Pro names per category
const PROS = {
  home:      { name:"Rajesh Kumar",   skill:"Certified Electrician",  jobs:"120+", avatar:"R" },
  plumber:   { name:"Suresh Verma",   skill:"Licensed Plumber",       jobs:"95+",  avatar:"S" },
  cleaning:  { name:"Priya Sharma",   skill:"Home Cleaning Expert",   jobs:"180+", avatar:"P" },
  vehicle:   { name:"Arun Nair",      skill:"Certified Mechanic",     jobs:"140+", avatar:"A" },
  outdoor:   { name:"Gopal Reddy",    skill:"Garden Specialist",      jobs:"75+",  avatar:"G" },
  carpenter: { name:"Mohan Das",      skill:"Expert Carpenter",       jobs:"88+",  avatar:"M" },
  painter:   { name:"Vijay Singh",    skill:"Professional Painter",   jobs:"102+", avatar:"V" },
  event:     { name:"Kavitha Rao",    skill:"Event Coordinator",      jobs:"65+",  avatar:"K" }
};
 
let currentRating = 0;
 
window.addEventListener("DOMContentLoaded", async () => {
  // Load data from localStorage
  const ref     = localStorage.getItem("bookingRef")    || generateRef();
  localStorage.setItem("bookingRef", ref);

  let bookingData = {};
  try {
    const response = await fetch(`/api/bookings/track/${ref}`);
    if (response.ok) {
      bookingData = await response.json();
      if (bookingData.booking) bookingData = bookingData.booking;
    }
  } catch (error) {
    console.error("Failed to fetch booking tracking info", error);
  }

  const service = bookingData.service || localStorage.getItem("serviceName")   || "home service";
  const price   = bookingData.plan || localStorage.getItem("servicePrice")  || "₹499";
  const img     = localStorage.getItem("serviceImg")    || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=200";
  const cat     = localStorage.getItem("serviceCategory")|| "home";
  const date    = bookingData.date || localStorage.getItem("bookingDate")   || "—";
  const time    = bookingData.time || localStorage.getItem("bookingTime")   || "—";
  const addr    = bookingData.address || localStorage.getItem("bookingAddr")   || "—";

  // Format date
  let displayDate = date;
  try {
    if (date && date !== "—")
      displayDate = new Date(date).toLocaleDateString("en-IN", { weekday:"short", day:"numeric", month:"short" });
  } catch(e){}
 
  // Fill page
  document.getElementById("dispRef").textContent   = ref;
  document.getElementById("stripImg").src          = img;
  document.getElementById("stripName").textContent = service.replace(/\b\w/g, c => c.toUpperCase());
  document.getElementById("stripDate").textContent = displayDate;
  document.getElementById("stripTime").textContent = time;
  document.getElementById("stripAddr").textContent = addr.length > 40 ? addr.slice(0,40)+"…" : addr;
  document.getElementById("stripPrice").textContent= price;
 
  // Pro info
  const pro = PROS[cat] || PROS.home;
  document.getElementById("proAvatar").textContent = pro.avatar;
  document.getElementById("proName").textContent   = pro.name;
  document.getElementById("proSkill").textContent  = pro.skill;
  document.getElementById("proJobs").textContent   = pro.jobs + " jobs";
 
  // Render status steps
  // Depending on status, we might update the state of the steps
  if (bookingData.status) {
     const statusIndexMap = { "Pending": 1, "Confirmed": 1, "Cancelled": 0, "Completed": 5 };
     let activeIdx = statusIndexMap[bookingData.status] || 1;
     STATUS_STEPS.forEach((s, idx) => {
        if (idx < activeIdx) s.state = "done";
        else if (idx === activeIdx) s.state = "active";
        else s.state = "pending";
     });
  }

  renderSteps();
});
 
function generateRef() {
  return "LSH-" + Math.floor(100000 + Math.random() * 900000);
}
 
function renderSteps() {
  const container = document.getElementById("statusSteps");
  container.innerHTML = "";
 
  STATUS_STEPS.forEach((step, i) => {
    const isLast = i === STATUS_STEPS.length - 1;
    const div = document.createElement("div");
    div.className = "ss-item";
    div.innerHTML = `
      <div class="ss-left">
        <div class="ss-dot ${step.state}">${step.icon}</div>
        ${!isLast ? `<div class="ss-line ${step.state === 'done' ? 'done' : ''}"></div>` : ''}
      </div>
      <div class="ss-content">
        <div class="ss-title ${step.state}">${step.title}</div>
        <div class="ss-desc">${step.desc}</div>
        <div class="ss-time">&#128336; ${step.time}</div>
        <span class="ss-badge badge-${step.state}">
          ${step.state === 'done' ? '✓ Completed' : step.state === 'active' ? '● In Progress' : '○ Upcoming'}
        </span>
      </div>`;
    container.appendChild(div);
  });
}
 
// Rating
function setRate(n) {
  currentRating = n;
  document.querySelectorAll(".rate-stars span").forEach((s, i) => {
    s.classList.toggle("lit", i < n);
  });
}
 
function submitRate() {
  if (currentRating === 0) { alert("Please select a star rating."); return; }
  const msg = document.getElementById("rateMsg").value.trim();
  showToast("⭐ Thank you for your review!");
  document.getElementById("rateSection").style.display = "none";
}
 
// Cancel booking
function cancelBooking() {
  document.getElementById("cancelBg").classList.add("show");
  document.getElementById("cancelModal").classList.add("show");
}
function closeCancelModal() {
  document.getElementById("cancelBg").classList.remove("show");
  document.getElementById("cancelModal").classList.remove("show");
}
async function confirmCancel() {
  const ref = localStorage.getItem("bookingRef");
  if (ref) {
    try {
      const response = await fetch(`/api/bookings/${ref}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to cancel');
    } catch (error) {
      console.error("Failed to cancel booking", error);
    }
  }

  closeCancelModal();
  showToast("✅ Booking cancelled. No charges applied.");
  setTimeout(() => { window.location.href = "index.html"; }, 2000);
}
 
function callPro() {
  window.location.href = "tel:+919876543210";
}
 
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 3000);
}
 
