/**
 * Shiv Kripa Girls Hostel - Main JavaScript
 * Lightweight, Vanilla ES6, Zero External Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  // --- 1. Sticky Header Elevation on Scroll ---
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // --- 2. Mobile Navigation Toggle ---
  if (mobileToggle && navLinks) {
    const toggleMenu = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !navLinks.classList.contains('active');
      mobileToggle.classList.toggle('active', isOpen);
      navLinks.classList.toggle('active', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      
      // Prevent body scroll when menu is active on mobile
      if (window.innerWidth <= 860) {
        document.body.style.overflow = isOpen ? 'hidden' : '';
      }
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking any nav link
    navItems.forEach(link => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
          toggleMenu(false);
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
        toggleMenu(false);
      }
    });

    // Handle screen resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && navLinks.classList.contains('active')) {
        toggleMenu(false);
      }
    }, { passive: true });
  }

  // --- 3. Photo Gallery Lightbox Preview ---
  if (lightboxModal && lightboxImg && lightboxTitle && lightboxCloseBtn) {
    const openLightbox = (imgSrc, title) => {
      lightboxImg.src = imgSrc;
      lightboxImg.alt = title;
      lightboxTitle.textContent = title;
      lightboxModal.classList.add('active');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxCloseBtn.focus();
    };

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    };

    // Attach click and keyboard listeners to gallery items
    galleryItems.forEach(item => {
      const triggerAction = () => {
        const img = item.querySelector('img, svg');
        const caption = item.querySelector('.gallery-caption');
        const title = caption ? caption.textContent.trim() : 'Shiv Kripa Girls Hostel';
        
        let src = '';
        if (img) {
          src = img.tagName.toLowerCase() === 'img' ? img.getAttribute('src') : img.getAttribute('data-preview-src') || 'assets/images/hostel-balcony.webp';
        }
        openLightbox(src, title);
      };

      item.addEventListener('click', triggerAction);

      // Keyboard accessibility (Enter or Space)
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerAction();
        }
      });
    });

    // Close button click
    lightboxCloseBtn.addEventListener('click', closeLightbox);

    // Close on backdrop click
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // --- 4. Dynamic Current Year in Footer ---
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
