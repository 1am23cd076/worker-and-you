const ADMIN_PASSWORD = "zsefv@159!gyjm$5";

function checkPassword() {
  const input = document.getElementById("adminPass").value;
  const errEl = document.getElementById("lockError");
  const btn = document.querySelector(".lock-btn");

  if (input === ADMIN_PASSWORD) {
    errEl.textContent = "";
    document.getElementById("lockScreen").classList.add("hidden");
    sessionStorage.setItem("adminUnlocked", "true");
    loadAllRealData(); // Load data from DB once unlocked
  } else {
    errEl.textContent = "❌ Wrong password. Try again.";
    btn.classList.remove("shake");
    void btn.offsetWidth; // restart animation
    btn.classList.add("shake");
    document.getElementById("adminPass").value = "";
    document.getElementById("adminPass").focus();
  }
}

function toggleLockEye() {
  const input = document.getElementById("adminPass");
  const eye = document.querySelector(".lock-eye");
  if (input.type === "password") {
    input.type = "text";
    eye.innerHTML = "&#128064;";
  } else {
    input.type = "password";
    eye.innerHTML = "&#128065;";
  }
}

// ── SECTION SWITCHING ─────────────────────────────────────────
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".sb-link").forEach(l => l.classList.remove("active"));
  document.getElementById("sec-" + id).classList.add("active");
  if (event && event.currentTarget) event.currentTarget.classList.add("active");
  document.getElementById("pageTitle").textContent = id.charAt(0).toUpperCase() + id.slice(1);
  document.getElementById("sidebar").classList.remove("open");
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

function badge(status) {
  const map = { Pending: "pending", Confirmed: "confirmed", Completed: "completed", Cancelled: "cancelled", Approved: "approved", Rejected: "rejected" };
  return `<span class="badge badge-${map[status] || 'pending'}">${status}</span>`;
}

function stars(n) { return "★".repeat(n) + "☆".repeat(5 - n); }

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 2500);
}

// ── GLOBAL DATA STORAGE ───────────────────────────────────────
let BOOKINGS = [];
let PROFESSIONALS = [];

// ── FETCH DATA FROM BACKEND ───────────────────────────────────
async function loadAllRealData() {
  await fetchBookings();
  await fetchPros();
  await fetchReviews();
  await fetchMessages();
  // We keep Customers and Services static just to show the UI
  renderCustomers();
  renderServices();
}

// ── BOOKINGS ──────────────────────────────────────────────────
async function fetchBookings() {
  try {
    const res = await fetch('/api/bookings');
    BOOKINGS = await res.json();
    renderBookings(BOOKINGS, "allBookings", true);
    renderBookings(BOOKINGS.slice(0, 5), "overviewBookings", false);
  } catch (err) { console.error("Error fetching bookings", err); }
}

function renderBookings(data, tbodyId, showActions) {
  const tb = document.getElementById(tbodyId);
  if (!tb) return;
  tb.innerHTML = "";
  data.forEach((b) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><code style="font-size:11px;color:#64748b;">${b.ref}</code></td>
      <td><strong>${b.name}</strong></td>
      <td>${b.service}</td>
      ${showActions ? `<td>${b.phone || '-'}</td>` : ""}
      <td>${b.date}</td>
      ${showActions ? `<td>${b.time}</td>` : ""}
      <td>${badge(b.status)}</td>
      ${showActions ? `<td>
        <button class="act-btn act-view" onclick="showToast('Booking ${b.ref} details viewed')">View</button>
        ${b.status === "Pending" || b.status === "Pending " ? `<button class="act-btn act-approve" onclick="updateBookingStatus('${b.id}','Confirmed')">Confirm</button>` : ""}
        ${b.status !== "Cancelled" && b.status !== "Completed" ? `<button class="act-btn act-cancel" onclick="updateBookingStatus('${b.id}','Cancelled')">Cancel</button>` : ""}
      </td>` : ""}`;
    tb.appendChild(tr);
  });
}

async function updateBookingStatus(id, status) {
  try {
    await fetch(`/api/bookings/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    showToast(`Booking updated to ${status}`);
    fetchBookings(); // Reload data
  } catch (err) { console.error(err); }
}

function filterBookings(val) {
  const filtered = val === "all" ? BOOKINGS : BOOKINGS.filter(b => b.status === val);
  renderBookings(filtered, "allBookings", true);
}

// ── PROFESSIONALS ─────────────────────────────────────────────
async function fetchPros() {
  try {
    const res = await fetch('/api/professionals');
    PROFESSIONALS = await res.json();
    renderPros(PROFESSIONALS, "allPros", true);
    renderPros(PROFESSIONALS.slice(0, 4), "overviewPros", false);
  } catch (err) { console.error("Error fetching professionals", err); }
}

