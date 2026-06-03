// ─── GSAP ANIMATIONS ───

gsap.registerPlugin(ScrollTrigger);

// Fallback: если ScrollTrigger не сработал, показываем всё принудительно
setTimeout(() => {
  document.querySelectorAll('.reveal').forEach(el => {
    if (getComputedStyle(el).opacity === '0') el.classList.add('visible');
  });
}, 5000);

ScrollTrigger.addEventListener('refresh', () => {
  document.querySelectorAll('.reveal').forEach(el => {
    if (parseFloat(getComputedStyle(el).opacity) < 0.5) el.classList.add('visible');
  });
});

// Nav entrance
gsap.from('nav', {
  y: -80,
  opacity: 0,
  duration: 0.8,
  ease: 'power3.out'
});

// Hero entrance timeline
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
heroTl
  .from('.hero-tag', { x: -40, opacity: 0, duration: 0.8 }, 0.15)
  .from('.hero-title', { x: -50, opacity: 0, duration: 0.9 }, 0.25)
  .from('.hero-desc', { x: -30, opacity: 0, duration: 0.7 }, 0.4)
  .from('.hero-actions', { y: 20, opacity: 0, duration: 0.6 }, 0.55)
  .from('.hero-stats', { y: 30, opacity: 0, duration: 0.7 }, 0.7)
  .from('.hero-right', { x: 60, opacity: 0, duration: 1 }, 0.2)
  .from('.hero-badge', { y: 30, opacity: 0, duration: 0.6 }, 0.9);

// Counter animation
function animateCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    gsap.fromTo(counter,
      { textContent: 0 },
      {
        textContent: target,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });
}
animateCounters();

// Section reveals — GSAP анимирует ОТ css-состояния (opacity:0, y:40) К финалу
function animateReveal(selector, vars = {}) {
  gsap.utils.toArray(selector).forEach((el, i) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
        once: true
      },
      delay: i * (vars.staggerDelay || 0.07),
      onComplete: () => el.classList.add('visible'),
      ...vars
    });
  });
}

animateReveal('.reveal');
animateReveal('.step', { staggerDelay: 0.15, ease: 'back.out(1.4)', duration: 0.8 });
animateReveal('.project-card', { staggerDelay: 0.15, ease: 'power3.out', duration: 0.8 });
animateReveal('.review-card', { staggerDelay: 0.15, duration: 0.7 });

// Guarantee items — с разных сторон
gsap.utils.toArray('.guarantee-item').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1,
    x: 0,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      toggleActions: 'play none none none',
      once: true
    },
    delay: i * 0.1,
    onComplete: () => el.classList.add('visible')
  });
});

// Parallax effect on hero image
gsap.to('.hero-img', {
  y: 40,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1.5
  }
});

// Form entrance
gsap.to('.calc-form', {
  opacity: 1,
  x: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#form',
    start: 'top 80%',
    toggleActions: 'play none none none',
    once: true
  }
});

// Material cards
animateReveal('.material-card', { staggerDelay: 0.12, duration: 0.7 });

// Partner logos
animateReveal('.partner-logo', { staggerDelay: 0.06, duration: 0.5 });

// ─── PRICE CALCULATOR ───

const prices = { 'Газобетон': 22000, 'Кирпич': 28000, 'Брус': 20000, 'Каркасный': 18000 };
const areaRange = document.getElementById('areaRange');
const areaVal = document.getElementById('areaVal');
const material = document.getElementById('material');
const priceDisplay = document.getElementById('priceDisplay');

function updatePrice() {
  const area = parseInt(areaRange.value);
  areaVal.textContent = area + ' м²';
  const mat = material.value;
  const ppm = prices[mat] || 22000;
  const total = area * ppm;
  priceDisplay.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

areaRange.addEventListener('input', updatePrice);
material.addEventListener('change', updatePrice);

areaRange.addEventListener('input', () => {
  const progress = (areaRange.value - areaRange.min) / (areaRange.max - areaRange.min) * 100;
  areaRange.style.background = 'linear-gradient(to right, var(--rust) 0%, var(--rust) ' + progress + '%, var(--fog) ' + progress + '%, var(--fog) 100%)';
});

// ─── STRETCHED CTA ───

const stickyCta = document.getElementById('stickyCta');

window.addEventListener('scroll', () => {
  stickyCta.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

// ─── BURGER MENU ───

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
const overlay = document.createElement('div');
overlay.className = 'mobile-overlay';
document.body.appendChild(overlay);

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks.classList.toggle('active');
  overlay.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

overlay.addEventListener('click', () => {
  burger.classList.remove('active');
  navLinks.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ─── MODAL ───

const modal = document.getElementById('modal');
const modalForm = document.getElementById('modalForm');
const successMsg = document.getElementById('successMsg');

function submitForm() {
  const phone = document.getElementById('phone').value;
  if (!phone) { document.getElementById('phone').focus(); return; }
  modal.classList.add('open');
  document.getElementById('mPhone').value = phone;
  modalForm.style.display = 'block';
  successMsg.style.display = 'none';
}

function submitModal() {
  const phone = document.getElementById('mPhone').value;
  if (!phone) { document.getElementById('mPhone').focus(); return; }
  gsap.to(modalForm, {
    opacity: 0,
    duration: 0.3,
    onComplete: () => {
      modalForm.style.display = 'none';
      modalForm.style.opacity = 1;
      successMsg.style.display = 'block';
      gsap.from(successMsg, { y: 20, opacity: 0, duration: 0.5 });
    }
  });
  setTimeout(closeModal, 4000);
}

function closeModal() {
  gsap.to('.modal', {
    scale: 0.9,
    opacity: 0,
    duration: 0.2,
    onComplete: () => {
      modal.classList.remove('open');
      gsap.set('.modal', { scale: 1, opacity: 1 });
      modalForm.style.display = 'block';
      successMsg.style.display = 'none';
    }
  });
}

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

// ─── PHONE MASK ───

function maskPhone(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.startsWith('8')) v = '7' + v.slice(1);
  let f = '';
  if (v.length > 0) f = '+7';
  if (v.length > 1) f += ' (' + v.substring(1, 4);
  if (v.length >= 4) f += ') ' + v.substring(4, 7);
  if (v.length >= 7) f += '-' + v.substring(7, 9);
  if (v.length >= 9) f += '-' + v.substring(9, 11);
  input.value = f;
}

document.querySelectorAll('input[type=tel]').forEach(el => {
  el.addEventListener('input', () => maskPhone(el));
});

// ─── SMOOTH ANCHOR SCROLL ───

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    gsap.to(window, {
      scrollTo: { y: top, autoKill: false },
      duration: 1,
      ease: 'power3.inOut'
    });
  });
});

// ─── CURSOR ───

if (window.innerWidth > 1024) {
  document.querySelector('.cursor-dot').style.display = 'block';
  document.querySelector('.cursor-ring').style.display = 'block';

  document.addEventListener('mousemove', e => {
    gsap.to('.cursor-dot', { x: e.clientX - 4, y: e.clientY - 4, duration: 0.1 });
    gsap.to('.cursor-ring', { x: e.clientX - 16, y: e.clientY - 16, duration: 0.3, ease: 'power2.out' });
  });

  document.querySelectorAll('a, button, .project-card, input, select, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to('.cursor-ring', { scale: 1.5, borderColor: 'var(--rust)', duration: 0.3 }));
    el.addEventListener('mouseleave', () => gsap.to('.cursor-ring', { scale: 1, borderColor: 'var(--clay)', duration: 0.3 }));
  });
}

// ─── KEYBOARD ───

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});