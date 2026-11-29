let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function togglePreview(imgId, toastMsg) {
  const img = document.getElementById(imgId);
  if (!img) return;
  img.style.display = (img.style.display === 'none' || img.style.display === '') ? 'block' : 'none';
  if (toastMsg) {
    showToast(toastMsg);
  }
}

function filterCategory(category, clickedBtn) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }

  const groups = document.querySelectorAll('.gallery-category-group');
  groups.forEach(group => {
    const groupName = group.getAttribute('data-group');
    if (category === 'all' || groupName === category) {
      group.classList.remove('hide-group');
    } else {
      group.classList.add('hide-group');
    }
  });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function updateClockAndDate() {
  const dateEl = document.getElementById("currentDate");
  const timeEl = document.getElementById("currentTime");
  if (!dateEl || !timeEl) return;

  const now = new Date();
  const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('en-GB', options);
  timeEl.textContent = now.toLocaleTimeString();
}
updateClockAndDate();
setInterval(updateClockAndDate, 1000);

window.addEventListener("load", () => {
  const pageName = document.body.getAttribute("data-page-name");
  if (pageName && pageName !== "Home Page") {
    setTimeout(() => showToast("Viewing: " + pageName + " ✦"), 400);
  } else {
    const hour = new Date().getHours();
    let greeting = "Welcome to Dayana's Space! ✨";
    if (hour < 12) greeting = "Good Morning! Welcome to Dayana's Website ☀️";
    else if (hour < 18) greeting = "Good Afternoon! Enjoy exploring my space 🌸";
    else greeting = "Good Evening! Thanks for visiting my website 🌙";

    setTimeout(() => showToast(greeting), 600);
  }
});

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
