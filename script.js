/* ==========================================================================
   Adil Elkheddari — Personal Portfolio Script
   Pure Vanilla JavaScript (ES6+), accessible, zero dependencies
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Project Case Study Data (no invented live URLs)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'portfolio',
      index: '01',
      category: 'Web Development · UI/UX',
      status: 'Personal Build',
      title: 'Personal Portfolio Website',
      summary:
        'A custom-designed personal portfolio crafted from scratch using semantic HTML5, modern CSS3, and Vanilla JavaScript. The goal was to achieve a calm, agency-inspired visual identity with clear hierarchy, smooth interactions, and thoughtful responsiveness across desktop, tablet, and mobile screens.',
      highlights: [
        'Editorial light palette built around alabaster, deep navy, and restrained blue accents',
        'Mobile-first CSS Grid and Flexbox layouts with fluid typography',
        'Accessible navigation drawer, active section tracking, and keyboard-friendly modal',
        'Performance-focused pure vector visuals with zero external image dependencies'
      ],
      tools: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'VS Code', 'GitHub'],
      availability:
        'You are viewing this project locally right now. Source files are organized directly as index.html, style.css, and script.js.'
    },
    {
      id: 'khdarie',
      index: '02',
      category: 'E-commerce · Branding',
      status: 'Concept Study',
      title: 'KHDARIÉ — Luxury Women’s Bags E-commerce Concept',
      summary:
        'An e-commerce brand and storefront concept created to explore how luxury positioning, minimalist visual storytelling, and online retail structure come together. KHDARIÉ imagines a refined women’s handbag label focused on timeless elegance and an uncluttered digital shopping experience.',
      highlights: [
        'Brand direction, naming aesthetic, and restrained luxury color palette',
        'Conceptual storefront layout designed to highlight product craftsmanship',
        'Audience positioning and content tone tailored for fashion-conscious shoppers',
        'Planning product collections, storytelling pages, and customer journey flow'
      ],
      tools: ['Branding', 'Online Stores', 'Digital Business', 'Canva', 'Shopify'],
      availability:
        'Concept project created for learning and creative exploration. No public live store URL is published.'
    },
    {
      id: 'dakhla',
      index: '03',
      category: 'Business · Market Research',
      status: 'Research Project',
      title: 'Dakhla GOLD — Hotel Business and Market Research Project',
      summary:
        'A structured business and market research project focused on a hospitality concept in Dakhla. The study explores how a hotel brand can stand out through clear positioning, guest experience insights, seasonality awareness, and digital visibility.',
      highlights: [
        'Analysis of target traveler segments and hospitality value propositions',
        'Exploration of local positioning and competitive differentiation opportunities',
        'Digital marketing considerations including SEO and social media storytelling',
        'Structured business thinking connecting guest expectations with brand identity'
      ],
      tools: ['Market Research', 'Digital Marketing', 'SEO', 'Content Strategy', 'Canva'],
      availability:
        'Academic and business research concept. No live external website URL is associated with this project.'
    }
  ];

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link, .mobile-cta'));
  const menuCloseTriggers = Array.from(document.querySelectorAll('[data-close-menu]'));

  const heroTilt = document.getElementById('heroTilt');
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const journeyTimeline = document.getElementById('journeyTimeline');
  const timelineProgress = document.getElementById('timelineProgress');

  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const openProjectBtns = Array.from(document.querySelectorAll('[data-open-project]'));

  const modal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCloseTriggers = Array.from(document.querySelectorAll('[data-close-modal]'));
  const modalIndex = document.getElementById('modalIndex');
  const modalCategory = document.getElementById('modalCategory');
  const modalStatusBadge = document.getElementById('modalStatusBadge');
  const modalVisual = document.getElementById('modalVisual');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTools = document.getElementById('modalTools');
  const modalAvailability = document.getElementById('modalAvailability');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const placeholderLinks = Array.from(document.querySelectorAll('[data-placeholder-link]'));
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const backToTopBtn = document.getElementById('backToTop');
  const currentYearEl = document.getElementById('currentYear');
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');

  /* State */
  let currentProjectIndex = 0;
  let lastFocusedElement = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utility: Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    toastEl.classList.add('is-visible');
    toastEl.setAttribute('aria-hidden', 'false');

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Scroll UI: Header Backdrop, Top Progress Bar & Timeline Line
     ------------------------------------------------------------------------ */
  let ticking = false;

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 18);
    }

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (journeyTimeline && timelineProgress) {
      const rect = journeyTimeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.72;
      const total = Math.max(rect.height, 1);
      const passed = viewportMid - rect.top;
      const ratio = Math.min(Math.max(passed / total, 0), 1);
      timelineProgress.style.transform = `scaleY(${ratio.toFixed(4)})`;
    }

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     Active Navigation Highlighting
     ------------------------------------------------------------------------ */
  const trackedSections = ['about', 'skills', 'projects', 'journey', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isMatch);
    });
  }

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5]
      }
    );

    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('is-locked');
    window.requestAnimationFrame(() => {
      if (mobileMenuClose) mobileMenuClose.focus();
    });
  }

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    const wasOpen = mobileMenu.classList.contains('is-open');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    if (!modal || !modal.classList.contains('is-open')) {
      document.body.classList.remove('is-locked');
    }
    if (wasOpen) {
      menuToggle.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu && mobileMenu.classList.contains('is-open');
      if (isOpen) closeMobileMenu();
      else openMobileMenu();
    });
  }

  menuCloseTriggers.forEach((el) => el.addEventListener('click', closeMobileMenu));
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  /* ------------------------------------------------------------------------
     Hero Subtle Interactive Tilt (Desktop fine pointer only)
     ------------------------------------------------------------------------ */
  if (heroTilt && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    heroTilt.addEventListener('pointermove', (event) => {
      const rect = heroTilt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 7;
      const rotateX = -y * 6;
      heroTilt.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    heroTilt.addEventListener('pointerleave', () => {
      heroTilt.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     Projects Filter
     ------------------------------------------------------------------------ */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category || '';
        const shouldShow = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !shouldShow);
        if (shouldShow) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Case Study Modal
     ------------------------------------------------------------------------ */
  function renderModal(index) {
    const project = PROJECTS[index];
    if (!project || !modal) return;

    currentProjectIndex = index;

    if (modalIndex) modalIndex.textContent = project.index;
    if (modalCategory) modalCategory.textContent = project.category;
    if (modalStatusBadge) modalStatusBadge.textContent = project.status;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalSummary) modalSummary.textContent = project.summary;
    if (modalAvailability) modalAvailability.textContent = project.availability;

    // Clone the matching card's custom vector visual into the modal banner
    if (modalVisual) {
      modalVisual.innerHTML = '';
      const sourceCard = document.querySelector(`.project-card[data-project-id="${project.id}"] .project-visual`);
      if (sourceCard) {
        const clone = sourceCard.cloneNode(true);
        modalVisual.appendChild(clone);
      }
    }

    if (modalHighlights) {
      modalHighlights.innerHTML = '';
      project.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
      });
    }

    if (modalTools) {
      modalTools.innerHTML = '';
      project.tools.forEach((tool) => {
        const span = document.createElement('span');
        span.textContent = tool;
        modalTools.appendChild(span);
      });
    }
  }

  function openProjectModal(projectId, triggerEl) {
    const index = PROJECTS.findIndex((p) => p.id === projectId);
    if (index === -1 || !modal) return;

    lastFocusedElement = triggerEl || document.activeElement;
    renderModal(index);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    window.requestAnimationFrame(() => {
      if (modalCloseBtn) modalCloseBtn.focus();
    });
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!mobileMenu || !mobileMenu.classList.contains('is-open')) {
      document.body.classList.remove('is-locked');
    }

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  openProjectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openProject;
      openProjectModal(id, btn);
    });
  });

  modalCloseTriggers.forEach((el) => el.addEventListener('click', closeProjectModal));

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      const prevIndex = (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      renderModal(prevIndex);
    });
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      const nextIndex = (currentProjectIndex + 1) % PROJECTS.length;
      renderModal(nextIndex);
    });
  }

  /* Global Keyboard Support (Escape + Left/Right inside modal) */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) {
        closeProjectModal();
      } else if (mobileMenu && mobileMenu.classList.contains('is-open')) {
        closeMobileMenu();
      }
    }

    if (modal && modal.classList.contains('is-open')) {
      if (event.key === 'ArrowRight') {
        const nextIndex = (currentProjectIndex + 1) % PROJECTS.length;
        renderModal(nextIndex);
      } else if (event.key === 'ArrowLeft') {
        const prevIndex = (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
        renderModal(prevIndex);
      } else if (event.key === 'Tab') {
        const focusable = Array.from(
          modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
  });

  /* ------------------------------------------------------------------------
     Contact Interactions: Copy Email & Placeholder Social Links
     ------------------------------------------------------------------------ */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'contact@example.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          tempInput.setAttribute('readonly', '');
          tempInput.style.position = 'absolute';
          tempInput.style.left = '-9999px';
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied';
        showToast('Placeholder email copied to clipboard.');
        window.setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 2200);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  }

  placeholderLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const label = link.dataset.placeholderLink || 'Profile';
      showToast(`${label} link placeholder — replace with your profile URL.`);
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form Validation & Draft Email Link Builder
     ------------------------------------------------------------------------ */
  function setFieldError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('senderName');
      const emailInput = document.getElementById('senderEmail');
      const messageInput = document.getElementById('senderMessage');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      let isValid = true;
      setFieldError('nameError', '');
      setFieldError('emailError', '');
      setFieldError('messageError', '');

      if (name.length < 2) {
        setFieldError('nameError', 'Please enter your name.');
        isValid = false;
      }

      if (!isValidEmail(email)) {
        setFieldError('emailError', 'Please enter a valid email address.');
        isValid = false;
      }

      if (message.length < 10) {
        setFieldError('messageError', 'Please write a brief message (at least 10 characters).');
        isValid = false;
      }

      if (!isValid) {
        if (formStatus) formStatus.hidden = true;
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const mailtoHref = `mailto:contact@example.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.innerHTML = '';
        const textNode = document.createTextNode(
          `Thank you, ${name}. Your message is ready to send via your email app (no backend server is attached): `
        );
        const link = document.createElement('a');
        link.href = mailtoHref;
        link.textContent = 'Open Email Draft';
        formStatus.appendChild(textNode);
        formStatus.appendChild(link);
        formStatus.hidden = false;
      }

      showToast('Message draft prepared successfully.');
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Back to Top Button
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }
})();
