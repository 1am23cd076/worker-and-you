let pages  = document.querySelectorAll(".page");
let steps  = document.querySelectorAll(".step");
let current = 0;
let selectedDomain = "";
let currentJobIndex = -1;
 
/* ── JOB DATA ──────────────────────────────────────────────── */
const JOBS = [
  { icon:"⚡", title:"Electrician Needed", company:"Rahul Residency", cat:"Electrical", area:"Koramangala", pay:"₹600/day", type:"Full Time", timing:"Morning", urgent:true  },
  { icon:"🔧", title:"Plumber Required",   company:"GreenVilla Apts", cat:"Plumbing",   area:"Indiranagar", pay:"₹500/day", type:"Part Time", timing:"Flexible", urgent:false },
  { icon:"🧹", title:"Home Cleaner Wanted",company:"S. Sharma",       cat:"Cleaning",   area:"HSR Layout",  pay:"₹400/day", type:"Part Time", timing:"Morning",  urgent:false },
  { icon:"🚗", title:"Car Mechanic",       company:"AutoCare Hub",    cat:"Vehicle",    area:"Whitefield",  pay:"₹700/day", type:"Full Time", timing:"Morning",  urgent:true  },
  { icon:"🌿", title:"Garden Maintenance", company:"Latha Residence", cat:"Gardening",  area:"Jayanagar",   pay:"₹350/day", type:"Part Time", timing:"Morning",  urgent:false },
  { icon:"🪚", title:"Carpenter Needed",   company:"HomeReno Co.",    cat:"Carpentry",  area:"BTM Layout",  pay:"₹650/day", type:"Full Time", timing:"Flexible", urgent:false },
  { icon:"🎨", title:"Painter Required",   company:"NewFlat Owner",   cat:"Painting",   area:"Marathahalli",pay:"₹550/day", type:"Full Time", timing:"Morning",  urgent:true  },
  { icon:"🎉", title:"Event Decorator",    company:"StarEvents",      cat:"Events",     area:"Koramangala", pay:"₹800/day", type:"Part Time", timing:"Evening",  urgent:false },
  { icon:"❄️", title:"AC Repair Technician",company:"CoolBreeze",    cat:"Electrical", area:"Indiranagar", pay:"₹700/day", type:"Full Time", timing:"Flexible", urgent:true  },
  { icon:"🔧", title:"Tap & Pipe Repair",  company:"A. Reddy",       cat:"Plumbing",   area:"Koramangala", pay:"₹450/day", type:"Part Time", timing:"Morning",  urgent:false },
  { icon:"🧹", title:"Office Cleaning",    company:"TechPark Office", cat:"Cleaning",   area:"Whitefield",  pay:"₹500/day", type:"Full Time", timing:"Evening",  urgent:false },
  { icon:"🌿", title:"Lawn Cutting Job",   company:"Vijay Villa",     cat:"Gardening",  area:"HSR Layout",  pay:"₹300/day", type:"Part Time", timing:"Morning",  urgent:false },
];
 
let appliedJobs = [];
 
/* ── RENDER JOBS ───────────────────────────────────────────── */
function renderJobs(data) {
  const grid = document.getElementById("jobsGrid");
  grid.innerHTML = "";
  if (data.length === 0) {
    grid.innerHTML = `<p style="color:rgba(255,255,255,0.6);text-align:center;grid-column:1/-1;padding:40px 0;">No jobs found for this filter.</p>`;
    return;
  }
  data.forEach((job, i) => {
    const isApplied = appliedJobs.includes(i);
    const card = document.createElement("div");
    card.className = "job-card";
    card.innerHTML = `
      <div class="job-top">
        <div class="job-icon">${job.icon}</div>
        <span class="job-badge ${job.urgent ? 'urgent' : ''}">${job.urgent ? '🔴 Urgent' : job.type}</span>
      </div>
      <div class="job-title">${job.title}</div>
      <div class="job-company">📍 ${job.area}, Bangalore &nbsp;·&nbsp; ${job.company}</div>
      <div class="job-meta">
        <span>⏰ ${job.timing} shift</span>
        <span>💼 ${job.type}</span>
        <span>🏷️ ${job.cat}</span>
      </div>
      <div class="job-pay">${job.pay}</div>
      <button class="job-apply-btn ${isApplied ? 'applied' : ''}"
        onclick="${isApplied ? '' : `openApply(${i},'${job.title}')`}"
        ${isApplied ? 'disabled' : ''}>
        ${isApplied ? '✅ Applied' : 'Apply Now →'}
      </button>`;
    grid.appendChild(card);
  });
}
 
