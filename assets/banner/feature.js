(() => {
  const root = document.querySelector('.feature');
  if (!root) return;
  const slides = [...root.querySelectorAll('.feature-slide')];
  const controls = root.querySelector('.feature-tools');
  const tabs = [...controls.querySelectorAll('.feature-pages button')];
  const toggle = controls.querySelector('.feature-auto');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer, visible = true, paused = motion.matches;
  const images = slides.map(slide => slide.querySelector('img'));
  const available = i => !images[i].complete || images[i].naturalWidth > 0;
  function schedule() {
    clearTimeout(timer);
    toggle.classList.toggle('stopped', paused);
    toggle.setAttribute('aria-label', paused ? '자동 재생 시작' : '자동 재생 일시 정지');
    if (!paused && visible && !document.hidden) timer = setTimeout(() => move(index + 1), 6500);
  }
  function move(n, manual = false) {
    const dir = n < index ? -1 : 1;
    for (let i = 0; i < slides.length; i++) {
      const j = (n + dir * i + 2 * slides.length) % slides.length;
      if (available(j)) { index = j; break; }
    }
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('current', active);
      slide.toggleAttribute('inert', !active);
      slide.setAttribute('aria-hidden', String(!active));
      if (active) tabs[i].setAttribute('aria-current', 'true');
      else tabs[i].removeAttribute('aria-current');
    });
    if (manual) paused = true;
    schedule();
  }
  tabs.forEach((tab, i) => tab.addEventListener('click', () => move(i, true)));
  controls.querySelector('.feature-prev').onclick = () => move(index - 1, true);
  controls.querySelector('.feature-next').onclick = () => move(index + 1, true);
  toggle.onclick = () => { paused = !paused; schedule(); };
  root.addEventListener('focusin', e => {
    if (e.target !== toggle && e.target.matches(':focus-visible')) { paused = true; schedule(); }
  });
  root.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const onLink = e.target.closest('a');
    move(index + (e.key === 'ArrowLeft' ? -1 : 1), true);
    if (onLink) slides[index].querySelector('a').focus({preventScroll:true});
  });
  let start;
  root.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  root.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy)*1.4)) move(index + (dx < 0 ? 1 : -1), true);
    start = null;
  }, {passive:true});
  images.forEach((img, i) => {
    const failed = () => {
      img.style.visibility = 'hidden';
      tabs[i].disabled = true;
      if (index === i) move(index + 1);
    };
    img.addEventListener('error', failed);
    if (!available(i)) failed();
  });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { paused = motion.matches; schedule(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting; schedule();
  }).observe(root);
  controls.hidden = false;
  schedule();
})();