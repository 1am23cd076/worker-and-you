/* ── FORM SUBMIT TO DATABASE ───────────────────────────────── */
document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const emailInput = document.getElementById("email");
  const passInput = document.getElementById("password");

  // Clear previous errors
  emailError.textContent = "";
  passwordError.textContent = "";
  emailInput.classList.remove("error");
  passInput.classList.remove("error");

  let valid = true;

  // Email validation
  if (email === "") {
    emailError.textContent = "Please enter your email";
    emailInput.classList.add("error");
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.textContent = "Please enter a valid email address";
    emailInput.classList.add("error");
    valid = false;
  }

  // Password validation
  if (password === "") {
    passwordError.textContent = "Please enter your password";
    passInput.classList.add("error");
    valid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    passInput.classList.add("error");
    valid = false;
  }

  if (valid) {
    const submitBtn = document.querySelector("#loginForm button[type='submit']");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Logging in...";
    submitBtn.disabled = true;

    try {
      // Check credentials against Supabase via Vercel API
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Save real login state
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userData", JSON.stringify(data.user)); // Save user details

        // Show success toast then redirect
        showToast("✅ Login successful! Welcome back 👋");
        setTimeout(() => {
          window.location.href = "services.html";
        }, 1500);
      } else {
        showToast("❌ " + data.error);
      }
    } catch (error) {
      showToast("❌ Could not connect to the server.");
      console.error(error);
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }
});

/* ── SHOW / HIDE PASSWORD ──────────────────────────────────── */
function togglePass() {
  const input = document.getElementById("password");
  const btn = document.querySelector(".eye-btn");
  if (input.type === "password") {
    input.type = "text";
    btn.innerHTML = "&#128064;";
  } else {
    input.type = "password";
    btn.innerHTML = "&#128065;";
  }
}

/* ── SOCIAL LOGIN ──────────────────────────────────────────── */
function socialLogin(provider) {
  showToast("&#128279; " + provider + " login coming soon!");
}

/* ── FORGOT PASSWORD ───────────────────────────────────────── */
document.querySelector(".forgot-link a").addEventListener("click", function (e) {
  e.preventDefault();
  showToast("&#128231; Password reset link will be sent to your email!");
});

/* ── TOAST ─────────────────────────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.innerHTML = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 3000);
}

/* ── GO BACK ───────────────────────────────────────────────── */
function goBack() {
  window.location.href = "index.html";
}