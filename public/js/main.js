/*
  Gem Akinbo — Mobile App Trainee Developer Portfolio
  Vanilla JavaScript interactions (no frameworks)
*/

(function () {
  'use strict';

  /* ============================
     DATA: GALLERY PHOTOS (8)
     ============================ */
  const PHOTOS = [
    {
      src: './assets/aistudio/Screenshot_20261230_091718_Gallery_f2e2563b.jpg',
      title: 'Matriculation Day Portrait',
      description: 'Home portrait taken outdoors on matriculation day in a denim overshirt holding my royal blue academic gown.',
      alt: 'Gem Akinbo wearing a blue denim overshirt and holding a royal blue academic gown outdoors'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091643_Gallery_6e0c5e6d.jpg',
      title: 'Squad Photo Outdoors',
      description: 'Standing together with friends after a busy day—great memories and solid support all around.',
      alt: 'Group photo outdoors with friends standing together'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091420_GitHub_3b4caf1b.jpg',
      title: 'Class of 2023 Throwback',
      description: 'A favorite Friday throwback snapshot (15.12.23) with classmates in school uniforms.',
      alt: 'Retro dated school hallway group photo in checkered shirts and purple uniforms'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091627_Gallery_3fe87fd1.jpg',
      title: 'Hanging Out After Class',
      description: 'Another relaxed group moment outdoors with folders in hand before heading home.',
      alt: 'Second group photo with friends outdoors holding folders'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091755_Gallery_4b7de98b.jpg',
      title: 'Walking Across Campus',
      description: 'An unposed campus selfie along the red-earth path beneath the trees.',
      alt: 'Outdoor campus walk selfie along a red-earth path with trees'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091802_Gallery_9b467f49.jpg',
      title: 'Mirror Snapshot With a Friend',
      description: 'Quick indoor mirror photo with a close friend between sessions.',
      alt: 'Mirror selfie with a friend inside wearing a blue polo shirt'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091658_Gallery_91f49ef3.jpg',
      title: 'Street Selfie With the Crew',
      description: 'Wide candid selfie with the guys right out on the street.',
      alt: 'Candid street selfie with three friends smiling outdoors'
    },
    {
      src: './assets/aistudio/Screenshot_20261230_091956_Gallery_a742bea8.jpg',
      title: 'Matriculation Day Laughs',
      description: 'Goofy campus-lawn selfie from matriculation day, keeping things lighthearted.',
      alt: 'Fun matriculation day selfie on campus lawn with dizzy emoji stickers'
    }
  ];

  /* ============================
     DATA: PROJECT DETAILS (FROM CV)
     ============================ */
  const PROJECTS = {
    mapsbyfuta: {
      meta: 'Mapping · 2026 – Present',
      title: 'MapsByFUTA',
      summary:
        'Campus navigation and local discovery platform built for students and visitors at the Federal University of Technology, Akure.',
      points: [
        'Work on backend and technical development, organising the platform’s services and data as it grows.',
        'Contribute to technical decisions alongside a teammate on the MapsByFUTA product team.',
        'Collaborate with students, business owners, and local stakeholders to identify useful campus information and features.'
      ],
      stack: 'React · OpenStreetMap · Leaflet · Supabase',
      liveUrl: 'https://mapsbyfuta.xyz',
      liveLabel: 'Visit mapsbyfuta.xyz'
    },
    mailgpt: {
      meta: 'AI & Backend · 2025 – Present',
      title: 'MailGPT',
      summary:
        'An AI-assisted mailing prototype built as part of ongoing personal product experiments.',
      points: [
        'Explores AI-assisted email drafting and practical workflow automation.',
        'Connects backend API services and application logic for end-to-end testing.',
        'Built iteratively through debugging and refining features around real use cases.'
      ],
      stack: 'JavaScript · Node.js · APIs'
    },
    clicknsend: {
      meta: 'Real-Time · 2025 – Present',
      title: 'Click-n-Send',
      summary:
        'A real-time messaging experiment focused on responsive communication and reliable delivery.',
      points: [
        'Explores real-time message flows and backend communication patterns.',
        'Focuses on keeping message sending and updates quick and straightforward to use.',
        'Built to strengthen hands-on experience with APIs, state updates, and debugging.'
      ],
      stack: 'JavaScript · Real-Time Messaging · Backend'
    },
    sweeger: {
      meta: 'Real-Time · 2025 – Present',
      title: 'Sweeger',
      summary:
        'A watch-together web application built using WebRTC for synchronized real-time viewing.',
      points: [
        'Uses WebRTC for real-time peer communication and shared viewing sessions.',
        'Explores how real-time media applications coordinate playback across connected users.',
        'Developed as a hands-on engineering experiment in modern browser capabilities.'
      ],
      stack: 'WebRTC · JavaScript · Real-Time Communication'
    }
  };

  /* ============================
     1. THEME TOGGLE (LIGHT/DARK)
     ============================ */
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-toggle-btn');

  const sunIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const moonIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0d12' : '#fafafa');
    }
    themeButtons.forEach((btn) => {
      const iconEl = btn.querySelector('.theme-icon');
      const labelEl = btn.querySelector('.theme-label');
      if (iconEl) iconEl.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
      if (labelEl) labelEl.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  }

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (e) {}
  }

  applyTheme(root.getAttribute('data-theme') || 'light');
  themeButtons.forEach((btn) => btn.addEventListener('click', toggleTheme));

  /* ============================
     2. MOBILE NAVIGATION DRAWER
     ============================ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer || !drawerBackdrop) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    drawerBackdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }
  mobileLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

  /* ============================
     3. SCROLL-SPY & BACK TO TOP
     ============================ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const backToTop = document.getElementById('backToTop');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let activeId = '';

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${activeId}`);
    });

    if (backToTop) {
      backToTop.hidden = window.scrollY < 480;
    }
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================
     4. SCROLL REVEAL OBSERVER
     ============================ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ============================
     5. PROJECT CATEGORY FILTER
     ============================ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ============================
     6. FULLSCREEN PHOTO LIGHTBOX
     ============================ */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDescription = document.getElementById('lightboxDescription');
  const photoTriggers = document.querySelectorAll('[data-photo-index]');

  let currentPhotoIndex = 0;
  let lastFocusedEl = null;

  function renderLightbox(index) {
    currentPhotoIndex = (index + PHOTOS.length) % PHOTOS.length;
    const item = PHOTOS[currentPhotoIndex];
    if (!lightboxImage || !lightboxCounter || !lightboxTitle || !lightboxDescription) return;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCounter.textContent = `${String(currentPhotoIndex + 1).padStart(2, '0')} / ${String(
      PHOTOS.length
    ).padStart(2, '0')}`;
    lightboxTitle.textContent = item.title;
    lightboxDescription.textContent = item.description;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  photoTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.dataset.photoIndex || 0);
      openLightbox(idx);
    });
  });

  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => renderLightbox(currentPhotoIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => renderLightbox(currentPhotoIndex + 1));
  }

  /* ============================
     7. PROJECT DETAILS MODAL
     ============================ */
  const projectModal = document.getElementById('projectModal');
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalMeta = document.getElementById('projectModalMeta');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalSummary = document.getElementById('projectModalSummary');
  const projectModalPoints = document.getElementById('projectModalPoints');
  const projectModalStack = document.getElementById('projectModalStack');
  const projectModalCta = document.getElementById('projectModalCta');
  const projectDetailBtns = document.querySelectorAll('.project-detail-btn');

  let modalTriggerEl = null;

  function openProjectModal(key) {
    const project = PROJECTS[key];
    if (!project || !projectModal) return;
    modalTriggerEl = document.activeElement;
    projectModalMeta.textContent = project.meta;
    projectModalTitle.textContent = project.title;
    projectModalSummary.textContent = project.summary;
    projectModalStack.textContent = project.stack;
    projectModalPoints.innerHTML = '';
    project.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      projectModalPoints.appendChild(li);
    });
    if (projectModalCta) {
      if (project.liveUrl) {
        projectModalCta.href = project.liveUrl;
        projectModalCta.target = '_blank';
        projectModalCta.rel = 'noopener noreferrer';
        projectModalCta.textContent = project.liveLabel || 'Visit live project';
      } else {
        projectModalCta.href = '#contact';
        projectModalCta.removeAttribute('target');
        projectModalCta.removeAttribute('rel');
        projectModalCta.textContent = 'Get in touch';
      }
    }
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (projectModalClose) projectModalClose.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    if (modalTriggerEl && typeof modalTriggerEl.focus === 'function') {
      modalTriggerEl.focus();
    }
  }

  projectDetailBtns.forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
  });
  if (projectModalBackdrop) projectModalBackdrop.addEventListener('click', closeProjectModal);
  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
  if (projectModalCta) projectModalCta.addEventListener('click', closeProjectModal);

  /* Global Keyboard Shortcuts */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (projectModal && !projectModal.hidden) {
        closeProjectModal();
      } else if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
      }
    } else if (lightbox && !lightbox.hidden) {
      if (event.key === 'ArrowRight') renderLightbox(currentPhotoIndex + 1);
      if (event.key === 'ArrowLeft') renderLightbox(currentPhotoIndex - 1);
    }
  });

  /* ============================
     8. PRINT CV & COPY EMAIL
     ============================ */
  const printCvBtn = document.getElementById('printCvBtn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => window.print());
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailValue = document.getElementById('emailValue');
  if (copyEmailBtn && emailValue) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailValue.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied';
      } catch (e) {
        const range = document.createRange();
        range.selectNodeContents(emailValue);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyEmailBtn.textContent = 'Selected';
      }
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    });
  }

  /* ============================
     9. CONTACT FORM VALIDATION
     ============================ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('senderName');
      const emailInput = document.getElementById('senderEmail');
      const subjectInput = document.getElementById('senderSubject');
      const messageInput = document.getElementById('senderMessage');

      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const messageError = document.getElementById('messageError');

      let isValid = true;

      nameError.textContent = '';
      emailError.textContent = '';
      messageError.textContent = '';
      [nameInput, emailInput, messageInput].forEach((el) => el.setAttribute('aria-invalid', 'false'));

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim() || 'Portfolio Inquiry';
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        nameError.textContent = 'Please enter your name.';
        nameInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        emailError.textContent = 'Please enter a valid email address.';
        emailInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      }

      if (messageVal.length < 10) {
        messageError.textContent = 'Please include a short message (at least 10 characters).';
        messageInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      }

      if (!isValid) {
        formFeedback.hidden = true;
        return;
      }

      const mailtoBody = `Hi Gem,\n\n${messageVal}\n\n— ${nameVal} (${emailVal})`;
      const mailtoHref = `mailto:gemakinbo68@gmail.com?subject=${encodeURIComponent(
        subjectVal
      )}&body=${encodeURIComponent(mailtoBody)}`;

      formFeedback.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = 'Thanks, ' + nameVal + '! ';
      const text = document.createTextNode('Your message is validated and ready. ');
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.textContent = 'Open in your email app to send';
      formFeedback.appendChild(strong);
      formFeedback.appendChild(text);
      formFeedback.appendChild(link);
      formFeedback.appendChild(document.createTextNode('.'));
      formFeedback.hidden = false;

      contactForm.reset();
    });
  }

  /* ============================
     10. CURRENT YEAR
     ============================ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