function filterJobs() {
  const cat  = document.getElementById("jobCatFilter").value;
  const area = document.getElementById("jobAreaFilter").value;
  const filtered = JOBS.filter((j, i) => {
    return (cat  === "all" || j.cat  === cat) &&
           (area === "all" || j.area === area);
  });
  renderJobs(filtered);
}
 
/* ── APPLY MODAL ───────────────────────────────────────────── */
function openApply(index, title) {
  currentJobIndex = index;
  document.getElementById("applyJobTitle").textContent = "Apply — " + title;
  document.getElementById("applyName").value  = "";
  document.getElementById("applyPhone").value = "";
  document.getElementById("applyExp").value   = "";
  document.getElementById("applyMsg").value   = "";
  document.getElementById("applyOverlay").classList.add("show");
}
 
function closeApply() {
  document.getElementById("applyOverlay").classList.remove("show");
}
 
async function submitApply() {
  const name  = document.getElementById("applyName").value.trim();
  const phone = document.getElementById("applyPhone").value.trim();
  const exp   = document.getElementById("applyExp").value.trim();
  const msg   = document.getElementById("applyMsg").value.trim();
 
  if (!name || !phone || !exp) {
    alert("Please fill Name, Phone and Experience"); return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number"); return;
  }
 
  const btn = document.querySelector(".apply-box button.btn");
  const originalText = btn ? btn.innerHTML : "Submit Application";
  if (btn) {
    btn.innerHTML = "Submitting...";
    btn.disabled = true;
  }

  try {
    const jobTitle = JOBS[currentJobIndex] ? JOBS[currentJobIndex].title : "Unknown Job";
    const response = await fetch('/api/professionals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, exp, message: msg, jobTitle })
    });

    if (response.ok) {
      appliedJobs.push(currentJobIndex);
      closeApply();
      filterJobs();
      alert("✅ Application submitted successfully! The employer will contact you soon.");
    } else {
      alert("Failed to submit application. Please try again.");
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
 
/* ── SHOW JOBS after profile submit ──────────────────────── */
function showJobs() {
  document.getElementById("successBox").style.display = "none";
  document.querySelector(".container").style.display  = "none";
  const js = document.getElementById("jobsSection");
  js.style.display = "block";
  renderJobs(JOBS);
  // scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}
 
/* ── NEXT STEP ─────────────────────────────────────────────── */
function nextStep() {
  if (current === 0) {
    const name  = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const area  = document.getElementById("area").value.trim();
    const qual  = document.getElementById("qualification").value;
    if (!name || !email || !phone || !area || !qual) {
      alert("Please fill in all required fields (marked with *)"); return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit mobile number"); return;
    }
  }
  if (current === 1) {
    const exp         = document.getElementById("experience").value.trim();
    const activeSkills= document.querySelectorAll(".skill.active");
    if (!selectedDomain) { alert("Please select your work domain"); return; }
    if (activeSkills.length === 0) { alert("Please select at least one skill"); return; }
    if (!exp) { alert("Please enter your years of experience"); return; }
  }
  if (current === 2) {
    const avail = document.getElementById("availability").value;
    if (!avail) { alert("Please select your availability"); return; }
  }
  steps[current].classList.remove("active");
  steps[current].classList.add("done");
  steps[current].innerHTML = "&#10003;";
  pages[current].classList.remove("active");
  current++;
  pages[current].classList.add("active");
  steps[current].classList.add("active");
  if (current === 3) fillSummary();
}
 
/* ── PREV STEP ─────────────────────────────────────────────── */
function prevStep() {
  pages[current].classList.remove("active");
  steps[current].classList.remove("active");
  current--;
  steps[current].classList.remove("done");
  steps[current].innerHTML = current + 1;
  steps[current].classList.add("active");
  pages[current].classList.add("active");
}
 
/* ── DOMAIN SELECTION ──────────────────────────────────────── */
function selectDomain(el) {
  document.querySelectorAll(".domain-card").forEach(d => d.classList.remove("active"));
  el.classList.add("active");
  selectedDomain = el.getAttribute("data-val");
}
 
/* ── PHOTO PREVIEW ─────────────────────────────────────────── */
document.getElementById("photo").addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => { document.getElementById("preview").src = e.target.result; };
    reader.readAsDataURL(file);
  }
});
 
