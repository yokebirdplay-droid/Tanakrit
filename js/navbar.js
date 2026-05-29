/**
 * js/navbar.js — ควบคุมการทำงานของ Navbar
 * ============================================================
 * ฟังก์ชันทั้งหมด:
 * 1. Scroll effect — เพิ่ม .navbar--scrolled เมื่อ scroll ลงมา
 * 2. Hamburger toggle — เปิด/ปิดเมนู mobile
 * 3. Dropdown mobile — คลิกเปิด/ปิด submenu บน mobile
 * 4. Close on outside click — ปิดเมนูเมื่อคลิกข้างนอก
 * 5. Active link highlight — ไฮไลท์ link ที่ active
 * ============================================================
 */


/* ================================================================
   1. SCROLL EFFECT
   เพิ่ม class .navbar--scrolled เมื่อ scroll ลงมามากกว่า 50px
   CSS สำหรับ .navbar--scrolled อยู่ใน css/navbar.css
================================================================ */
(function initScrollEffect() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // ตรวจสอบทุกครั้งที่ scroll
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  }, { passive: true });   // passive: true เพื่อประสิทธิภาพ
})();


/* ================================================================
   2. HAMBURGER TOGGLE (Mobile Menu)
   คลิกปุ่ม hamburger เพื่อเปิด/ปิดเมนู mobile
================================================================ */
(function initHamburger() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);

    // ป้องกัน scroll ขณะเมนูเปิด
    document.body.style.overflow = isOpen ? 'hidden' : '';

    // Accessibility
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
})();


/* ================================================================
   3. DROPDOWN MOBILE
   บน mobile ใช้ click แทน hover สำหรับ dropdown submenu
================================================================ */
(function initMobileDropdowns() {
  // ตรวจว่าเป็น mobile หรือไม่
  function isMobile() {
    return window.innerWidth <= 900;
  }

  const dropdowns = document.querySelectorAll('.navbar__dropdown');

  dropdowns.forEach(function (dropdown) {
    const link = dropdown.querySelector('.navbar__link--dropdown');
    if (!link) return;

    link.addEventListener('click', function (e) {
      // ทำงานเฉพาะ mobile
      if (!isMobile()) return;

      e.preventDefault();   // ป้องกัน navigate ไปหน้าอื่น

      const isOpen = dropdown.classList.toggle('is-open');

      // ปิด dropdown อื่นๆ ที่เปิดอยู่
      dropdowns.forEach(function (other) {
        if (other !== dropdown) {
          other.classList.remove('is-open');
        }
      });
    });
  });
})();


/* ================================================================
   4. CLOSE ON OUTSIDE CLICK
   ปิดเมนู mobile เมื่อคลิกนอก navbar
================================================================ */
(function initCloseOnOutside() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  document.addEventListener('click', function (e) {
    // ถ้าคลิกนอก menu และนอก toggle
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-open');
      document.body.style.overflow = '';
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ปิดเมื่อคลิก link ใน mobile menu
  const links = menu.querySelectorAll('a:not(.navbar__link--dropdown)');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900) {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-open');
        document.body.style.overflow = '';
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();


/* ================================================================
   5. ACTIVE LINK HIGHLIGHT
   ไฮไลท์ link ใน navbar ตาม section ที่ scroll อยู่
   ใช้ IntersectionObserver เพื่อประสิทธิภาพ
================================================================ */
(function initActiveLinks() {
  // รวบรวม section ทั้งหมดที่มี id
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          // ลบ active จากทุก link
          navLinks.forEach(function (link) {
            link.classList.remove('is-active');
          });

          // เพิ่ม active ให้ link ที่ตรงกับ section
          const activeLink = document.querySelector(`.navbar__link[href="#${id}"]`);
          if (activeLink) {
            activeLink.classList.add('is-active');
          }
        }
      });
    },
    {
      rootMargin: '-80px 0px -50% 0px',   // offset สำหรับ sticky navbar
      threshold: 0
    }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