function renderPros(data, tbodyId, showActions) {
  const tb = document.getElementById(tbodyId);
  if (!tb) return;
  tb.innerHTML = "";
  data.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${p.name}</strong></td>
      ${showActions ? `<td>${p.phone}</td>` : ""}
      <td>${p.domain}</td>
      <td><span style="font-size:12px;color:#64748b;">${p.skills}</span></td>
      ${showActions ? `<td>${p.exp} yrs</td><td>${p.qual}</td>` : ""}
      <td>${badge(p.status)}</td>
      ${showActions ? `<td>
        ${p.status === "Pending" ? `<button class="act-btn act-approve" onclick="updateProStatus('${p.id}','approve')">Approve</button>
        <button class="act-btn act-reject" onclick="updateProStatus('${p.id}','reject')">Reject</button>` : ""}
        ${p.status !== "Pending" ? `<button class="act-btn act-view" onclick="showToast('${p.name} profile viewed')">View</button>` : ""}
      </td>` : ""}`;
    tb.appendChild(tr);
  });
}

async function updateProStatus(id, action) {
  try {
    // Action is either 'approve' or 'reject'
    await fetch(`/api/professionals/${id}/${action}`, { method: 'PUT' });
    showToast(`Profile ${action}d successfully`);
    fetchPros(); // Reload data
  } catch (err) { console.error(err); }
}

function filterPros(val) {
  const filtered = val === "all" ? PROFESSIONALS : PROFESSIONALS.filter(p => p.status === val);
  renderPros(filtered, "allPros", true);
}

// ── REVIEWS ───────────────────────────────────────────────────
async function fetchReviews() {
  try {
    const res = await fetch('/api/reviews');
    const data = await res.json();
    const wrap = document.getElementById("adminReviews");
    if (!wrap) return;
    wrap.innerHTML = "";
    data.forEach(r => {
      const div = document.createElement("div");
      div.className = "rv-admin";
      div.innerHTML = `
        <div class="rva-avatar" style="background:${r.color || '#f97316'};">${(r.name || 'U').charAt(0)}</div>
        <div>
          <div class="rva-name">${r.name}</div>
          <div class="rva-meta">${r.service} &nbsp;·&nbsp; ${r.date}</div>
          <div class="rva-stars">${stars(r.stars)}</div>
          <div class="rva-text">${r.text}</div>
        </div>`;
      wrap.appendChild(div);
    });
  } catch (e) { console.error(e); }
}

// ── MESSAGES ──────────────────────────────────────────────────
async function fetchMessages() {
  try {
    const res = await fetch('/api/contact');
    const data = await res.json();
    const wrap = document.getElementById("messagesList");
    if (!wrap) return;
    wrap.innerHTML = "";
    data.forEach(m => {
      const div = document.createElement("div");
      div.className = "msg-item msg-unread";
      div.innerHTML = `
        <div class="msg-icon">&#128172;</div>
        <div>
          <div class="msg-name">${m.name}</div>
          <div class="msg-topic">${m.topic}</div>
          <div class="msg-text">${m.text}</div>
        </div>`;
      wrap.appendChild(div);
    });
  } catch (e) { console.error(e); }
}

// ── CUSTOMERS & SERVICES (MOCK) ───────────────────────────────
const CUSTOMERS = [
  { name: "Rahul M.", phone: "9876543210", location: "Koramangala", bookings: 3, last: "22 Mar 2026" },
  { name: "Priya S.", phone: "9845012345", location: "Indiranagar", bookings: 2, last: "22 Mar 2026" },
  { name: "Anjali D.", phone: "9731245678", location: "HSR Layout", bookings: 1, last: "23 Mar 2026" }
];
const SERVICES_DATA = [
  { name: "Electrician", bookings: 6 }, { name: "Home Cleaning", bookings: 5 },
  { name: "Plumber", bookings: 4 }, { name: "AC Repair", bookings: 4 }
];

function renderCustomers() {
  const tb = document.getElementById("allCustomers");
  if (!tb) return;
  CUSTOMERS.forEach(c => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><strong>${c.name}</strong></td><td>${c.phone}</td><td>${c.location}</td><td><strong style="color:#f97316;">${c.bookings}</strong></td><td>${c.last}</td>`;
    tb.appendChild(tr);
  });
}
function renderServices() {
  const wrap = document.getElementById("servicesOverview");
  if (!wrap) return;
  SERVICES_DATA.forEach(s => {
    const div = document.createElement("div");
    div.className = "svc-ov-card";
    div.innerHTML = `<div><div class="svc-ov-name">${s.name}</div><div class="svc-ov-lbl">Total Bookings</div></div><div class="svc-ov-count">${s.bookings}</div>`;
    wrap.appendChild(div);
  });
}

// ── INIT ──────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("adminUnlocked") === "true") {
    document.getElementById("lockScreen").classList.add("hidden");
    loadAllRealData();
  }
});