// =============================================
// SITEFÁCIL — JAVASCRIPT GLOBAL
// =============================================

// ── MENU HAMBURGER ──
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ── MARCAR LINK ATIVO NO MENU ──
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ── ANIMAÇÃO DE ENTRADA (Intersection Observer) ──
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));
}

// ── TYPEWRITER EFFECT ──
const typewriterEl = document.querySelector('.typewriter');
if (typewriterEl) {
  const text = typewriterEl.dataset.text || typewriterEl.textContent;
  typewriterEl.textContent = '';
  let i = 0;

  function type() {
    if (i < text.length) {
      typewriterEl.textContent += text.charAt(i);
      i++;
      setTimeout(type, 55);
    }
  }
  setTimeout(type, 400);
}

// ── FORMULÁRIO EMAILJS ──
const orcamentoForm = document.getElementById('orcamento-form');
if (orcamentoForm) {

  // Inicializar EmailJS com sua Public Key
  emailjs.init("VYMjALaHTeBaRXTab");

  orcamentoForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = this.querySelector('button[type="submit"]');
    const errorMsg = document.getElementById('form-error');
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    if (errorMsg) errorMsg.style.display = 'none';

    emailjs.sendForm('service_n4mobxa', 'template_k8t35eg', this)
      .then(() => {
        document.getElementById('form-wrapper-inner').style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        if (errorMsg) errorMsg.style.display = 'block';
        btn.textContent = 'ENVIAR ORÇAMENTO →';
        btn.disabled = false;
      });
  });
}

// ── NAVBAR SOMBRA AO SCROLL ──
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }
});