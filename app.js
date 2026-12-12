/* ============================================================
   SS Control Security Services - Core Application Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // WhatsApp Dispatch Configuration (Primary Line: +91 97184-86714)
  const WHATSAPP_NUMBER = '919718486714';

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // 1. Initialize Lucide Icons
  if (typeof window.lucide !== 'undefined') {
    window.lucide.createIcons();
  }

  // Footer dynamic year
  const footerYearEl = document.getElementById('footer-year');
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky Header Scroll State & Mobile Navigation Drawer
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('overflow-hidden', isOpen);
    const whatsappFab = document.getElementById('whatsapp-fab');
    if (whatsappFab) {
      whatsappFab.classList.toggle('opacity-0', isOpen);
      whatsappFab.classList.toggle('pointer-events-none', isOpen);
    }
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const currentlyOpen = mobileDrawer && mobileDrawer.classList.contains('open');
      setDrawerOpen(!currentlyOpen);
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      setDrawerOpen(false);
    }
  });

  // 3. Animated Hero Stat Counters
  const counters = document.querySelectorAll('.stat-counter');
  counters.forEach((counter) => {
    const target = parseFloat(counter.dataset.target || '0');
    const decimals = parseInt(counter.dataset.decimals || '0', 10);
    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      counter.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = decimals > 0 ? target.toFixed(decimals) : String(target);
      }
    }

    requestAnimationFrame(step);
  });

  // 4. IntersectionObserver Scroll-Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 5. Interactive 3D Tilt Cards (Pointer Devices Only)
  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canHoverFine && !prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 6;
        const rotateX = ((centerY - y) / centerY) * 6;

        card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 6. Sectors Served (Brochure Services Area)
  const SECTORS = {
    residential: {
      badge: 'SECTOR DOSSIER // RESIDENTIAL SOCIETIES',
      title: 'Condominium & Residential Societies',
      description:
        'Disciplined gate security, visitor & delivery verification, night patrolling, basement parking checks, and dedicated housekeeping coordination for gated residential communities.',
      risk: 'Visitor Control & Night Rounds',
      sla: '24/7 Duty Briefing & Checks',
      stack: 'Security Guards + Visitor Management + Housekeeping Team',
      icon: 'home',
      protocols: [
        'Verified resident, guest & delivery gate entry logs',
        'Regular night rounds across towers & basements',
        'Emergency & fire safety readiness at all gates',
        'Coordinated security & housekeeping manpower',
      ],
    },
    retail: {
      badge: 'SECTOR DOSSIER // RETAIL & SUPERMARKETS',
      title: 'Shopping Malls, Supermarkets & Retail Complexes',
      description:
        'Alert floor guards, entrance screening, parking flow management, and trained housekeeping teams keeping retail complexes, grocery stores, and showrooms safe and welcoming.',
      risk: 'Crowd Flow & Floor Vigilance',
      sla: 'Active Shift Supervision',
      stack: 'Security Guards + Bouncers (Peak Days) + Housekeeping Staff',
      icon: 'shopping-bag',
      protocols: [
        'Entry screening & customer assistance at main doors',
        'Loading bay, stockroom & cash-counter vigilance',
        'Weekend & festive crowd control marshalling',
        'Cleanliness & facility upkeep via housekeeping staff',
      ],
    },
    manufacturing: {
      badge: 'SECTOR DOSSIER // INDUSTRIAL & WAREHOUSES',
      title: 'Industrial Sites & Warehouses',
      description:
        'Strict gatehouse control, material & vehicle movement registers, perimeter vigilance, and armed gunman options to safeguard plant equipment, raw material, and dispatch bays.',
      risk: 'Material Control & Perimeter Safety',
      sla: 'Strict Supervision & SOPs',
      stack: 'Security Guards + Licensed Gunmen + Site Risk Audits',
      icon: 'warehouse',
      protocols: [
        'Detailed vehicle & material inward/outward registers',
        'Contractor ID verification & safety PPE checks',
        '24/7 perimeter patrolling & fire safety compliance',
        'On-site training tailored to plant-specific SOPs',
      ],
    },
    healthcare: {
      badge: 'SECTOR DOSSIER // HOSPITALS & CAMPUSES',
      title: 'Hospitals, Schools & Universities',
      description:
        'Calm, disciplined security guards and trained housekeeping teams supporting sensitive healthcare facilities, emergency wards, and educational campuses with strict visitor protocols.',
      risk: 'Access Discipline & Safe Campuses',
      sla: 'Continuous On-Site Training',
      stack: 'Security Guards + Visitor Pass Control + Housekeeping Staff',
      icon: 'heart-pulse',
      protocols: [
        'Polite crowd & attendant management at ER/OPD desks',
        'Restricted entry enforcement for labs, wards & hostels',
        'Student & staff ID checks at school/university gates',
        'Hospital-grade hygiene & housekeeping manpower',
      ],
    },
    corporate: {
      badge: 'SECTOR DOSSIER // BANKS, HOTELS & EVENTS',
      title: 'Banks, Hotels, Restaurants, Airports & Events',
      description:
        'Tailored protection across financial institutions, hotels & resorts, restaurants & bars, transportation hubs, and special events—deploying uniformed guards, bouncers, PSOs, and armed gunmen.',
      risk: 'Asset, VIP & Venue Protection',
      sla: 'Customized Deployment Plan',
      stack: 'PSO + Bouncers + Licensed Gunmen + Event Security',
      icon: 'building-2',
      protocols: [
        'Armed gunman & strongroom deterrence for banks',
        'Trained bouncers for restaurants, bars & nightlife',
        'VIP close-protection PSOs & hotel concierge security',
        'Turnkey special events & crowd management teams',
      ],
    },
  };

  let activeSectorKey = 'residential';
  const sectorTitleEl = document.getElementById('sector-title');
  const sectorBadgeEl = document.getElementById('sector-badge');
  const sectorDescEl = document.getElementById('sector-description');
  const sectorRiskEl = document.getElementById('sector-risk');
  const sectorSlaEl = document.getElementById('sector-sla');
  const sectorStackEl = document.getElementById('sector-stack');
  const sectorProtocolsEl = document.getElementById('sector-protocols');
  const sectorIconEl = document.getElementById('sector-icon');
  const sectorPanelEl = document.getElementById('sector-panel');

  function renderSector(key) {
    const data = SECTORS[key];
    if (!data) return;
    activeSectorKey = key;

    document.querySelectorAll('.sector-tab').forEach((tab) => {
      const isActive = tab.dataset.sector === key;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.sector-mini-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.sectorCard === key);
    });

    if (sectorPanelEl) {
      sectorPanelEl.style.opacity = '0.65';
      setTimeout(() => {
        sectorPanelEl.style.opacity = '1';
      }, 120);
    }

    if (sectorBadgeEl) sectorBadgeEl.textContent = data.badge;
    if (sectorTitleEl) sectorTitleEl.textContent = data.title;
    if (sectorDescEl) sectorDescEl.textContent = data.description;
    if (sectorRiskEl) sectorRiskEl.textContent = data.risk;
    if (sectorSlaEl) sectorSlaEl.textContent = data.sla;
    if (sectorStackEl) sectorStackEl.textContent = data.stack;

    if (sectorProtocolsEl) {
      sectorProtocolsEl.innerHTML = data.protocols
        .map(
          (item) => `
          <div class="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-slate-200">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-[#F5B700] mt-0.5 shrink-0"></i>
            <span>${item}</span>
          </div>`
        )
        .join('');
    }

    if (sectorIconEl) {
      sectorIconEl.setAttribute('data-lucide', data.icon);
    }

    if (typeof window.lucide !== 'undefined') {
      window.lucide.createIcons();
    }
  }

  document.querySelectorAll('.sector-tab').forEach((tab) => {
    tab.addEventListener('click', () => renderSector(tab.dataset.sector));
  });

  document.querySelectorAll('.sector-mini-card').forEach((card) => {
    card.addEventListener('click', () => renderSector(card.dataset.sectorCard));
  });

  renderSector('residential');

  // 7. Service & Sector Label Maps + Sector Quote Link
  const SERVICE_LABELS = {
    guards: 'Security Guards (Trained Uniformed Manpower)',
    bouncer: 'Bouncer Services (Clubs, Hotels & Venues)',
    pso: 'PSO (Personal Security Officer / VIP Escort)',
    gunman: 'Armed Gunman (Licensed Protection)',
    event: 'Event Services & Crowd Management',
    housekeeping: 'Housekeeping Staff (Facility Upkeep)',
  };

  const SITE_LABELS = {
    residential: 'Condominium & Residential Society',
    retail: 'Shopping Mall, Supermarket & Retail Complex',
    manufacturing: 'Industrial Site & Warehouse',
    healthcare: 'Hospital, School or University Campus',
    corporate: 'Bank, Hotel, Restaurant or Corporate Event',
  };

  // Sector Spotlight "Request Quote for This Sector" button -> pre-selects site in contact form
  const sectorQuoteBtn = document.getElementById('sector-quote-btn');
  const leadServiceEl = document.getElementById('lead-service');
  const leadSiteEl = document.getElementById('lead-site');
  const leadNameEl = document.getElementById('lead-name');

  function scrollToContactForm() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (leadNameEl) leadNameEl.focus({ preventScroll: true });
      }, 550);
    }
  }

  if (sectorQuoteBtn) {
    sectorQuoteBtn.addEventListener('click', () => {
      if (leadSiteEl) leadSiteEl.value = activeSectorKey;
      scrollToContactForm();
    });
  }

  // Service Card "Request ..." buttons -> pre-select service in contact form
  document.querySelectorAll('.service-request-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svcKey = btn.dataset.selectService;
      if (leadServiceEl && svcKey) leadServiceEl.value = svcKey;
      scrollToContactForm();
    });
  });

  // 9. Hotline Copy Button
  const copyHotlineBtn = document.getElementById('copy-hotline-btn');
  const copyHotlineText = document.getElementById('copy-hotline-text');
  if (copyHotlineBtn) {
    copyHotlineBtn.addEventListener('click', async () => {
      const phone = '+91 97184-86714';
      try {
        await navigator.clipboard.writeText(phone);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = phone;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      if (copyHotlineText) {
        copyHotlineText.textContent = 'Copied!';
        setTimeout(() => {
          copyHotlineText.textContent = 'Copy Number';
        }, 2000);
      }
    });
  }

  // 10. Inquiry Form Validation & Submission State
  const inquiryForm = document.getElementById('inquiry-form');
  const successPanel = document.getElementById('form-success-panel');
  const successNameEl = document.getElementById('success-name');
  const successTicketEl = document.getElementById('success-ticket');
  const whatsappTicketLink = document.getElementById('whatsapp-ticket-link');
  const whatsappFormBtn = document.getElementById('whatsapp-form-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const consentEl = document.getElementById('lead-consent');
  const consentErrorEl = document.getElementById('consent-error');

  function buildFormWhatsAppMessage(ticketCode) {
    const name = (document.getElementById('lead-name')?.value || '').trim();
    const company = (document.getElementById('lead-company')?.value || '').trim();
    const email = (document.getElementById('lead-email')?.value || '').trim();
    const phone = (document.getElementById('lead-phone')?.value || '').trim();
    const serviceKey = document.getElementById('lead-service')?.value || 'guards';
    const siteKey = document.getElementById('lead-site')?.value || 'residential';
    const notes = (document.getElementById('lead-notes')?.value || '').trim();

    const serviceLabel = SERVICE_LABELS[serviceKey] || SERVICE_LABELS.guards;
    const siteLabel = SITE_LABELS[siteKey] || SITE_LABELS.residential;

    return [
      `SS Control Security Audit Inquiry (${ticketCode})`,
      '',
      `• Name: ${name}`,
      `• Organization: ${company}`,
      `• Email: ${email}`,
      `• Direct Phone: ${phone}`,
      `• Security Service: ${serviceLabel}`,
      `• Facility / Sector: ${siteLabel}`,
      `• Deployment Brief: ${notes}`,
    ].join('\n');
  }

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    const errorEl = inputEl.parentElement ? inputEl.parentElement.querySelector('.field-error') : null;
    if (message) {
      inputEl.classList.add('input-error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
      }
    } else {
      inputEl.classList.remove('input-error');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }
  }

  function validateInquiryForm() {
    let valid = true;
    const nameEl = document.getElementById('lead-name');
    const companyEl = document.getElementById('lead-company');
    const emailEl = document.getElementById('lead-email');
    const phoneEl = document.getElementById('lead-phone');
    const notesEl = document.getElementById('lead-notes');

    if (nameEl) {
      const ok = nameEl.value.trim().length >= 2;
      setFieldError(nameEl, ok ? '' : 'Please enter your full name.');
      if (!ok) valid = false;
    }

    if (companyEl) {
      const ok = companyEl.value.trim().length >= 2;
      setFieldError(companyEl, ok ? '' : 'Please enter your company or site name.');
      if (!ok) valid = false;
    }

    if (emailEl) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const ok = emailRegex.test(emailEl.value.trim());
      setFieldError(emailEl, ok ? '' : 'Enter a valid work email address.');
      if (!ok) valid = false;
    }

    if (phoneEl) {
      const digits = phoneEl.value.replace(/\D/g, '');
      const ok = digits.length >= 7 && digits.length <= 16;
      setFieldError(phoneEl, ok ? '' : 'Enter a valid contact phone number (7–16 digits).');
      if (!ok) valid = false;
    }

    if (notesEl) {
      const ok = notesEl.value.trim().length >= 12;
      setFieldError(notesEl, ok ? '' : 'Please include brief site details or deployment requirements (12+ chars).');
      if (!ok) valid = false;
    }

    if (consentEl && consentErrorEl) {
      if (!consentEl.checked) {
        consentErrorEl.textContent = 'Please authorize confidential contact to proceed.';
        consentErrorEl.classList.remove('hidden');
        valid = false;
      } else {
        consentErrorEl.classList.add('hidden');
      }
    }

    return valid;
  }

  if (inquiryForm) {
    // Clear individual field errors as user types
    inquiryForm.querySelectorAll('.form-input').forEach((input) => {
      input.addEventListener('input', () => setFieldError(input, ''));
    });

    if (consentEl && consentErrorEl) {
      consentEl.addEventListener('change', () => {
        if (consentEl.checked) consentErrorEl.classList.add('hidden');
      });
    }

    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateInquiryForm()) return;

      const submitBtn = document.getElementById('submit-inquiry-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-75');
      }

      const nameVal = (document.getElementById('lead-name')?.value || 'Client').trim();
      const ticketCode = `SSC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const waUrl = buildWhatsAppUrl(buildFormWhatsAppMessage(ticketCode));

      setTimeout(() => {
        inquiryForm.classList.add('hidden');
        if (successNameEl) successNameEl.textContent = nameVal;
        if (successTicketEl) successTicketEl.textContent = ticketCode;
        if (whatsappTicketLink) whatsappTicketLink.href = waUrl;
        if (successPanel) successPanel.classList.remove('hidden');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('opacity-75');
        }
      }, 350);
    });
  }

  if (whatsappFormBtn && inquiryForm) {
    whatsappFormBtn.addEventListener('click', () => {
      if (!validateInquiryForm()) return;

      const nameVal = (document.getElementById('lead-name')?.value || 'Client').trim();
      const ticketCode = `SSC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const waUrl = buildWhatsAppUrl(buildFormWhatsAppMessage(ticketCode));

      window.open(waUrl, '_blank', 'noopener,noreferrer');

      inquiryForm.classList.add('hidden');
      if (successNameEl) successNameEl.textContent = nameVal;
      if (successTicketEl) successTicketEl.textContent = ticketCode;
      if (whatsappTicketLink) whatsappTicketLink.href = waUrl;
      if (successPanel) successPanel.classList.remove('hidden');
    });
  }

  if (resetFormBtn && inquiryForm && successPanel) {
    resetFormBtn.addEventListener('click', () => {
      inquiryForm.reset();
      inquiryForm.classList.remove('hidden');
      successPanel.classList.add('hidden');
    });
  }

  // 11. Founder Photo Upload & Reset (LocalStorage + Instant Preview)
  const FOUNDER_IDS = ['santosh', 'sonu'];

  function resizeImageToDataUrl(file, maxEdge, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          callback(canvas.toDataURL('image/jpeg', 0.86));
        } else {
          callback(ev.target.result);
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  FOUNDER_IDS.forEach((id) => {
    const imgEl = document.getElementById(`founder-img-${id}`);
    const inputEl = document.getElementById(`founder-upload-${id}`);
    const uploadBtn = document.querySelector(`[data-founder-upload="${id}"]`);
    const dropzone = document.querySelector(`[data-founder-dropzone="${id}"]`);
    const resetBtn = document.getElementById(`founder-reset-${id}`);
    const storageKey = `ssc_founder_photo_${id}`;

    if (!imgEl || !inputEl) return;

    function applyFounderFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      resizeImageToDataUrl(file, 640, (dataUrl) => {
        imgEl.src = dataUrl;
        if (resetBtn) resetBtn.classList.remove('hidden');
        try {
          localStorage.setItem(storageKey, dataUrl);
        } catch {
          // Ignore quota errors
        }
      });
    }

    // Restore saved photo if previously updated
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        imgEl.src = saved;
        if (resetBtn) resetBtn.classList.remove('hidden');
      }
    } catch {
      // Ignore storage access restrictions
    }

    if (uploadBtn) {
      uploadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        inputEl.click();
      });
    }

    if (dropzone) {
      dropzone.addEventListener('click', () => inputEl.click());
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('ring-2', 'ring-[#F5B700]');
      });
      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('ring-2', 'ring-[#F5B700]');
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('ring-2', 'ring-[#F5B700]');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        applyFounderFile(file);
      });
    }

    inputEl.addEventListener('change', () => {
      const file = inputEl.files && inputEl.files[0];
      applyFounderFile(file);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const fallbackSrc = imgEl.getAttribute('data-default-src') || '';
        if (fallbackSrc) imgEl.src = fallbackSrc;
        resetBtn.classList.add('hidden');
        inputEl.value = '';
        try {
          localStorage.removeItem(storageKey);
        } catch {
          // Ignore
        }
      });
    }
  });

  // 12. Work Gallery Lightbox Preview
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.dataset.gallerySrc;
      const caption = item.dataset.galleryCaption || '';
      if (!lightbox || !lightboxImg || !src) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    });
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });
});
