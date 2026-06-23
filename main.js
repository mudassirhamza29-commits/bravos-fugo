// Bravos Media — Global JavaScript
(function () {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('page-loaded');
    setActiveNav();
    setupMobileMenu();
    setupPageTransitions();
    setupRevealAnimations();
    setupCounters();
    setupPortfolioFilters();
    setupContactForm();
    setupAccordion();
    setupNewsletter();
    staggerPortfolioCards();
  });

  function currentFile() {
    const file = window.location.pathname.split('/').pop();
    return file || 'index.html';
  }

  function setActiveNav() {
    const page = currentFile();
    $$('.nav-link, .mobile-nav-link').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  function setupMobileMenu() {
    const button = $('#mobile-menu-btn');
    const drawer = $('#mobile-menu');
    if (!button || !drawer) return;

    button.addEventListener('click', () => {
      drawer.classList.toggle('open');
      button.setAttribute('aria-expanded', drawer.classList.contains('open'));
    });
  }

  function setupPageTransitions() {
    $$('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      link.addEventListener('click', (event) => {
        const target = link.getAttribute('target');
        if (target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(() => { window.location.href = href; }, 260);
      });
    });
  }

  function setupRevealAnimations() {
    const reveals = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

    reveals.forEach((el) => observer.observe(el));
  }

  function setupCounters() {
    const counters = $$('.counter');
    if (!counters.length) return;

    const animateCounter = (counter) => {
      const target = Number(counter.dataset.target || 0);
      const prefix = counter.dataset.prefix || '';
      const suffix = counter.dataset.suffix || '';
      const duration = 1450;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        counter.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach((counter) => observer.observe(counter));
  }

  function setupPortfolioFilters() {
    const buttons = $$('.filter-btn');
    const cards = $$('.portfolio-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.dataset.filter;
        cards.forEach((card, index) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !match);
          if (match) {
            card.classList.remove('visible');
            setTimeout(() => card.classList.add('visible'), index * 45);
          }
        });
      });
    });
  }

  function staggerPortfolioCards() {
    const cards = $$('.portfolio-card.stagger');
    cards.forEach((card, index) => {
      setTimeout(() => card.classList.add('visible'), 110 + index * 80);
    });
  }

  function setupContactForm() {
    const form = $('#contact-form');
    const success = $('#form-success');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      const requiredFields = $$('[data-required]', form);

      requiredFields.forEach((field) => {
        const wrapper = field.closest('.field-wrap');
        const error = wrapper ? $('.error-text', wrapper) : null;
        let message = '';
        if (!field.value.trim()) message = 'This field is required.';
        if (field.type === 'email' && field.value.trim() && !/^\S+@\S+\.\S+$/.test(field.value.trim())) {
          message = 'Please enter a valid email address.';
        }
        if (error) error.textContent = message;
        if (message) valid = false;
      });

      if (!valid) return;
      form.classList.add('hidden');
      if (success) {
        success.classList.remove('hidden');
        setTimeout(() => success.classList.add('visible'), 20);
      }
    });
  }

  function setupAccordion() {
    $$('.accordion-item').forEach((item) => {
      const trigger = $('.accordion-trigger', item);
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const parent = item.parentElement;
        $$('.accordion-item', parent).forEach((other) => {
          if (other !== item) other.classList.remove('open');
        });
        item.classList.toggle('open');
      });
    });
  }

  function setupNewsletter() {
    const form = $('#newsletter-form');
    const note = $('#newsletter-note');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $('input[type="email"]', form);
      if (!input || !/^\S+@\S+\.\S+$/.test(input.value.trim())) {
        if (note) note.textContent = 'Enter a valid email to subscribe.';
        return;
      }
      input.value = '';
      if (note) note.textContent = 'Subscribed. Brave updates incoming.';
    });
  }
})();
