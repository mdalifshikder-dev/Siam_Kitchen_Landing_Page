// =========================================================
// SIAM KITCHEN — Small interactions
// =========================================================

// Mobile navigation open / close
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন");
});

// Close mobile menu after choosing a section
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Menu category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    foodCards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

// Send order details to the owner's WhatsApp number.
// Static GitHub Pages cannot send background push notifications by itself.
document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const food = document.getElementById("foodChoice").value;
  const details = document.getElementById("orderDetails").value.trim();

  const message = [
    "আসসালামু আলাইকুম, Siam Kitchen-এ নতুন অর্ডারের অনুরোধ।",
    `নাম: ${name}`,
    `ফোন: ${phone}`,
    `খাবার: ${food}`,
    `বিস্তারিত: ${details || "জানতে চাই"}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/8801833516104?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// Automatically show current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
