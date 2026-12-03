// Tahun otomatis pada footer
document.getElementById("year").textContent = new Date().getFullYear();

// Animasi muncul saat kartu masuk ke viewport
const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), idx * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
cards.forEach((card) => observer.observe(card));

// Filter kategori (Semua / Foto / Video)
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
      if (show) {
        requestAnimationFrame(() => card.classList.add("visible"));
      }
    });
  });
});

// Modal pratinjau foto & video
const modal = document.getElementById("modal");
const modalMedia = document.getElementById("modalMedia");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModalBtn = document.getElementById("closeModal");

function openModal(card) {
  const box = card.querySelector(".media-box");
  const img = box.querySelector("img");
  const source = box.querySelector("video source");
  const cardVideo = box.querySelector("video");

  if (cardVideo) cardVideo.pause();
  modalMedia.innerHTML = "";

  if (img) {
    const el = document.createElement("img");
    el.src = img.src;
    el.alt = img.alt;
    modalMedia.appendChild(el);
  } else if (source) {
    const el = document.createElement("video");
    el.src = source.src;
    el.controls = true;
    el.autoplay = true;
    modalMedia.appendChild(el);
  }

  modalTitle.textContent = card.dataset.title;
  modalDesc.textContent = card.dataset.desc;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

cards.forEach((card) => {
  card.querySelector(".media-box").addEventListener("click", (e) => {
    if (e.target.tagName !== "VIDEO") openModal(card);
  });
  card.querySelector(".open-btn").addEventListener("click", () => openModal(card));
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalMedia.innerHTML = "";
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});