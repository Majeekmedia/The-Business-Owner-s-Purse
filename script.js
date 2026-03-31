/* ============================================
   THE BUSINESS OWNER'S PURSE — Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- CONFIGURATION ----
  // Replace with the actual WhatsApp number (include country code, no + or spaces)
  const WHATSAPP_NUMBER = '2349073730601';

  // Pre-filled messages
  const ORDER_MESSAGE = encodeURIComponent(
    "Hi, i want to order The Business Owner's Purse. My name is "
  );
  const FREE_GUIDE_MESSAGE = encodeURIComponent(
    "Hi, i want the free guide for The Business Owner's Purse. My name is "
  );

  // ---- 1. NAVBAR SCROLL EFFECT ----
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ---- 2. MOBILE HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ---- 3. WHATSAPP ORDER BUTTONS ----
  const orderButtons = document.querySelectorAll(
    '#navOrderBtn, #heroOrderBtn, #finalOrderBtn, .order-btn'
  );

  orderButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // For pricing cards, customize the message with the package name
      let msg = ORDER_MESSAGE;
      const card = btn.closest('.pricing-card');
      if (card) {
        const tierEl = card.querySelector('.pricing-tier');
        const priceEl = card.querySelector('.pricing-price');
        if (tierEl && priceEl) {
          const tier = tierEl.textContent.trim();
          const price = priceEl.textContent.trim();
          msg = encodeURIComponent(
            `Hi, i want to order The Business Owner's Purse (${tier} Package - ${price}). My name is `
          );
        }
      }

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener');
    });
  });

  // ---- 4. WHATSAPP FREE GUIDE BUTTONS ----
  const freeGuideButtons = document.querySelectorAll('.free-guide-btn');

  freeGuideButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${FREE_GUIDE_MESSAGE}`, '_blank', 'noopener');
    });
  });

  // ---- 5. FAQ ACCORDION ----
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items first
      faqItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ---- 6. SCROLL REVEAL ANIMATION ----
  const revealElements = document.querySelectorAll('.reveal');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- 7. SMOOTH SCROLL FOR ANCHOR LINKS ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

});
