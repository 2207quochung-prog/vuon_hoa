(() => {
  'use strict';

  /* =====================================================
     Night sky: twinkling stars + the occasional shooting star
     ===================================================== */

  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let stars = [];
  let shootingStars = [];
  let width, height;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    const count = Math.round((width * height) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.9,
      radius: Math.random() * 1.3 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.006
    }));
  }

  function maybeSpawnShootingStar() {
    if (prefersReducedMotion) return;
    if (Math.random() < 0.0028 && shootingStars.length < 2) {
      const startX = Math.random() * width * 0.6 + width * 0.2;
      shootingStars.push({
        x: startX,
        y: Math.random() * height * 0.25,
        length: Math.random() * 80 + 60,
        speed: Math.random() * 6 + 8,
        angle: Math.PI / 5,
        life: 1
      });
    }
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, width, height);

    // twinkling stars
    for (const star of stars) {
      const twinkle = prefersReducedMotion
        ? 0.8
        : 0.55 + 0.45 * Math.sin(time * star.speed + star.phase);
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 242, 201, ${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    // shooting stars
    maybeSpawnShootingStar();
    shootingStars.forEach((s) => {
      const dx = Math.cos(s.angle) * s.length;
      const dy = Math.sin(s.angle) * s.length;
      const gradient = ctx.createLinearGradient(s.x, s.y, s.x - dx, s.y - dy);
      gradient.addColorStop(0, `rgba(255, 246, 224, ${s.life})`);
      gradient.addColorStop(1, 'rgba(255, 246, 224, 0)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - dx, s.y - dy);
      ctx.stroke();

      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.life -= 0.012;
    });
    shootingStars = shootingStars.filter((s) => s.life > 0 && s.y < height);

    requestAnimationFrame(drawStars);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  requestAnimationFrame(drawStars);

  /* =====================================================
     Screen transition: opening -> garden
     ===================================================== */

  const openingScreen = document.getElementById('opening-screen');
  const gardenScreen = document.getElementById('garden-screen');
  const openGiftBtn = document.getElementById('open-gift-btn');

  openGiftBtn.addEventListener('click', () => {
    openingScreen.classList.remove('is-active');
    // small delay so the fade-out finishes before the garden fades in
    window.setTimeout(() => {
      gardenScreen.classList.add('is-active');
    }, 250);
  });

  /* =====================================================
     Photo placeholders: images/em1.jpg, images/em2.jpg, ...
     If a photo hasn't been added yet, fall back to a soft icon
     instead of showing a broken image.
     ===================================================== */

  document.querySelectorAll('.flower-center img').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.flower-center').classList.add('no-photo');
    }, { once: true });
  });

})();


const modal = document.getElementById("image-modal");
const modalImage = document.getElementById("modal-image");
const closeModal = document.getElementById("close-modal");

document.querySelectorAll(".flower-center img").forEach(img => {
  img.addEventListener("click", (e) => {
    e.stopPropagation();
    modalImage.src = img.src;
    modal.classList.add("show");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});
