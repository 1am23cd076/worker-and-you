const RATING_LABELS = ["", "😞 Poor", "😐 Below Average", "🙂 Good", "😊 Very Good", "🤩 Excellent!"];
 
const QUICK_TAGS = {
  1: ["Didn't show up", "Very late", "Rude behavior", "Work not done properly"],
  2: ["Late arrival", "Incomplete work", "Not professional", "Needs improvement"],
  3: ["On time", "Work was okay", "Could be better", "Average service"],
  4: ["On time", "Good work", "Professional", "Clean & tidy"],
  5: ["Excellent work!", "Very professional", "On time", "Clean & tidy", "Highly recommend!", "Will book again"]
};
 
const PROS = {
  home:      { name:"Rajesh Kumar",  skill:"Certified Electrician", avatar:"R" },
  plumber:   { name:"Suresh Verma",  skill:"Licensed Plumber",      avatar:"S" },
  cleaning:  { name:"Priya Sharma",  skill:"Home Cleaning Expert",  avatar:"P" },
  vehicle:   { name:"Arun Nair",     skill:"Certified Mechanic",    avatar:"A" },
  outdoor:   { name:"Gopal Reddy",   skill:"Garden Specialist",     avatar:"G" },
  carpenter: { name:"Mohan Das",     skill:"Expert Carpenter",      avatar:"M" },
  painter:   { name:"Vijay Singh",   skill:"Professional Painter",  avatar:"V" },
  event:     { name:"Kavitha Rao",   skill:"Event Coordinator",     avatar:"K" }
};
 
let selectedRating = 0;
let selectedTip = 100;
let selectedTags = [];
 
window.addEventListener("DOMContentLoaded", () => {
  const service  = localStorage.getItem("serviceName")  || "home service";
  const price    = localStorage.getItem("servicePrice") || "—";
  const date     = localStorage.getItem("bookingDate")  || "—";
  const cat      = localStorage.getItem("serviceCategory") || "home";
 
  // Format date
  let displayDate = date;
  try {
    if (date && date !== "—")
      displayDate = new Date(date).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" });
  } catch(e) {}
 
  document.getElementById("doneService").textContent    = service.replace(/\b\w/g, c => c.toUpperCase());
  document.getElementById("doneDateDisplay").textContent= displayDate;
  document.getElementById("donePriceDisplay").textContent = price;
 
  const pro = PROS[cat] || PROS.home;
  document.getElementById("prcAvatar").textContent = pro.avatar;
  document.getElementById("prcName").textContent   = pro.name;
  document.getElementById("prcSkill").textContent  = pro.skill;
 
  // Char counter
  document.getElementById("reviewText").addEventListener("input", function() {
    const len = this.value.length;
    if (len > 300) this.value = this.value.slice(0, 300);
    document.getElementById("charCount").textContent = `${Math.min(len,300)} / 300`;
  });
 
  // Default tip selected
  document.querySelectorAll(".tip-btn")[3].classList.add("active");
});
 
function setRating(n) {
  selectedRating = n;
  selectedTags = [];
 
  // Light up stars
  document.querySelectorAll("#starsWrap span").forEach((s, i) => {
    s.classList.toggle("lit", i < n);
  });
 
  // Update label
  document.getElementById("ratingLabel").textContent = RATING_LABELS[n];
 
  // Show quick tags
  const qt = document.getElementById("quickTags");
  qt.style.display = "flex";
  qt.innerHTML = "";
  QUICK_TAGS[n].forEach(tag => {
    const btn = document.createElement("button");
    btn.className = "qtag";
    btn.textContent = tag;
    btn.onclick = () => toggleTag(btn, tag);
    qt.appendChild(btn);
  });
}
 
function toggleTag(btn, tag) {
  btn.classList.toggle("selected");
  if (btn.classList.contains("selected")) {
    selectedTags.push(tag);
  } else {
    selectedTags = selectedTags.filter(t => t !== tag);
  }
}
 
function selectTip(btn, val) {
  document.querySelectorAll(".tip-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const customInput = document.getElementById("customTip");
  if (val === "custom") {
    customInput.style.display = "block";
    customInput.focus();
    selectedTip = 0;
  } else {
    customInput.style.display = "none";
    selectedTip = val;
  }
}
 
async function submitReview() {
  if (selectedRating === 0) {
    alert("Please select a star rating before submitting.");
    return;
  }

  const btn = document.querySelector(".btn-submit");
  const originalText = btn ? btn.innerHTML : "Submit Review";
  if (btn) {
    btn.innerHTML = "Submitting...";
    btn.disabled = true;
  }

  try {
    const msg = document.getElementById("reviewText").value.trim();
    const service = localStorage.getItem("serviceName") || "home service";

    const response = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookingReference: '',
        serviceName: service,
        reviewerName: 'Customer',
        rating: selectedRating,
        reviewText: msg,
        tipAmount: selectedTip,
        professionalName: '',
        tags: selectedTags
      })
    });
    
    if (response.ok) {
      // Show success overlay
      document.getElementById("successOverlay").style.display = "flex";
    } else {
      alert("Failed to submit review. Please try again.");
    }
  } catch (error) {
    alert("An error occurred. Please try again.");
  } finally {
    if (btn) {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
  }
}
 