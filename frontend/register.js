let pages = document.querySelectorAll(".page");
let steps = document.querySelectorAll(".step");
let current = 0;

/* ── NEXT STEP ─────────────────────────────────────────────── */
function nextStep() {

  /* STEP 1 VALIDATION */
  if (current === 0) {
    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    if (!name) { alert("Please enter your full name"); return; }
    if (!username) { alert("Please enter a username"); return; }
    if (username.length < 4) { alert("Username must be at least 4 characters"); return; }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) { alert("Username can only have letters, numbers and underscore (_)"); return; }
  }

  /* STEP 2 VALIDATION */
  if (current === 1) {
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    if (!email) { alert("Please enter your email"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert("Please enter a valid email address"); return; }
    if (!phone) { alert("Please enter your phone number"); return; }
    if (!/^[6-9]\d{9}$/.test(phone)) { alert("Please enter a valid 10-digit Indian mobile number"); return; }
  }

  /* MOVE NEXT */
  steps[current].classList.remove("active");
  steps[current].classList.add("done");
  steps[current].innerHTML = "&#10003;";
  pages[current].classList.remove("active");
  current++;
  pages[current].classList.add("active");
  steps[current].classList.add("active");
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

/* ── PASSWORD STRENGTH CHECK ───────────────────────────────── */
function checkStrength() {
  const pass = document.getElementById("pass").value;

  const hasLen = pass.length >= 8;
  const hasUpper = /[A-Z]/.test(pass);
  const hasNum = /[0-9]/.test(pass);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass);

  // Update rules
  updateRule("rule-len", hasLen, "&#10003; Minimum 8 characters", "&#10006; Minimum 8 characters");
  updateRule("rule-upper", hasUpper, "&#10003; At least 1 uppercase letter (A-Z)", "&#10006; At least 1 uppercase letter (A-Z)");
  updateRule("rule-num", hasNum, "&#10003; At least 1 number (0-9)", "&#10006; At least 1 number (0-9)");
  updateRule("rule-special", hasSpecial, "&#10003; At least 1 special character (!@#$%)", "&#10006; At least 1 special character (!@#$%)");

  // Strength score
  const score = [hasLen, hasUpper, hasNum, hasSpecial].filter(Boolean).length;
  const fill = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");

  const levels = [
    { w: "0%", color: "transparent", text: "" },
    { w: "25%", color: "#ef4444", text: "Weak" },
    { w: "50%", color: "#f97316", text: "Fair" },
    { w: "75%", color: "#eab308", text: "Good" },
    { w: "100%", color: "#22c55e", text: "Strong" },
  ];

  fill.style.width = levels[score].w;
  fill.style.background = levels[score].color;
  label.textContent = levels[score].text;
  label.style.color = levels[score].color;

  // Also check confirm match live
  checkMatch();
}

function updateRule(id, passed, okText, failText) {
  const el = document.getElementById(id);
  el.innerHTML = passed ? okText : failText;
  el.className = "rule" + (passed ? " ok" : "");
}

/* ── CONFIRM PASSWORD MATCH ────────────────────────────────── */
function checkMatch() {
  const pass = document.getElementById("pass").value;
  const confirm = document.getElementById("confirm").value;
  const msg = document.getElementById("matchMsg");
  if (!confirm) { msg.textContent = ""; return; }
  if (pass === confirm) {
    msg.textContent = "✓ Passwords match";
    msg.className = "match-msg ok";
  } else {
    msg.textContent = "✗ Passwords do not match";
    msg.className = "match-msg err";
  }
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("confirm").addEventListener("input", checkMatch);
});

/* ── TOGGLE PASSWORD VISIBILITY ────────────────────────────── */
function togglePass(id, btn) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
    btn.innerHTML = "&#128064;";
  } else {
    input.type = "password";
    btn.innerHTML = "&#128065;";
  }
}

/* ── FORM SUBMIT TO DATABASE ───────────────────────────────── */
document.getElementById("registerForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  // Grab all the data from the previous steps
  const name = document.getElementById("name").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const pass = document.getElementById("pass").value;
  const confirm = document.getElementById("confirm").value;

  if (!pass) { alert("Please enter a password"); return; }

  // Check all conditions
  if (pass.length < 8) { alert("Password must be at least 8 characters"); return; }
  if (!/[A-Z]/.test(pass)) { alert("Password must contain at least 1 uppercase letter"); return; }
  if (!/[0-9]/.test(pass)) { alert("Password must contain at least 1 number"); return; }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass)) {
    alert("Password must contain at least 1 special character (!@#$%)"); return;
  }
  if (pass !== confirm) { alert("Passwords do not match"); return; }

  // Disable button to prevent double-clicks
  const submitBtn = document.querySelector("#registerForm button[type='submit']");
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Creating Account...";
  submitBtn.disabled = true;

  try {
    // Push the new user to Supabase via our Vercel API
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, username, email, phone, password: pass })
    });

    const data = await response.json();

    if (response.ok) {
      // Trigger the friend's success popup
      document.getElementById("successOverlay").classList.add("show");
    } else {
      alert("Registration failed: " + data.error);
    }
  } catch (error) {
    alert("Could not connect to the server.");
    console.error(error);
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});