(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.nav-wrap');
  const menuButton = document.querySelector('.menu-toggle');
  const languageButton = document.querySelector('.lang-toggle');
  const preferred = (() => { try { return localStorage.getItem('central-language'); } catch { return null; } })();

  function applyLanguage(language) {
    const lang = language === 'en' ? 'en' : 'ar';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.innerHTML = el.dataset[lang];
    });
    document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach((el) => {
      el.placeholder = el.dataset[`${lang}Placeholder`];
    });
    document.querySelectorAll('[data-ar-label][data-en-label]').forEach((el) => {
      el.setAttribute('alt', el.dataset[`${lang}Label`]);
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.dataset[`${lang}Label`]);
    });
    if (languageButton) {
      languageButton.textContent = lang === 'ar' ? 'English' : 'العربية';
      languageButton.setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'تغيير اللغة إلى العربية');
    }
    document.querySelectorAll('[data-required-note]').forEach((el) => {
      el.textContent = lang === 'ar' ? 'الحقول المعلّمة بنجمة مطلوبة' : 'Fields marked with an asterisk are required';
    });
    try { localStorage.setItem('central-language', lang); } catch { /* private browsing can block storage */ }
  }

  if (preferred) applyLanguage(preferred);
  if (languageButton) languageButton.addEventListener('click', () => applyLanguage(root.lang === 'ar' ? 'en' : 'ar'));
  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }
  const form = document.querySelector('#rfq-form');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = document.querySelector('#rfq-status');
    if (!status) return;
    status.classList.add('is-visible');
    status.setAttribute('role', 'status');
    status.textContent = root.lang === 'ar'
      ? 'تم التحقق من الحقول في هذه الصفحة فقط. لم يُرسل الطلب بعد؛ يلزم ربط النموذج ببريد الشركة أو نظام CRM قبل استقبال الطلبات فعلياً.'
      : 'The fields were checked on this page only. The request was not sent; connect this form to the company email or CRM before accepting real submissions.';
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