/* ── SKILL TOGGLE ──────────────────────────────────────────── */
document.querySelectorAll(".skill").forEach(skill => {
  skill.addEventListener("click", () => skill.classList.toggle("active"));
});
 
/* ── RESUME UPLOAD FEEDBACK ────────────────────────────────── */
document.getElementById("resume").addEventListener("change", function () {
  const file = this.files[0];
  const box  = document.getElementById("uploadBox");
  const txt  = document.getElementById("uploadText");
  if (file) {
    box.classList.add("uploaded");
    txt.textContent = "✓ " + file.name;
  } else {
    box.classList.remove("uploaded");
    txt.textContent = "Click to upload your resume";
  }
});
 
/* ── FILL SUMMARY ──────────────────────────────────────────── */
function fillSummary() {
  const skills = [];
  document.querySelectorAll(".skill.active").forEach(s => skills.push(s.innerText));
  const resumeInput = document.getElementById("resume");
  const resumeName  = resumeInput.files.length ? resumeInput.files[0].name : "Not uploaded";
  document.getElementById("s_name").innerText   = document.getElementById("name").value;
  document.getElementById("s_email").innerText  = document.getElementById("email").value;
  document.getElementById("s_phone").innerText  = document.getElementById("phone").value;
  document.getElementById("s_area").innerText   = document.getElementById("area").value;
  document.getElementById("s_qual").innerText   = document.getElementById("qualification").value;
  document.getElementById("s_domain").innerText = selectedDomain || "—";
  document.getElementById("s_skills").innerText = skills.join(", ") || "—";
  document.getElementById("s_exp").innerText    = document.getElementById("experience").value + " years";
  document.getElementById("s_avail").innerText  = document.getElementById("availability").value || "—";
  document.getElementById("s_pay").innerText    = document.getElementById("expectedPay").value || "Not specified";
  document.getElementById("s_resume").innerText = resumeName;
}
 
/* ── FORM SUBMIT ───────────────────────────────────────────── */
document.getElementById("form").addEventListener("submit", async function (e) {
  e.preventDefault();
  const resume = document.getElementById("resume").files.length;
  if (resume === 0) { alert("Please upload your resume before submitting"); return; }
  
  const btn = document.querySelector("#form button[type='submit']");
  const originalText = btn ? btn.innerHTML : "Submit Registration";
  if (btn) {
    btn.innerHTML = "Submitting...";
    btn.disabled = true;
  }

  try {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const exp = document.getElementById("experience").value;
    const skills = [];
    document.querySelectorAll(".skill.active").forEach(s => skills.push(s.innerText));
    
    const email = document.getElementById("email").value;
    const area = document.getElementById("area").value;
    const avail = document.getElementById("availability").value;
    const expectedPay = document.getElementById("expectedPay").value;
    const bio = document.getElementById("bio").value;

    const response = await fetch('/api/professionals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        name, 
        email, 
        phone, 
        area, 
        qualification: document.getElementById("qualification").value, 
        domain: selectedDomain, 
        skills: skills.join(", "), 
        experience: exp, 
        availability: avail, 
        expectedPay, 
        bio 
      })
    });

    if (response.ok) {
      const data = await response.json();
      const ref = data.ref || "LSH-JS-" + Math.floor(100000 + Math.random() * 900000);
      document.getElementById("successRef").textContent = ref;
      document.querySelector(".container").style.display = "none";
      document.getElementById("successBox").style.display = "block";
    } else {
      alert("Failed to submit registration. Please try again.");
    }
  } catch (error) {
    alert("An error occurred. Please try again.");
  } finally {
    if (btn) {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
  }
});
 
/* ── GO HOME ───────────────────────────────────────────────── */
function goHome() {
  window.location.href = "index.html";
}
