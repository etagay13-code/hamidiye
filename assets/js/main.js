// Hero slider — auto-rotating
(() => {
  const slider = document.getElementById('heroSlider');
  if (!slider) return;
  const hero = slider.closest('.hero');
  const slides = slider.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('#heroControls button');
  let current = 0;
  let timer;

  const syncBrandedMode = () => {
    const isBranded = slides[current].dataset.branded === 'true';
    hero.classList.toggle('is-branded', isBranded);
  };

  const go = (index) => {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
    syncBrandedMode();
  };

  const start = () => {
    timer = setInterval(() => go(current + 1), 5500);
  };
  const stop = () => clearInterval(timer);

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stop();
      go(i);
      start();
    });
  });

  syncBrandedMode();
  start();
})();

// Navbar scroll
const navbar = document.querySelector('.navbar');
const onScroll = () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll);
onScroll();

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Counter animation
const animateCount = (el, target, duration = 2000) => {
  const start = performance.now();
  const isFloat = target % 1 !== 0;
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = isFloat ? val.toFixed(1) : Math.floor(val).toLocaleString('tr-TR');
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString('tr-TR');
  };
  requestAnimationFrame(step);
};
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseFloat(e.target.dataset.count);
      animateCount(e.target, target);
      countIO.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

// Amount selector
document.querySelectorAll('.amounts-grid').forEach(grid => {
  const customInput = grid.parentElement.querySelector('.amount-custom');
  grid.querySelectorAll('.amount-option').forEach(opt => {
    opt.addEventListener('click', () => {
      grid.querySelectorAll('.amount-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      if (customInput) customInput.value = '';
    });
  });
  if (customInput) {
    customInput.addEventListener('input', () => {
      grid.querySelectorAll('.amount-option').forEach(o => o.classList.remove('active'));
    });
  }
});

// Contact form (frontend only — backend gelecek)
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type=submit]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Mesajınız Alındı';
    btn.style.background = 'linear-gradient(135deg, var(--emerald-600), var(--emerald-700))';
    setTimeout(() => {
      contactForm.reset();
      btn.innerHTML = originalText;
      btn.style.background = '';
    }, 2400);
  });
}

// Donation form (frontend only)
const donationForm = document.querySelector('#donationForm');
if (donationForm) {
  donationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const activeAmount = donationForm.querySelector('.amount-option.active');
    const customVal = donationForm.querySelector('.amount-custom')?.value;
    const amount = activeAmount?.dataset.value || customVal;
    if (!amount) {
      alert('Lütfen bir bağış miktarı seçiniz.');
      return;
    }
    alert(`Bağışınız için teşekkür ederiz! Tutar: €${amount}\n\n(Ödeme entegrasyonu backend aşamasında eklenecektir.)`);
  });
}
