document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('[data-count]');
  const duration = 1500;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const suffix = counter.dataset.suffix || '';
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });

  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-icon-list');
  const toast = document.querySelector('.toast');
  const searchForm = document.querySelector('.search-box');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const doctor = searchForm.querySelector('[aria-label="Doctor’s name"]').value.trim();
    const location = searchForm.querySelector('[aria-label="Location"]').value.trim();
    if (!doctor && !location) {
      searchForm.querySelector('[aria-label="Doctor’s name"]').focus();
      showToast('Enter a doctor’s name or location to start your search.');
      return;
    }
    const details = [doctor && `“${doctor}”`, location && `near ${location}`].filter(Boolean).join(' ');
    showToast(`We’re looking for trusted doctors ${details}.`);
  });

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-bars"></i>'
      : '<i class="fa-solid fa-xmark"></i>';
    mobileNav.classList.toggle('is-open', !isOpen);
  });

  mobileNav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    mobileNav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
      mobileNav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
      menuButton.focus();
    }
  });
});
