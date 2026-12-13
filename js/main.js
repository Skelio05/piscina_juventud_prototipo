document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    const toggleMobileMenu = (forceClose = false) => {
      const shouldHide = forceClose || !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', shouldHide);
      mobileMenuBtn.setAttribute('aria-expanded', String(!shouldHide));
    };

    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu(false));

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });
  }

  // Filtros de horarios
  const filterBtns = document.querySelectorAll('.filter-btn');
  const scheduleRows = document.querySelectorAll('#schedule-body tr');

  const applyScheduleFilter = (filter) => {
    filterBtns.forEach((btn) => {
      const isActive = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('bg-primary-container', isActive);
      btn.classList.toggle('text-on-primary-container', isActive);
      btn.classList.toggle('bg-secondary-container', !isActive);
      btn.classList.toggle('text-on-secondary-container', !isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    scheduleRows.forEach((row) => {
      const matches = filter === 'all' || row.getAttribute('data-pool') === filter;
      row.classList.toggle('hidden', !matches);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyScheduleFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  // Preseleccionar filtro al hacer clic en accesos directos de piscina/taller
  document.querySelectorAll('[data-select-pool]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const pool = trigger.getAttribute('data-select-pool');
      if (pool) {
        applyScheduleFilter(pool);
      }
    });
  });

  // Acordeón FAQ
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector('.material-symbols-outlined');
      if (!content) return;

      const isHidden = content.classList.toggle('hidden');
      trigger.setAttribute('aria-expanded', String(!isHidden));
      if (icon) {
        icon.classList.toggle('rotate-180', !isHidden);
      }
    });
  });
});
