// SUPERCARS GALLERY - interactions
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const carCards = document.querySelectorAll('.car-card');
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const floatingCard = document.getElementById('floatingCard');

  /* ---- header state + active nav link ---- */
  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);

    const scrollPos = window.scrollY + 140;
    let current = 'home';
    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---- mobile menu ---- */
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      const icon = menuToggle.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    });
  });

  /* ---- gallery filtering ---- */
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;
      carCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.brand === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---- floating hero card hover effect ---- */
  if (floatingCard) {
    floatingCard.addEventListener('mouseenter', () => {
      floatingCard.style.transform = 'perspective(800px) rotateY(-5deg) rotateX(3deg) scale(1.05)';
      floatingCard.style.boxShadow = '0 25px 60px rgba(138, 43, 226, 0.3)';
    });

    floatingCard.addEventListener('mouseleave', () => {
      floatingCard.style.transform = 'perspective(800px) rotateY(-5deg) rotateX(3deg) scale(1)';
      floatingCard.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.5)';
    });
  }

  /* ---- scroll reveal ---- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // safety net: never leave content hidden if the observer does not fire
  window.setTimeout(() => {
    revealItems.forEach((item) => item.classList.add('visible'));
  }, 1800);

  /* ---- contact form ---- */
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in every field before sending.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = 'That email address does not look right.';
      return;
    }

    formStatus.textContent = `Thanks ${name}, your message has been sent.`;
    form.reset();
  });
});
