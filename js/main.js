/**
 * js/main.js — JavaScript หลักของเว็บ GoodMove
 * ============================================================
 * ฟังก์ชันทั้งหมด:
 * 1. FAQ Accordion — เปิด/ปิด Q&A
 * 2. Scroll Reveal — fade-in เมื่อ scroll ถึง element
 * 3. Back To Top — ปุ่มกลับขึ้นด้านบน
 * 4. Contact Form — validate และ submit form
 * 5. Counter Animation — นับตัวเลขใน hero stats
 * ============================================================
 */


/* ================================================================
   1. FAQ ACCORDION
   คลิก .faq__question เพื่อเปิด/ปิด .faq__answer
   ใช้ max-height transition แทน display:none เพื่อ animation
================================================================ */
(function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq__item');
  if (!faqItems.length) return;

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    if (!question) return;

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');

      // ปิดทุก item ก่อน (เปิดทีละอัน)
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        const otherQ = other.querySelector('.faq__question');
        if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
      });

      // ถ้า item นี้ยังไม่ได้เปิด ให้เปิด
      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });

    // Accessibility: เปิดด้วย keyboard
    question.setAttribute('aria-expanded', 'false');
  });
})();


/* ================================================================
   2. SCROLL REVEAL
   ใช้ IntersectionObserver เพื่อ fade-in element เมื่อ scroll ถึง
   
   วิธีใช้: เพิ่ม class ให้ element ที่ต้องการ:
   - .service-card   (จัดการแยกด้วย data-delay)
   - .why-card
   - .news-card
   - .portfolio__item
   - .process__step
================================================================ */
(function initScrollReveal() {
  // ถ้า browser ไม่รองรับ IntersectionObserver ให้แสดงทุกอย่างปกติ
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.service-card, .why-card, .news-card, .portfolio__item, .process__step').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        // delay จาก data-delay attribute (หน่วย ms)
        const delay = parseInt(el.dataset.delay || '0', 10);

        setTimeout(function () {
          el.classList.add('is-visible');
        }, delay);

        // หยุด observe หลังจาก reveal แล้ว
        observer.unobserve(el);
      });
    },
    {
      threshold: 0.1,           // เริ่ม reveal เมื่อ element เข้ามา 10%
      rootMargin: '0px 0px -40px 0px'   // เริ่มก่อนถึงขอบล่าง 40px
    }
  );

  // Observe elements ทั้งหมดที่ต้องการ reveal
  const revealTargets = document.querySelectorAll(
    '.service-card, .why-card, .news-card, .portfolio__item, .process__step'
  );

  revealTargets.forEach(function (el) {
    observer.observe(el);
  });
})();


/* ================================================================
   3. BACK TO TOP BUTTON
   แสดงปุ่มเมื่อ scroll ลงมา 300px — คลิกกลับขึ้นบน
================================================================ */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  // แสดง/ซ่อนปุ่มตาม scroll position
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  }, { passive: true });

  // คลิกเพื่อ scroll กลับขึ้นบน
  btn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();


