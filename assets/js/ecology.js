/*
  ============================================================
  GARBAGE OF PARIS — ecology.js
  ============================================================
  Страница ecology.html («l’addition» — счёт, который платит планета):
  1. Живой счётчик: сколько мусора Франция выбросила, пока открыта страница
  2. Чек одного человека за день / неделю / год / всю жизнь
  3. Викторина «угадай число» — карточки переворачиваются
  4. Пять «R» — обещания посетителя (запоминаются в браузере)

  КАК ПОПРАВИТЬ ЦИФРЫ ИЛИ ТЕКСТ:
  - цифры чека — в RECEIPT ниже;
  - вопросы викторины — в QUIZ (тексты на en, fr, ru);
  - остальные надписи — в assets/js/i18n.js (ключи eco.*).
  У каждой цифры указан источник и год — меняй их вместе.
  ============================================================
*/

(function () {
  'use strict';

  const L = value => (window.I18N ? I18N.pick(value) : (value && value.en) || value);
  const T = (key, vars) => (window.I18N ? I18N.t(key, vars) : key);
  const lang = () => (window.I18N ? I18N.lang : 'en');
  const $ = id => document.getElementById(id);
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------
     ДАННЫЕ
     ---------------------------------------------------------- */

  // Франция собирает ~41 млн тонн бытовых отходов в год (ADEME / Insee, 2021)
  const FRANCE_KG_PER_YEAR = 41e9;
  const KG_PER_SECOND = FRANCE_KG_PER_YEAR / (365.25 * 24 * 3600);
  const BAGUETTE_KG = 0.25;

  // Чек: значения на одного человека за год
  const RECEIPT = [
    { key: 'eco.r.household', value: 615, unit: 'kg', total: true },   // ADEME / Insee, 2021
    { key: 'eco.r.blackbin', value: 245, unit: 'kg', sub: true },      // ADEME / Insee, 2021
    { key: 'eco.r.food', value: 30, unit: 'kg' },                      // ADEME, 2016
    { key: 'eco.r.packed', value: 7, unit: 'kg', sub: true },          // ADEME, 2016
    { key: 'eco.r.clothes', value: 39, unit: 'pcs' },                  // Refashion, 2023
    { key: 'eco.r.ewaste', value: 7.8, unit: 'kg' }                    // Global E-waste Monitor 2024 (данные 2022)
  ];

  const PERIODS = { day: 1 / 365, week: 7 / 365, year: 1, life: 80 };

  // Викторина. correct — номер правильного ответа (с нуля).
  const QUIZ = [
    {
      art: 'e-globe', correct: 1,
      q: {
        en: 'How much municipal rubbish does the whole world make in one year?',
        fr: 'Combien de déchets municipaux le monde entier produit-il en un an ?',
        ru: 'Сколько бытового мусора производит весь мир за год?'
      },
      options: [
        { en: '2.1 million tonnes', fr: '2,1 millions de tonnes', ru: '2,1 млн тонн' },
        { en: '2.1 billion tonnes', fr: '2,1 milliards de tonnes', ru: '2,1 млрд тонн' },
        { en: '2.1 trillion tonnes', fr: '2 100 milliards de tonnes', ru: '2,1 трлн тонн' }
      ],
      text: {
        en: 'That was in 2023. If nothing changes, it will be 3.8 billion tonnes by 2050 — almost twice as much.',
        fr: 'C’était en 2023. Si rien ne change, ce sera 3,8 milliards de tonnes en 2050 — presque deux fois plus.',
        ru: 'Это данные за 2023 год. Если ничего не изменится, к 2050-му будет 3,8 млрд тонн — почти вдвое больше.'
      },
      src: 'UNEP, Global Waste Management Outlook 2024',
      url: 'https://www.unep.org/resources/global-waste-management-outlook-2024'
    },
    {
      art: 'e-plastic', correct: 0,
      q: {
        en: 'Of all the plastic waste in the world, how much actually gets recycled?',
        fr: 'Sur tous les déchets plastiques du monde, quelle part est vraiment recyclée ?',
        ru: 'Какая часть всего пластикового мусора в мире на самом деле перерабатывается?'
      },
      options: [{ en: '9%', fr: '9 %', ru: '9%' }, { en: '50%', fr: '50 %', ru: '50%' }, { en: '90%', fr: '90 %', ru: '90%' }],
      text: {
        en: 'In 2019 the world threw away 353 million tonnes of plastic. Only 9% was finally recycled. Almost half went to landfill, 19% was burned and 22% was dumped or leaked into nature.',
        fr: 'En 2019, le monde a jeté 353 millions de tonnes de plastique. Seulement 9 % ont été recyclés au final. Près de la moitié est partie en décharge, 19 % ont été brûlés et 22 % ont fini dans la nature.',
        ru: 'В 2019 году мир выбросил 353 млн тонн пластика. В итоге переработали только 9%. Почти половина попала на свалки, 19% сожгли, а 22% оказались прямо в природе.'
      },
      src: 'OECD, Global Plastics Outlook 2022',
      url: 'https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html'
    },
    {
      art: 'e-baguette', correct: 1,
      q: {
        en: 'Every day, one person in France throws away about as much as… how many baguettes?',
        fr: 'Chaque jour, une personne en France jette à peu près le poids de… combien de baguettes ?',
        ru: 'Каждый день один человек во Франции выбрасывает мусора весом примерно… сколько багетов?'
      },
      options: [{ en: '1', fr: '1', ru: '1' }, { en: '7', fr: '7', ru: '7' }, { en: '30', fr: '30', ru: '30' }],
      text: {
        en: '615 kg of household waste a year means about 1.7 kg a day — almost 7 baguettes of 250 g. Every single day.',
        fr: '615 kg de déchets ménagers par an, c’est environ 1,7 kg par jour — presque 7 baguettes de 250 g. Tous les jours.',
        ru: '615 кг бытовых отходов в год — это около 1,7 кг в день, почти 7 багетов по 250 г. Каждый день.'
      },
      src: 'ADEME / Insee, 2021',
      url: 'https://www.insee.fr/fr/statistiques/fichier/8574484/IP2055.pdf'
    },
    {
      art: 'e-apple', correct: 1,
      q: {
        en: 'What share of the world’s food ends up wasted?',
        fr: 'Quelle part de la nourriture du monde finit gaspillée ?',
        ru: 'Какая доля всей еды в мире выбрасывается?'
      },
      options: [
        { en: '1 in 20', fr: '1 sur 20', ru: '1 из 20' },
        { en: 'almost 1 in 5', fr: 'presque 1 sur 5', ru: 'почти 1 из 5' },
        { en: '1 in 2', fr: '1 sur 2', ru: '1 из 2' }
      ],
      text: {
        en: '1.05 billion tonnes of food were wasted in 2022 — 132 kg per person, most of it (79 kg) at home. That is more than a billion meals a day, while 783 million people go hungry. In France, each of us throws away about 30 kg of food at home a year — 7 kg still in its packaging!',
        fr: '1,05 milliard de tonnes de nourriture gaspillées en 2022 — 132 kg par personne, surtout à la maison (79 kg). Plus d’un milliard de repas par jour, alors que 783 millions de personnes ont faim. En France, chacun jette environ 30 kg de nourriture par an à la maison — dont 7 kg encore emballés !',
        ru: 'В 2022 году выбросили 1,05 млрд тонн еды — 132 кг на человека, больше всего дома (79 кг). Это больше миллиарда порций в день, а 783 млн человек голодают. Во Франции каждый выбрасывает дома около 30 кг еды в год — и 7 кг из них даже не распакованы!'
      },
      src: 'UNEP, Food Waste Index Report 2024 · ADEME, 2016',
      url: 'https://www.unep.org/resources/publication/unep-food-waste-index-report-2024'
    },
    {
      art: 'e-phone', correct: 1,
      q: {
        en: 'How many kilos of old electronics does each person on Earth throw away per year, on average?',
        fr: 'Combien de kilos d’appareils électroniques chaque habitant de la Terre jette-t-il par an, en moyenne ?',
        ru: 'Сколько килограммов старой электроники выбрасывает в среднем каждый житель Земли за год?'
      },
      options: [{ en: '0.8 kg', fr: '0,8 kg', ru: '0,8 кг' }, { en: '7.8 kg', fr: '7,8 kg', ru: '7,8 кг' }, { en: '78 kg', fr: '78 kg', ru: '78 кг' }],
      text: {
        en: 'The world made 62 million tonnes of e-waste in 2022 — phones, cables, kettles, screens. Only 22% was properly collected and recycled, even though old devices are full of valuable metals.',
        fr: 'Le monde a produit 62 millions de tonnes de déchets électroniques en 2022 — téléphones, câbles, bouilloires, écrans. Seulement 22 % ont été correctement collectés et recyclés, alors qu’ils sont pleins de métaux précieux.',
        ru: 'В 2022 году в мире набралось 62 млн тонн электронного мусора — телефоны, провода, чайники, экраны. Правильно собрали и переработали только 22%, хотя в старой технике полно ценных металлов.'
      },
      src: 'ITU / UNITAR, Global E-waste Monitor 2024',
      url: 'https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx'
    },
    {
      art: 'e-shirt', correct: 1,
      q: {
        en: 'How many new pieces of clothing did a person in France buy in 2023, on average?',
        fr: 'Combien de vêtements neufs une personne en France a-t-elle achetés en 2023, en moyenne ?',
        ru: 'Сколько новых вещей купил в среднем один человек во Франции в 2023 году?'
      },
      options: [{ en: '9', fr: '9', ru: '9' }, { en: '39', fr: '39', ru: '39' }, { en: '99', fr: '99', ru: '99' }],
      text: {
        en: 'About 3.2 billion new pieces of clothing were sold in France in 2023: 39 per person — almost one every week. Many of them are worn only a few times.',
        fr: 'Environ 3,2 milliards de vêtements neufs ont été vendus en France en 2023 : 39 par personne — presque un par semaine.',
        ru: 'Во Франции в 2023 году продали около 3,2 млрд новых вещей: 39 на человека — почти по одной в неделю.'
      },
      src: 'Refashion, baromètre des ventes 2024',
      url: 'https://refashion.fr/pro/sites/default/files/fichiers/refashion_barom%C3%A8tre_ventes_2024_vdef.pdf'
    },
    {
      art: 'e-butt', correct: 2,
      q: {
        en: 'How many cigarette butts are picked up from the streets of Paris every day?',
        fr: 'Combien de mégots ramasse-t-on chaque jour dans les rues de Paris ?',
        ru: 'Сколько окурков собирают с улиц Парижа каждый день?'
      },
      options: [
        { en: '5,000', fr: '5 000', ru: '5 000' },
        { en: '500,000', fr: '500 000', ru: '500 000' },
        { en: '4 to 5 million', fr: '4 à 5 millions', ru: '4–5 миллионов' }
      ],
      text: {
        en: 'That is about 350 tonnes a year, says the City of Paris. Butts are full of plastic fibres and chemicals — and many end up in the Seine through the gutters.',
        fr: 'Cela fait environ 350 tonnes par an, selon la Ville de Paris. Les mégots sont pleins de fibres plastiques et de produits chimiques — et beaucoup finissent dans la Seine par les caniveaux.',
        ru: 'Это около 350 тонн в год, по данным мэрии Парижа. В окурках пластиковые волокна и химия — и многие через водостоки попадают в Сену.'
      },
      src: 'Ville de Paris, plan mégots 2025',
      url: 'https://www.paris.fr/pages/paris-lance-son-plan-megots-30931'
    },
    {
      art: 'e-glass', correct: 2,
      q: {
        en: 'Glass can be recycled again and again. How much glass packaging is recycled in France?',
        fr: 'Le verre se recycle à l’infini. Quelle part des emballages en verre est recyclée en France ?',
        ru: 'Стекло можно перерабатывать бесконечно. Какая часть стеклянной упаковки перерабатывается во Франции?'
      },
      options: [{ en: '26%', fr: '26 %', ru: '26%' }, { en: '56%', fr: '56 %', ru: '56%' }, { en: '86%', fr: '86 %', ru: '86%' }],
      text: {
        en: '86% in France in 2023. But in the Paris area it was only 52% in 2022: lots of bottles still go into the ordinary bin. Paris, we can do better!',
        fr: '86 % en France en 2023. Mais dans l’agglomération parisienne, c’était seulement 52 % en 2022 : beaucoup de bouteilles finissent encore dans la poubelle ordinaire. Paris, on peut mieux faire !',
        ru: 'Во Франции в 2023 году — 86%. А в парижской агломерации в 2022-м — только 52%: много бутылок всё ещё летит в обычный бак. Париж, можно лучше!'
      },
      src: 'Citeo, 2023 · Ville de Paris, 2022',
      url: 'https://www.paris.fr/pages/mieux-trier-le-verre-pour-mieux-le-recycler-24757'
    },
    {
      art: 'e-calendar', correct: 0,
      q: {
        en: 'If everyone lived like people in France, on which day of 2025 would we have used up a whole year of what nature can renew?',
        fr: 'Si tout le monde vivait comme en France, quel jour de 2025 aurions-nous épuisé tout ce que la nature renouvelle en un an ?',
        ru: 'Если бы все жили, как во Франции, в какой день 2025 года мы бы израсходовали всё, что природа восстанавливает за год?'
      },
      options: [
        { en: '19 April', fr: '19 avril', ru: '19 апреля' },
        { en: '24 July', fr: '24 juillet', ru: '24 июля' },
        { en: '31 December', fr: '31 décembre', ru: '31 декабря' }
      ],
      text: {
        en: 'France’s Overshoot Day in 2025 was 19 April. For the whole world it was 24 July. Everything after that date is living on credit from the planet.',
        fr: 'Le jour du dépassement de la France en 2025 était le 19 avril. Pour le monde entier, le 24 juillet. Après cette date, on vit à crédit sur la planète.',
        ru: 'В 2025 году «день экологического долга» Франции наступил 19 апреля, а для всего мира — 24 июля. После этой даты мы живём в долг у планеты.'
      },
      src: 'Global Footprint Network · WWF, 2025',
      url: 'https://overshoot.footprintnetwork.org/'
    },
    {
      art: 'e-heat', correct: 2,
      q: {
        en: 'Where does the rubbish from Paris’s ordinary bins go?',
        fr: 'Où vont les déchets des poubelles ordinaires de Paris ?',
        ru: 'Куда отправляется мусор из обычных парижских баков?'
      },
      options: [
        { en: 'to a landfill', fr: 'à la décharge', ru: 'на свалку' },
        { en: 'into the sea', fr: 'à la mer', ru: 'в море' },
        { en: 'it is burned, and the heat warms homes', fr: 'on le brûle, et la chaleur chauffe des logements', ru: 'его сжигают, а тепло греет дома' }
      ],
      text: {
        en: 'In 2024, 629,463 tonnes were burned and only 18,679 buried. The heat feeds the Paris heating network — enough for about 300,000 flats. But burning still pollutes: the best rubbish is the one we never make.',
        fr: 'En 2024, 629 463 tonnes ont été incinérées et seulement 18 679 enfouies. La chaleur alimente le chauffage urbain de Paris — de quoi chauffer environ 300 000 logements. Mais brûler pollue quand même : le meilleur déchet est celui qu’on ne produit pas.',
        ru: 'В 2024 году сожгли 629 463 тонны и закопали только 18 679. Тепло идёт в городскую сеть отопления — хватает примерно на 300 000 квартир. Но сжигание всё равно загрязняет воздух: лучший мусор — тот, которого нет.'
      },
      src: 'Ville de Paris, 2024',
      url: 'https://www.paris.fr/pages/que-deviennent-les-dechets-non-tries-36100'
    }
  ];

  const ANSWERS_KEY = 'gop-eco-quiz';
  const PROMISES_KEY = 'gop-eco-promises';

  function load(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v && typeof v === 'object' ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* не страшно */ }
  }

  function fmt(n, digits) {
    const d = digits == null ? (n < 10 ? 1 : 0) : digits;
    try {
      return new Intl.NumberFormat(lang(), { maximumFractionDigits: d, minimumFractionDigits: 0 }).format(n);
    } catch (e) {
      return String(Math.round(n * Math.pow(10, d)) / Math.pow(10, d));
    }
  }

  function art(id, cls) {
    return `<svg class="${cls || ''}" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><g filter="url(#sketch)"><use href="#${id}"/></g></svg>`;
  }

  /* ----------------------------------------------------------
     1. ЖИВОЙ СЧЁТЧИК
     ---------------------------------------------------------- */

  function initLive() {
    const out = $('eco-live');
    if (!out) return;
    const bag = $('eco-live-baguettes');
    const start = performance.now();
    let last = -1;

    function tick(now) {
      const kg = Math.floor(((now - start) / 1000) * KG_PER_SECOND);
      if (kg !== last) {
        last = kg;
        out.textContent = fmt(kg, 0);
        if (bag) bag.textContent = fmt(Math.floor(kg / BAGUETTE_KG), 0);
      }
      requestAnimationFrame(tick);
    }
    if (reduceMotion()) {
      // без анимации: обновляем раз в секунду
      setInterval(() => tick(performance.now()), 1000);
      tick(performance.now());
    } else {
      requestAnimationFrame(tick);
    }
  }

  /* ----------------------------------------------------------
     2. ЧЕК
     ---------------------------------------------------------- */

  let period = 'year';

  function renderReceipt(animate) {
    const box = $('eco-receipt-lines');
    if (!box) return;
    const k = PERIODS[period];
    const unit = u => (u === 'pcs' ? T('eco.r.pcs') : T('eco.r.kg'));

    box.innerHTML = RECEIPT.map((r, i) => `
      <p class="receipt__row${r.sub ? ' receipt__row--sub' : ''}" style="--i:${i}">
        <span>${T(r.key)}</span><b>${fmt(r.value * k)} ${unit(r.unit)}</b>
      </p>`).join('');

    const total = RECEIPT.find(r => r.total).value * k;
    $('eco-receipt-total').textContent = `${fmt(total)} ${unit('kg')}`;
    $('eco-receipt-baguettes').textContent = T('eco.r.baguettes', { n: fmt(total / BAGUETTE_KG, 0) });
    $('eco-receipt-period').textContent = T('eco.r.period.' + period);

    // Ряд багетов: до 20 штук, дальше — «× N»
    const count = total / BAGUETTE_KG;
    const shown = Math.min(20, Math.max(1, Math.round(count)));
    $('eco-baguettes').innerHTML =
      Array.from({ length: shown }, (_, i) => art('e-baguette', 'baguette-icon" style="--i:' + i)).join('') +
      (count > 20 ? `<span class="baguette-more">× ${fmt(count, 0)}</span>` : '');

    const paper = $('eco-receipt');
    if (animate && paper && !reduceMotion()) {
      paper.classList.remove('is-printing');
      void paper.offsetWidth;
      paper.classList.add('is-printing');
    }
  }

  function initReceipt() {
    const group = $('eco-periods');
    if (!group) return;
    group.addEventListener('click', e => {
      const b = e.target.closest('button[data-period]');
      if (!b) return;
      period = b.dataset.period;
      group.querySelectorAll('button').forEach(x => {
        const on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      renderReceipt(true);
    });

    // Чек «печатается», когда до него докрутили
    const paper = $('eco-receipt');
    renderReceipt(false);
    if ('IntersectionObserver' in window && paper && !reduceMotion()) {
      paper.classList.add('is-waiting');
      const io = new IntersectionObserver(entries => {
        if (entries.some(en => en.isIntersecting)) {
          paper.classList.remove('is-waiting');
          paper.classList.add('is-printing');
          io.disconnect();
        }
      }, { threshold: 0.25 });
      io.observe(paper);
    }
  }

  /* ----------------------------------------------------------
     3. ВИКТОРИНА
     ---------------------------------------------------------- */

  let answers = load(ANSWERS_KEY, {});

  function renderQuiz() {
    const grid = $('eco-quiz');
    if (!grid) return;
    grid.innerHTML = QUIZ.map((c, i) => {
      const picked = answers[i];
      const done = picked != null;
      const right = done && picked === c.correct;
      return `
        <article class="quiz-card${done ? ' is-flipped' : ''}" data-i="${i}" style="--tilt:${[-1.2, 0.8, -0.5, 1.1, -0.9][i % 5]}deg">
          <div class="quiz-card__inner">
            <div class="quiz-card__face quiz-card__front" ${done ? 'aria-hidden="true"' : ''}>
              <p class="quiz-card__no">№ ${String(i + 1).padStart(2, '0')}</p>
              ${art(c.art, 'quiz-card__art')}
              <h3 class="quiz-card__q">${L(c.q)}</h3>
              <div class="quiz-card__options" role="group" aria-label="${T('eco.quiz.options')}">
                ${c.options.map((o, j) => `<button type="button" data-j="${j}" ${done ? 'tabindex="-1"' : ''}>${L(o)}</button>`).join('')}
              </div>
            </div>
            <div class="quiz-card__face quiz-card__back" ${done ? '' : 'aria-hidden="true"'}>
              <p class="quiz-card__verdict ${right ? 'is-right' : 'is-wrong'}">${done ? T(right ? 'eco.quiz.right' : 'eco.quiz.wrong') : ''}</p>
              <p class="quiz-card__answer">${L(c.options[c.correct])}</p>
              <p class="quiz-card__text">${L(c.text)}</p>
              <p class="quiz-card__src">${T('eco.quiz.source')}: <a href="${c.url}" target="_blank" rel="noopener">${c.src}</a></p>
              <button type="button" class="quiz-card__again" ${done ? '' : 'tabindex="-1"'}>${T('eco.quiz.again')}</button>
            </div>
          </div>
        </article>`;
    }).join('');
    renderScore();
  }

  function renderScore() {
    const el = $('eco-quiz-score');
    if (!el) return;
    const done = Object.keys(answers).length;
    const right = Object.keys(answers).filter(i => answers[i] === QUIZ[i].correct).length;
    el.textContent = done
      ? T('eco.quiz.score', { right, done, total: QUIZ.length })
      : T('eco.quiz.start', { total: QUIZ.length });
  }

  function initQuiz() {
    const grid = $('eco-quiz');
    if (!grid) return;
    renderQuiz();
    grid.addEventListener('click', e => {
      const card = e.target.closest('.quiz-card');
      if (!card) return;
      const i = +card.dataset.i;
      const opt = e.target.closest('.quiz-card__options button');
      if (opt && answers[i] == null) {
        answers[i] = +opt.dataset.j;
        save(ANSWERS_KEY, answers);
        const right = answers[i] === QUIZ[i].correct;
        opt.classList.add(right ? 'is-right' : 'is-wrong');
        // небольшая пауза, чтобы увидеть, какой ответ выбран
        setTimeout(() => {
          renderQuiz();
          const back = grid.querySelector(`.quiz-card[data-i="${i}"] .quiz-card__again`);
          if (back) back.focus({ preventScroll: true });
        }, reduceMotion() ? 0 : 380);
      }
      if (e.target.closest('.quiz-card__again')) {
        delete answers[i];
        save(ANSWERS_KEY, answers);
        renderQuiz();
        const first = grid.querySelector(`.quiz-card[data-i="${i}"] .quiz-card__options button`);
        if (first) first.focus({ preventScroll: true });
      }
    });
  }

  /* ----------------------------------------------------------
     4. ПЯТЬ «R» — ОБЕЩАНИЯ
     ---------------------------------------------------------- */

  function initPromises() {
    const list = $('eco-promises');
    if (!list) return;
    const saved = load(PROMISES_KEY, {});
    const boxes = [...list.querySelectorAll('input[type="checkbox"]')];
    boxes.forEach(b => { b.checked = !!saved[b.value]; });

    function update() {
      const n = boxes.filter(b => b.checked).length;
      $('eco-promise-count').textContent = T('eco.r5.count', { n, total: boxes.length });
      $('eco-promise-stamp').hidden = n !== boxes.length;
    }

    list.addEventListener('change', () => {
      const next = {};
      boxes.forEach(b => { if (b.checked) next[b.value] = true; });
      save(PROMISES_KEY, next);
      update();
    });
    update();
    document.addEventListener('gop:langchange', update);
  }

  /* ----------------------------------------------------------
     ЗАПУСК
     ---------------------------------------------------------- */

  function init() {
    if (!$('eco-page')) return;
    initLive();
    initReceipt();
    initQuiz();
    initPromises();
    document.addEventListener('gop:langchange', () => {
      renderReceipt(false);
      renderQuiz();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
