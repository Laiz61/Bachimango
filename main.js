/* ===== BACHIMANGO — JavaScript ===== */

// ── Navegación entre páginas ──
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const navLink = document.querySelector(`nav a[data-page="${pageId}"]`);
  if (navLink) navLink.classList.add('active');
}

// ── Scroll Reveal ──
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
}

// ── Carrusel de Productos Innovadores ──
class ProductCarousel {
  constructor(container) {
    this.container = container;
    this.track = container.querySelector('.carousel-track');
    this.slides = container.querySelectorAll('.carousel-slide');
    this.dots = container.querySelectorAll('.dot');
    this.current = 0;
    this.total = this.slides.length;
    this.autoTimer = null;
    this.init();
  }

  init() {
    this.container.querySelector('.btn-prev')?.addEventListener('click', () => this.prev());
    this.container.querySelector('.btn-next')?.addEventListener('click', () => this.next());
    this.dots.forEach((dot, i) => dot.addEventListener('click', () => this.goTo(i)));
    this.startAuto();

    // Swipe touch support
    let startX = 0;
    this.track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    this.track.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx > 50) this.prev();
      else if (dx < -50) this.next();
    });
  }

  goTo(index) {
    this.current = (index + this.total) % this.total;
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
    // Trigger mango animation on new slide
    const activeSlide = this.slides[this.current];
    const img = activeSlide.querySelector('.carousel-slide-img');
    if (img) {
      img.classList.remove('mango-drop');
      void img.offsetWidth; // reflow
      img.classList.add('mango-drop');
    }
  }

  next() { this.goTo(this.current + 1); }
  prev() { this.goTo(this.current - 1); }

  startAuto() {
    this.autoTimer = setInterval(() => this.next(), 5000);
    this.container.addEventListener('mouseenter', () => clearInterval(this.autoTimer));
    this.container.addEventListener('mouseleave', () => {
      this.autoTimer = setInterval(() => this.next(), 5000);
    });
  }
}

// ── Contador animado ──
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// ── Partículas de mango en el hero ──
function createMangoParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const emojis = ['🥭', '🌿', '🍃', '✨', '🌱'];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('span');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      font-size: ${1 + Math.random() * 1.5}rem;
      opacity: ${0.1 + Math.random() * 0.15};
      pointer-events: none;
      animation: floatRandom ${6 + Math.random() * 6}s ease-in-out infinite;
      animation-delay: -${Math.random() * 6}s;
      z-index: 1;
    `;
    hero.appendChild(el);
  }
}

// ── Efecto tipeo en hero ──
function typewriterEffect(el, texts, speed = 80) {
  let textIdx = 0, charIdx = 0, deleting = false;
  function tick() {
    const current = texts[textIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        textIdx = (textIdx + 1) % texts.length;
      }
    }
    setTimeout(tick, deleting ? speed / 2 : speed);
  }
  tick();
}

// ── Hover tilt en tarjetas ──
function initTilt() {
  document.querySelectorAll('.product-card, .team-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ── Toast de bienvenida ──
function showWelcomeToast() {
  const toast = document.createElement('div');
  toast.innerHTML = '🥭 ¡Bienvenido a BACHIMANGO! Proyecto emprendedor COBAEM 03';
  toast.style.cssText = `
    position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%) translateY(80px);
    background: linear-gradient(135deg, #1a472a, #2d6a4f);
    color: white; padding: 1rem 2rem; border-radius: 50px;
    font-family: 'Nunito', sans-serif; font-weight: 700;
    box-shadow: 0 12px 40px rgba(26,71,42,0.4);
    transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    z-index: 9999; font-size: 0.95rem; white-space: nowrap;
    border: 2px solid rgba(244,196,48,0.5);
  `;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(0)'; }, 300);
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  showPage('page-inicio');
  initScrollReveal();
  createMangoParticles();
  initTilt();
  showWelcomeToast();

  // Carrusel
  const carouselEl = document.getElementById('productos-carousel');
  if (carouselEl) new ProductCarousel(carouselEl);

  // Typewriter
  const twEl = document.querySelector('.hero-typewriter');
  if (twEl) typewriterEffect(twEl, [
    'Mermelada de Mango 🍯',
    'Gomitas de Mango 🍬',
    'Agua Fresca de Mango 🥤',
    'Mango Enchilado 🌶️',
    'Licor Artesanal de Mango 🍶'
  ]);

  // Counters al hacer scroll
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }

  // Cerrar menú móvil al hacer clic
  document.querySelectorAll('nav a[data-page]').forEach(link => {
    link.addEventListener('click', () => {
      const pageId = link.dataset.page;
      showPage(pageId);
    });
  });
});