/* ================================================================
   4. CONTACT FORM
   Validate form ก่อน submit
   แก้ไข action ของ <form> ใน HTML เพื่อส่งไปยัง server จริง
================================================================ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();   // ป้องกัน submit ปกติ

    // เก็บค่าจาก form
    const name    = form.querySelector('#name')?.value.trim();
    const phone   = form.querySelector('#phone')?.value.trim();

    // === Validation เบื้องต้น ===
    if (!name) {
      showFormMessage('กรุณากรอกชื่อ-นามสกุล', 'error');
      return;
    }

    if (!phone || phone.length < 9) {
      showFormMessage('กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง', 'error');
      return;
    }

    // === ส่งฟอร์ม (Simulation) ===
    // TODO: เปลี่ยน URL ด้านล่างเป็น endpoint จริง เช่น
    //   fetch('/api/contact', { method:'POST', body: new FormData(form) })
    //   หรือใช้ EmailJS, Formspree, ฯลฯ

    // Simulate loading
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'กำลังส่ง...';
    submitBtn.disabled = true;

    // Simulate 1.5s delay แล้วแสดงผลสำเร็จ
    setTimeout(function () {
      showFormMessage('ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็ว 🎉', 'success');
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });

  /**
   * แสดง feedback message ใต้ form
   * @param {string} message - ข้อความที่จะแสดง
   * @param {'success'|'error'} type - ประเภท
   */
  function showFormMessage(message, type) {
    // ลบ message เก่า (ถ้ามี)
    const existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    const el = document.createElement('div');
    el.className = 'form-message form-message--' + type;
    el.textContent = message;

    // สไตล์ inline (ไม่ต้องเพิ่ม CSS แยก)
    Object.assign(el.style, {
      padding:      '12px 16px',
      borderRadius: '8px',
      fontSize:     '0.9rem',
      fontWeight:   '500',
      marginTop:    '12px',
      background:   type === 'success' ? '#e8f5ef' : '#fde8e8',
      color:        type === 'success' ? '#1a7a4a' : '#c0392b',
      border:       '1px solid ' + (type === 'success' ? '#c3e6d4' : '#f5c0c0')
    });

    form.appendChild(el);

    // ลบ message หลัง 5 วินาที
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s';
      setTimeout(function () { el.remove(); }, 300);
    }, 5000);
  }
})();


/* ================================================================
   5. COUNTER ANIMATION (Hero Stats)
   นับตัวเลขจาก 0 ขึ้นไปถึงค่าเป้าหมาย เมื่อ element เข้า viewport
================================================================ */
(function initCounters() {
  // ค่าเป้าหมายของแต่ละ stat
  // แก้ไขค่าที่นี่ตาม text ใน HTML
  const counters = [
    { el: null, target: 2900000, suffix: 'M+', divisor: 1000000, decimals: 1, label: 'ผู้ใช้บริการ' },
    { el: null, target: 120,     suffix: '+',  divisor: 1,        decimals: 0, label: 'ประเทศทั่วโลก' },
  ];

  // ระยะเวลา animation (ms)
  const DURATION = 1800;

  // ฟังก์ชัน easing
  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // หา .hero__stat elements
  const statEls = document.querySelectorAll('.hero__stat');
  if (!statEls.length) return;

  // เรียกใช้ counter animation เมื่อ hero section เข้า viewport
  const heroSection = document.getElementById('hero');
  if (!heroSection || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(heroSection);

      // Animate stat[0]: ผู้ใช้บริการ
      const stat0 = statEls[0]?.querySelector('strong');
      if (stat0) animateCount(stat0, 0, 2.9, 'M+', 1, DURATION);

      // Animate stat[1]: ประเทศ
      const stat1 = statEls[1]?.querySelector('strong');
      if (stat1) animateCount(stat1, 0, 120, '+', 0, DURATION);
    });
  }, { threshold: 0.5 });

  observer.observe(heroSection);

  /**
   * animate count จาก start ไป end
   * @param {Element} el   - element ที่จะแสดงตัวเลข
   * @param {number} start - ค่าเริ่มต้น
   * @param {number} end   - ค่าสุดท้าย
   * @param {string} suffix - suffix เช่น 'M+', '+'
   * @param {number} decimals - จำนวนทศนิยม
   * @param {number} duration - ระยะเวลา ms
   */
  function animateCount(el, start, end, suffix, decimals, duration) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value    = start + (end - start) * easeOut(progress);

      el.textContent = value.toFixed(decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = end.toFixed(decimals) + suffix;
      }
    }

    requestAnimationFrame(update);
  }
})();


/* ================================================================
   UTILITY: ตรวจสอบ DOM โหลดแล้วหรือยัง
================================================================ */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function () {
    console.log('GoodMove: DOM ready ✓');
  });
} else {
  console.log('GoodMove: DOM ready ✓');
}
