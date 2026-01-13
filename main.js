// Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile Nav
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// -------------------------
// Gallery Modal (X only)
// -------------------------
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const galleryGrid = document.getElementById("galleryGrid");

let galleryLinks = [];
let currentIndex = 0;

function isModalOpen() {
  return modal && modal.classList.contains("open");
}

function openModalByIndex(index) {
  if (!modal || !modalImg || !galleryLinks.length) return;

  currentIndex = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[currentIndex];

  const src = link.getAttribute("href");
  if (!src) return;

  modalImg.src = src;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (modalImg) modalImg.src = "";
  document.body.style.overflow = "";
}

// Init gallery links
if (galleryGrid) {
  galleryLinks = Array.from(galleryGrid.querySelectorAll("a.gallery-item"));

  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openModalByIndex(index);
    });
  });
}

// Close actions
if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
if (modalClose) modalClose.addEventListener("click", closeModal);

// Keyboard controls (Escape only)
document.addEventListener("keydown", (e) => {
  if (!isModalOpen()) return;

  if (e.key === "Escape") {
    e.preventDefault();
    closeModal();
  }
});
