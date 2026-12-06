/*
  ============================================================
  GARBAGE OF PARIS — exhibitions.js
  ============================================================
  Страница exhibitions.html: кураторская подборка фотографий.
  Фото берутся из assets/js/data.js по именам файлов, перечисленным
  в атрибуте data-curated у каждого блока .chapter__photos.
  Полароиды и просмотр фото — общие функции из main.js.
  ============================================================
*/

(function () {
  'use strict';

  function render() {
    if (typeof sortedPhotos !== 'function' || typeof polaroidHTML !== 'function') return;
    const all = sortedPhotos();

    document.querySelectorAll('[data-curated]').forEach((box, b) => {
      const files = box.dataset.curated.split(',').map(s => s.trim()).filter(Boolean);
      const list = files
        .map(f => all.find(p => p.image && p.image.split('/').pop() === f))
        .filter(Boolean);

      if (!list.length) {
        box.innerHTML = '';
        return;
      }
      // b * 3 — чтобы наклоны и скотч не повторялись от блока к блоку
      box.innerHTML = list.map((p, i) => polaroidHTML(p, b * 3 + i + 1, { caption: false })).join('');
      bindLightboxTriggers(box, '.polaroid', list);
    });
  }

  function init() {
    render();
    // при смене языка — перерисовать (подписи категорий и подсказки)
    document.addEventListener('gop:langchange', render);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
