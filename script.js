(() => {
  const languageSwitch = document.getElementById('languageSwitch');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const translatable = document.querySelectorAll('[data-en][data-ar]');
  let language = localStorage.getItem('razan-portfolio-language') || 'en';

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    translatable.forEach((element) => {
      element.textContent = element.dataset[language];
    });
    languageSwitch.textContent = language === 'en' ? 'العربية' : 'English';
    languageSwitch.setAttribute('aria-label', language === 'en' ? 'Switch to Arabic' : 'Switch to English');
    document.title = language === 'en' ? 'Razan Alharbi | Personal Portfolio' : 'رزان الحربي | الموقع الشخصي';
    localStorage.setItem('razan-portfolio-language', language);
  }

  languageSwitch.addEventListener('click', () => setLanguage(language === 'en' ? 'ar' : 'en'));
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '×' : '☰';
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
  setLanguage(language);
})();
