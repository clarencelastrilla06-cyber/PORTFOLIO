(() => {
  /**
   * Optional silent email backend configuration:
   * - For Formspree: set endpoint to 'https://formspree.io/f/YOUR_FORM_ID'
   * - For Web3Forms: set endpoint to 'https://api.web3forms.com/submit' and accessKey to 'YOUR_KEY'
   * When left empty, the form validates inputs, opens a pre-filled mailto: draft,
   * and provides one-click copy so visitors can send a real email right away.
   */
  const CONTACT_CONFIG = {
    recipientEmail: 'clarencelastrilla@gmail.com',
    endpoint: '',
    accessKey: ''
  };

  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const scrollProgress = document.getElementById('scrollProgress');
  const floatingTop = document.getElementById('floatingTop');
  const printResumeBtn = document.getElementById('printResumeBtn');

  const typingTextEl = document.getElementById('typingText');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalStatus = document.getElementById('modalStatus');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalStack = document.getElementById('modalStack');
  const modalActionBtn = document.getElementById('modalActionBtn');

  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formFeedback = document.getElementById('formFeedback');
  const mailtoFallback = document.getElementById('mailtoFallback');
  const mailtoDirectLink = document.getElementById('mailtoDirectLink');
  const copyMessageBtn = document.getElementById('copyMessageBtn');
  const copyEmailHero = document.getElementById('copyEmailHero');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  const profilePhoto = document.getElementById('profilePhoto');
  const avatarFallback = document.getElementById('avatarFallback');
  const photoUploadBtn = document.getElementById('photoUploadBtn');
  const photoUploadInput = document.getElementById('photoUploadInput');
  const PROFILE_PHOTO_KEY = 'portfolio-profile-photo';

  let toastTimer = null;
  let lastDraftText = '';

  // Footer year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Toast helper
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Copy text helper
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch (_) {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch (__) {
        showToast('Copy failed — please copy manually.');
      }
      temp.remove();
    }
  }

  copyEmailHero?.addEventListener('click', () => {
    copyText(CONTACT_CONFIG.recipientEmail, 'Email copied: ' + CONTACT_CONFIG.recipientEmail);
  });

  copyEmailBtn?.addEventListener('click', () => {
    copyText(CONTACT_CONFIG.recipientEmail, 'Email copied to clipboard!');
  });

  // Print / Save Resume PDF
  printResumeBtn?.addEventListener('click', () => {
    window.print();
  });

  // Profile photo handling (uses localStorage upload, images/profile.jpg, or SVG fallback)
  function showProfilePhoto(src) {
    if (!profilePhoto || !avatarFallback) return;
    profilePhoto.src = src;
    profilePhoto.hidden = false;
    avatarFallback.hidden = true;
  }

  function showAvatarFallback() {
    if (!profilePhoto || !avatarFallback) return;
    profilePhoto.hidden = true;
    avatarFallback.hidden = false;
  }

  if (profilePhoto && avatarFallback) {
    profilePhoto.addEventListener('load', () => {
      profilePhoto.hidden = false;
      avatarFallback.hidden = true;
    });

    profilePhoto.addEventListener('error', () => {
      showAvatarFallback();
    });

    let savedPhoto = null;
    try {
      savedPhoto = localStorage.getItem(PROFILE_PHOTO_KEY);
    } catch (_) {
      savedPhoto = null;
    }

    if (savedPhoto) {
      showProfilePhoto(savedPhoto);
    } else if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
      showAvatarFallback();
    }
  }

  photoUploadBtn?.addEventListener('click', () => {
    photoUploadInput?.click();
  });

  photoUploadInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSize = 512;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
        showProfilePhoto(dataUrl);
        try {
          localStorage.setItem(PROFILE_PHOTO_KEY, dataUrl);
        } catch (_) {
          // Ignore storage quota errors
        }
        showToast('Profile photo updated!');
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

  // Theme handling (defaults to dark black-purple theme)
  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    try {
      localStorage.setItem('portfolio-theme-v2', theme);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('portfolio-theme-v2');
  } catch (_) {
    savedTheme = null;
  }
  applyTheme(savedTheme || 'dark');

  themeToggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Mobile navigation toggle
  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Typing role animation
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roles = [
    'BSIT-2E Student & Aspiring Web Builder',
    'Basketball Player & Team Collaborator',
    'Movie Enthusiast & Visual Storyteller',
    'HTML, CSS & JavaScript Learner'
  ];

  if (typingTextEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = roles[roleIdx];
      if (isDeleting) {
        charIdx -= 1;
        typingTextEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx <= 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 32);
      } else {
        charIdx += 1;
        typingTextEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx >= currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 55);
      }
    };
    setTimeout(tick, 2200);
  }

  // Scroll progress, active nav link, and floating back-to-top
  const sections = document.querySelectorAll('main section[id]');
  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgress.style.width = `${progress}%`;
    }

    if (floatingTop) {
      floatingTop.classList.toggle('visible', scrollY > 420);
    }

    const scrollPos = scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (matchingLink && scrollPos >= top && scrollPos < top + height) {
        navLinkItems.forEach((item) => item.classList.remove('active'));
        matchingLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  floatingTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  // Project filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // Scroll reveal + staggered delay + animated skill bars
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill[data-progress]');

  function revealElement(el) {
    const delay = el.getAttribute('data-delay');
    if (delay) {
      el.style.transitionDelay = `${delay}ms`;
    }
    el.classList.add('visible');
    el.querySelectorAll('.progress-fill[data-progress]').forEach((bar) => {
      bar.style.width = `${bar.dataset.progress}%`;
    });
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
    progressBars.forEach((bar) => {
      bar.style.width = `${bar.dataset.progress}%`;
    });
  }

  // Project Detail Modal
  let lastFocusedTrigger = null;

  function openProjectModal(triggerBtn) {
    if (!projectModal) return;
    lastFocusedTrigger = triggerBtn;

    const { title, category, status, summary, features, stack, ctaHref, ctaLabel } = triggerBtn.dataset;
    if (modalTitle) modalTitle.textContent = title || '';
    if (modalCategory) modalCategory.textContent = category || '';
    if (modalStatus) modalStatus.textContent = status || '';
    if (modalSummary) modalSummary.textContent = summary || '';

    if (modalFeatures) {
      modalFeatures.innerHTML = '';
      (features || '').split('|').filter(Boolean).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalFeatures.appendChild(li);
      });
    }

    if (modalStack) {
      modalStack.innerHTML = '';
      (stack || '').split(',').map((s) => s.trim()).filter(Boolean).forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = tech;
        modalStack.appendChild(span);
      });
    }

    if (modalActionBtn) {
      modalActionBtn.setAttribute('href', ctaHref || '#contact');
      modalActionBtn.textContent = ctaLabel || 'Get in Touch';
    }

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    lastFocusedTrigger?.focus();
  }

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn));
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalDismissBtn?.addEventListener('click', closeProjectModal);
  modalActionBtn?.addEventListener('click', () => {
    const targetSubject = modalTitle?.textContent ? `Inquiry about: ${modalTitle.textContent}` : '';
    const subjectInput = document.getElementById('senderSubject');
    if (subjectInput && targetSubject && modalActionBtn.getAttribute('href') === '#contact') {
      subjectInput.value = targetSubject;
    }
    closeProjectModal();
  });

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && !projectModal.hidden) {
      closeProjectModal();
    }
  });

  // Contact form: real endpoint if configured, otherwise real mailto + clipboard fallback
  function buildMailtoUrl({ name, email, subject, message }) {
    const cleanSubject = subject || `Portfolio Message from ${name}`;
    const body = `Hi Clarence,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    lastDraftText = `To: ${CONTACT_CONFIG.recipientEmail}\nSubject: ${cleanSubject}\n\n${body}`;
    return `mailto:${encodeURIComponent(CONTACT_CONFIG.recipientEmail)}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
  }

  copyMessageBtn?.addEventListener('click', () => {
    if (lastDraftText) {
      copyText(lastDraftText, 'Message copied! Paste it in your email app.');
    }
  });

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim();
    const email = document.getElementById('senderEmail')?.value.trim();
    const subject = document.getElementById('senderSubject')?.value.trim();
    const message = document.getElementById('senderMessage')?.value.trim();

    if (mailtoFallback) mailtoFallback.hidden = true;

    if (!name || !email || !message) {
      formFeedback.textContent = 'Please fill out your name, email, and message.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formFeedback.textContent = 'Please enter a valid email address.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    // Mode 1: Remote endpoint configured (Formspree / Web3Forms)
    if (CONTACT_CONFIG.endpoint) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      try {
        const payload = {
          name,
          email,
          subject: subject || `Portfolio Message from ${name}`,
          message
        };
        if (CONTACT_CONFIG.accessKey) {
          payload.access_key = CONTACT_CONFIG.accessKey;
        }
        const res = await fetch(CONTACT_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Request failed');
        formFeedback.textContent = `Thanks, ${name}! Your message has been sent to Clarence.`;
        formFeedback.className = 'form-feedback success';
        contactForm.reset();
        showToast('Message sent successfully!');
      } catch (_) {
        const mailtoUrl = buildMailtoUrl({ name, email, subject, message });
        if (mailtoDirectLink) mailtoDirectLink.href = mailtoUrl;
        if (mailtoFallback) mailtoFallback.hidden = false;
        formFeedback.textContent = 'Online submission failed — use "Open Email App" or "Copy Message" below.';
        formFeedback.className = 'form-feedback error';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
      return;
    }

    // Mode 2: Out-of-the-box Mailto + Copy Message fallback (no backend required)
    const mailtoUrl = buildMailtoUrl({ name, email, subject, message });
    if (mailtoDirectLink) {
      mailtoDirectLink.href = mailtoUrl;
    }
    if (mailtoFallback) {
      mailtoFallback.hidden = false;
    }
    formFeedback.textContent = `Ready to send, ${name}! Opening your email app to message clarencelastrilla@gmail.com.`;
    formFeedback.className = 'form-feedback success';
    showToast('Email draft ready!');
    window.location.href = mailtoUrl;
  });
})();
