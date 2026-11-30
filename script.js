// Bascule français / anglais (le choix est mémorisé dans le navigateur)
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('langSwitch');

  function apply(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    btn.textContent = lang === 'fr' ? 'EN' : 'FR';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  apply(saved === 'en' ? 'en' : 'fr');

  btn.addEventListener('click', function () {
    apply(root.dataset.lang === 'fr' ? 'en' : 'fr');
  });
})();
