// Theme Management
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
};

// Intersection Observer for scroll animations
const initScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // If it's a skill grid, trigger child animations
        if (entry.target.classList.contains('skills-grid')) {
          const bars = entry.target.querySelectorAll('.skill-fill');
          bars.forEach(bar => {
            bar.style.width = bar.dataset.width || '0%';
          });
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
};

// Skill bar helper
const initSkillBars = () => {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    // Store the width in data attribute and set to 0 initially if not visible
    const targetWidth = bar.style.width;
    bar.dataset.width = targetWidth;
    bar.style.width = '0%';
  });
};

// Smooth scroll for nav links
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
};

// Active link highlighting on scroll
const initActiveNav = () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
        link.style.color = 'var(--accent)';
      } else {
        link.style.color = '';
      }
    });
  });
};

// Initialize everything on load
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSkillBars();
  initScrollAnimations();
  initSmoothScroll();
  initActiveNav();
});
