// ===== NAVBAR DROPDOWN on mobile =====
document.querySelectorAll('.has-drop > a').forEach(link => {
  link.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const li = this.parentElement;
      li.classList.toggle('open');
    }
  });
});

// ===== ANIMATED COUNTER =====
function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start);
  }, 16);
}

function onVisible(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const target = parseInt(num.textContent, 10);
        animateCounter(num, target, 1500);
      });
      observer.unobserve(entry.target);
    }
  });
}

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  const observer = new IntersectionObserver(onVisible, { threshold: 0.3 });
  observer.observe(statsSection);
}

// ===== HERO BACKGROUND SLIDER =====
const heroSlide = document.querySelector('.hero-slide');
const heroImages = [
  'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1400&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80',
  'https://images.unsplash.com/photo-1504222490345-c075b7003c6e?w=1400&q=80'
];
let heroIdx = 0;
if (heroSlide) {
  setInterval(() => {
    heroIdx = (heroIdx + 1) % heroImages.length;
    heroSlide.style.transition = 'opacity 1s ease';
    heroSlide.style.opacity = '0';
    setTimeout(() => {
      heroSlide.style.backgroundImage = `url('${heroImages[heroIdx]}')`;
      heroSlide.style.opacity = '1';
    }, 1000);
  }, 5000);
}

// ===== TIRE FINDER FORM =====
const submitBtn = document.querySelector('.btn-submit');
if (submitBtn) {
  submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const width = document.querySelector('[name], select:nth-of-type(1)')?.value || '185';
    alert(`Searching for tires with your selected specifications!\nCheck back for results.`);
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ===== NEWSLETTER =====
const newsletterBtn = document.querySelector('.newsletter-form button');
const newsletterInput = document.querySelector('.newsletter-form input');
if (newsletterBtn) {
  newsletterBtn.addEventListener('click', function() {
    const email = newsletterInput?.value.trim();
    if (!email || !email.includes('@')) {
      newsletterInput.style.borderColor = '#e74c3c';
      setTimeout(() => newsletterInput.style.borderColor = '', 2000);
      return;
    }
    newsletterBtn.textContent = '✓ Done!';
    newsletterInput.value = '';
    setTimeout(() => { newsletterBtn.textContent = 'GO'; }, 2000);
  });
}
