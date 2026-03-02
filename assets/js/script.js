
const zoomableTimelineImages = document.querySelectorAll(".timeline-preview-image");

if (zoomableTimelineImages.length > 0) {
  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("aria-hidden", "true");

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "image-lightbox-close";
  closeButton.setAttribute("aria-label", "Cerrar imagen");
  closeButton.textContent = "x";

  const lightboxImage = document.createElement("img");
  lightboxImage.className = "image-lightbox-image";
  lightboxImage.alt = "";

  lightbox.appendChild(closeButton);
  lightbox.appendChild(lightboxImage);
  document.body.appendChild(lightbox);

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.classList.remove("lightbox-open");
  };

  const openLightbox = (sourceImage) => {
    if (!sourceImage.src) return;
    lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
    lightboxImage.alt = sourceImage.alt || "Imagen ampliada";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  };

  zoomableTimelineImages.forEach((image) => {
    image.addEventListener("click", () => openLightbox(image));
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}

// ---------- timeline iterator (iterator pattern) ----------
(function () {
  const images = [
    {src: 'assets/img/linea de tiempo 1.jpeg', caption: 'Evento 1'},
    {src: 'assets/img/linea de tiempo 2.jpeg', caption: 'Evento 2'},
    {src: 'assets/img/linea de tiempo 3.jpeg', caption: 'Evento 3'},
    {src: 'assets/img/linea de tiempo 4.jpeg', caption: 'Evento 4'},
    {src: 'assets/img/linea de tiempo 5.jpeg', caption: 'Evento 5'}
  ];

  let index = 0;
  const imgEl = document.getElementById('timeline-current');
  const captionEl = document.getElementById('timeline-caption');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  function update() {
    const item = images[index];
    if (!item) return;
    imgEl.src = item.src;
    captionEl.textContent = item.caption;
  }

  if (prevBtn && nextBtn && imgEl && captionEl) {
    prevBtn.addEventListener('click', () => {
      index = (index - 1 + images.length) % images.length;
      update();
    });
    nextBtn.addEventListener('click', () => {
      index = (index + 1) % images.length;
      update();
    });
  }
})();

// theme toggle logic
(function () {
  const toggle = document.getElementById('theme-toggle');
  const apply = (theme) => {
    document.body.classList.toggle('light', theme === 'light');
    toggle.textContent = theme === 'light' ? '🌙' : '☀️';
  };
  toggle?.addEventListener('click', () => {
    const next = document.body.classList.contains('light') ? 'dark' : 'light';
    apply(next);
    localStorage.setItem('theme', next);
  });
  const saved = localStorage.getItem('theme');
  if (saved) apply(saved);
})();

// mobile navigation toggle
(function () {
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  navToggle?.addEventListener('click', () => {
    mainNav?.classList.toggle('open');
  });
})();
