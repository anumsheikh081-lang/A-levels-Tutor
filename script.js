// Sensei Tutors — shared interaction layer

document.addEventListener('DOMContentLoaded', () => {

  /* mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav.primary');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  /* mark current nav link */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.primary a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('current');
  });

  /* 3D tilt for cards */
  const tiltEls = document.querySelectorAll('.tilt-card, .price-card');
  tiltEls.forEach(el => {
    let rect;
    el.addEventListener('mouseenter', () => { rect = el.getBoundingClientRect(); });
    el.addEventListener('mousemove', (e) => {
      if (!rect) rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * 8;
      const ry = (x - 0.5) * 10;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  /* hero paper-stack parallax */
  const stack = document.querySelector('.stack');
  if (stack) {
    const sheets = stack.querySelectorAll('.sheet');
    stack.addEventListener('mousemove', (e) => {
      const rect = stack.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      sheets.forEach((s, i) => {
        const depth = (i + 1) * 6;
        const baseRotate = s.classList.contains('s1') ? -7 : s.classList.contains('s2') ? 4 : -1.5;
        s.style.transform = `translateZ(${i === 2 ? 0 : i === 1 ? -30 : -70}px) rotate(${baseRotate + x * 4}deg) translateY(${y * depth}px)`;
      });
    });
    stack.addEventListener('mouseleave', () => {
      sheets.forEach(s => { s.style.transform = ''; });
    });
  }

  /* scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* stamp-in animation for seals */
  const seals = document.querySelectorAll('.seal');
  if ('IntersectionObserver' in window && seals.length) {
    const sealIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('stamp-in');
          sealIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    seals.forEach(el => sealIo.observe(el));
  }

  /* copy to clipboard */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      navigator.clipboard?.writeText(text).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = original; }, 1600);
      });
    });
  });

});
