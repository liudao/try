/* CubixAI - Main JS */

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Smooth close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// Pricing toggle
const billingToggle = document.getElementById('billingToggle');
let isYearly = false;
billingToggle.addEventListener('click', () => {
  isYearly = !isYearly;
  billingToggle.classList.toggle('on', isYearly);
  const labels = billingToggle.parentElement.querySelectorAll('span:not(.save-badge)');
  labels[0].classList.toggle('active', !isYearly);
  labels[1].classList.toggle('active', isYearly);
  document.querySelectorAll('.price-amount[data-monthly]').forEach(el => {
    el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
  });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  btn.innerHTML = '✓ 提交成功，我们将尽快联系您！';
  btn.style.background = 'linear-gradient(135deg, #34d399, #10b981)';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '提交申请 <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
  }, 4000);
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function addRevealClasses() {
  const selectors = [
    '.feature-card', '.case-card', '.team-card',
    '.pricing-card', '.solution-info', '.solution-visual',
    '.section-header', '.trusted', '.contact-info', '.contact-form'
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.07}s`;
      revealObserver.observe(el);
    });
  });
}
addRevealClasses();

// Animated counter
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Trigger counters when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const text = el.textContent;
        const numMatch = text.match(/[\d.]+/);
        if (!numMatch) return;
        const num = parseFloat(numMatch[0]);
        const suffix = text.replace(numMatch[0], '');
        if (text.includes('.')) {
          let progress = 0;
          const interval = setInterval(() => {
            progress += 0.05;
            if (progress >= 1) { el.textContent = text; clearInterval(interval); return; }
            el.textContent = (num * Math.min(progress, 1)).toFixed(1) + suffix;
          }, 40);
        } else {
          animateCounter(el, num, suffix);
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero-stats');
if (statsSection) statsObserver.observe(statsSection);

// Particle effect in hero
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 8;
    const dur = Math.random() * 6 + 8;
    p.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      border-radius: 50%;
      background: rgba(99,102,241,${Math.random() * 0.4 + 0.1});
      left: ${x}%; top: ${y}%;
      animation: floatParticle ${dur}s ${delay}s ease-in-out infinite;
      pointer-events: none;
    `;
    container.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
      25% { transform: translateY(-30px) translateX(10px); opacity: 0.8; }
      50% { transform: translateY(-15px) translateX(-10px); opacity: 0.5; }
      75% { transform: translateY(-40px) translateX(5px); opacity: 0.9; }
    }
  `;
  document.head.appendChild(style);
}
createParticles();

// Active nav link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + entry.target.id
          ? 'white' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => sectionObserver.observe(s));

// Bar chart animation in mockup
function animateBars() {
  const bars = document.querySelectorAll('.chart-bars .bar');
  bars.forEach((bar, i) => {
    const finalHeight = bar.style.height;
    bar.style.height = '0%';
    setTimeout(() => {
      bar.style.transition = 'height 0.8s cubic-bezier(.4,0,.2,1)';
      bar.style.height = finalHeight;
    }, 600 + i * 80);
  });
}
animateBars();

// Typing animation for AI chat response
function typeAIResponse() {
  const aiBubble = document.querySelector('.chat-bubble.ai');
  if (!aiBubble) return;
  const msg = '本月销售额同比增长 23.4%，重点品类表现强劲...';
  setTimeout(() => {
    aiBubble.innerHTML = '';
    let i = 0;
    const interval = setInterval(() => {
      aiBubble.textContent += msg[i++];
      if (i >= msg.length) clearInterval(interval);
    }, 60);
  }, 2800);
}
typeAIResponse();
