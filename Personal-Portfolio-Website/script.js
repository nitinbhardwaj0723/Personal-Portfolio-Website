const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Dark Mode Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// Load saved theme
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
});

// Mobile Menu
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu when clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Fake Contact Form Submit
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formMessage.textContent = "Message sent successfully!";
  contactForm.reset();

  setTimeout(() => {
    formMessage.textContent = "";
  }, 3000);
});