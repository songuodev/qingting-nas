(() => {
  const root = document.documentElement;
  const chinese = document.querySelector('.locale-zh');
  const english = document.querySelector('.locale-en');
  const zhNav = document.querySelector('.nav-zh');
  const enNav = document.querySelector('.nav-en');
  const zhCta = document.querySelector('.cta-zh');
  const enCta = document.querySelector('.cta-en');
  const zhFooter = document.querySelector('.footer-zh');
  const enFooter = document.querySelector('.footer-en');
  const skip = document.querySelector('.skip-link');
  const brandLinks = document.querySelectorAll('.brand');

  function setLanguage(language) {
    const isEnglish = language === 'en';
    root.lang = isEnglish ? 'en' : 'zh-CN';
    chinese.hidden = isEnglish;
    english.hidden = !isEnglish;
    zhNav.hidden = isEnglish;
    enNav.hidden = !isEnglish;
    zhCta.hidden = isEnglish;
    enCta.hidden = !isEnglish;
    zhFooter.hidden = isEnglish;
    enFooter.hidden = !isEnglish;
    skip.href = isEnglish ? '#main-en' : '#main-zh';
    skip.textContent = isEnglish ? 'Skip to content' : '跳到正文';
    brandLinks.forEach((link) => {
      link.href = isEnglish ? '#top-en' : '#top';
      link.setAttribute('aria-label', isEnglish ? 'QingTing Home Music home' : '轻听家庭音乐首页');
    });
    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === language));
    });
    try { localStorage.setItem('qingting-home-language', language); } catch { /* 隐私浏览模式下保留默认语言 */ }
  }

  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.setLang));
  });

  let initialLanguage = 'zh';
  try { initialLanguage = localStorage.getItem('qingting-home-language') || 'zh'; } catch { /* 忽略不可用的本地存储 */ }
  setLanguage(initialLanguage === 'en' ? 'en' : 'zh');
})();
