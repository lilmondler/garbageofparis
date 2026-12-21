/*
  ============================================================
  GARBAGE OF PARIS — i18n.js
  ============================================================
  Три языка сайта: english, français, русский.
  Кнопка «en · fr · ru» — в шапке каждой страницы.
  Выбор запоминается в браузере.

  КАК ЭТО УСТРОЕНО:
  - Английский текст лежит прямо в HTML-страницах.
  - Французский и русский — здесь, в STRINGS.fr и STRINGS.ru.
  - В HTML у переводимого элемента есть метка data-i18n="ключ".
    Содержимое элемента заменяется текстом по этому ключу.
    data-i18n-aria="ключ"    — то же для aria-label (подсказки для незрячих)
    data-i18n-content="ключ" — то же для <meta name="description">
  - Манифест — три отдельных текста в manifesto.html
    (<article data-lang-block="en|fr|ru">), а не здесь.
  - Факты игры на странице curious — в assets/js/curious.js.

  КАК ПОПРАВИТЬ ПЕРЕВОД:
  найди ключ (например 'about.p1') в нужном языке и поменяй текст.
  Внутри текста можно использовать HTML: <b>, <i>, <br>, <span class="pos">.
  Если ключа нет в переводе — показывается английский текст.

  Названия и подписи к фото, места съёмки (data.js) не переводятся.

  Ссылки: ?lang=fr или ?lang=ru в адресе сразу открывают нужный язык,
  manifesto.html#fr / #ru — манифест на нужном языке.
  ============================================================
*/

(function () {
  'use strict';

  const LANGS = ['en', 'fr', 'ru'];
  const STORAGE_KEY = 'gop-lang';

  const STRINGS = {

    /* ==========================================================
       ENGLISH — только строки, которые собираются в скриптах.
       Остальной английский текст — в самих HTML-страницах.
       ========================================================== */
    en: {
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',

      'lb.aria': 'Photograph viewer',
      'lb.close.aria': 'Close',
      'lb.close': 'close ×',
      'lb.prev.aria': 'Previous photograph',
      'lb.prev': '← prev',
      'lb.next.aria': 'Next photograph',
      'lb.next': 'next →',
      'photo.open': 'Open photograph: {title}',

      'filter.year.aria': 'Filter by year',
      'filter.year': 'year:',
      'filter.year.all': 'all',
      'filter.cat.aria': 'Filter by category',
      'filter.cat': 'what:',
      'filter.cat.all': 'everything',
      'finds': { one: '{n} find', other: '{n} finds' },
      'gallery.empty': 'Nothing here. Even the bins are empty.',
      'archive.pos': 'n., {cat}',

      'splash.kicker': 'dictionary of the street',
      'splash.struck': 'waste; refuse',

      'cat.bins': 'bins',
      'cat.streets': 'streets',
      'cat.leftovers': 'leftovers',
      'cat.signs': 'signs',
      'cat.objects': 'objects',
      'cat.accidents': 'accidents',
      'cat.traces': 'traces',

      /* галерея зрителей (visitors.html) */
      'vis.processing': 'processing the photo…',
      'vis.drop': 'choose a photo',
      'vis.drop.hint': 'or drag it here · JPG, PNG, WebP · straight from your phone gallery works too',
      'vis.drop.done': 'photo chosen ✓',
      'vis.drop.replace': '{file} · tap to replace',
      'vis.file.info': '{w}×{h} px · {kb} KB · location data removed',
      'vis.err.decode': 'Your browser could not open this file. If it is a HEIC photo from an iPhone, pick it from the Photos app on the phone itself (it becomes a JPEG) or save it as JPEG.',
      'vis.err.nophoto': 'First choose a photo.',
      'vis.err.consent': 'Please tick the box: the photo is yours and can appear on the site.',
      'vis.sending': 'sending…',
      'vis.thanks': 'Merci! Your find is in the queue. It will appear on the wall once Snezhana has seen it.',
      'vis.err.send': 'Something went wrong and the photo was not sent. Please try again a little later.',
      'vis.err.full': 'The queue is full right now — Snezhana has a lot to look at. Please try again in a few days.',
      'vis.loading': 'loading…',
      'vis.empty': 'Nothing on the wall yet. Send the first find!',
      'vis.err.wall': 'Could not load the photos. Please try again later.',
      'vis.retry': 'try again ↺',
      'vis.open': 'Open photograph',
      'vis.alt': 'A photograph sent by a visitor',
      'vis.by': 'photo: {name}',

      'dig.count.done': 'the bin is empty! you found all 10.',
      'dig.count': '{found} / {total} found · {left} still inside. tap the bin!',
      'dig.find': 'find № {n} of {total}',
      'dig.done.kicker': 'the bin is empty',
      'dig.done.word': 'garbologist <span class="pos">n.</span>',
      'dig.done.text': 'A person who studies rubbish to understand how people live. That’s you now! You know about a hill made of jars, a king who hated mud, a man who became a bin, and a carpet with a job.',
      'dig.done.stamp': 'certified<br>garbologist',
      'dig.done.note': 'next time you pass a bin in Paris, look inside. just with your eyes.',
      'dig.again': 'Read again: {word}',
      'dig.notyet': 'not found yet',
      'dig.reset.kicker': 'all back inside',
      'dig.reset.word': 'again! <span class="pos">adv.</span>',
      'dig.reset.text': 'Everything is back in the bin. Tap it to start digging again.',
      'dig.reset.note': 'ready? tap the bin',

      /* --- экология (ecology.html): надписи, которые собирает ecology.js --- */
      'eco.r.household': 'household waste',
      'eco.r.blackbin': 'of which the ordinary bin',
      'eco.r.food': 'food thrown away at home',
      'eco.r.packed': 'of which still in its packaging',
      'eco.r.clothes': 'new clothes bought',
      'eco.r.ewaste': 'old electronics (world average)',
      'eco.r.kg': 'kg',
      'eco.r.pcs': 'pcs',
      'eco.r.baguettes': '= {n} baguettes',
      'eco.r.period.day': 'a day',
      'eco.r.period.week': 'a week',
      'eco.r.period.year': 'a year',
      'eco.r.period.life': 'a lifetime (80 years)',
      'eco.quiz.options': 'Possible answers',
      'eco.quiz.right': 'bravo! right.',
      'eco.quiz.wrong': 'not quite! the answer is…',
      'eco.quiz.source': 'source',
      'eco.quiz.again': 'try again ↺',
      'eco.quiz.start': '{total} cards. go!',
      'eco.quiz.score': '{right} right out of {done} · {total} cards',
      'eco.r5.count': '{n} / {total} promises'
    },


    /* ==========================================================
       FRANÇAIS
       ========================================================== */
    fr: {
      /* --- общее: шапка, подвал --- */
      'skip': 'Aller au contenu',
      'nav.aria': 'Navigation principale',
      'nav.logo': 'Garbage of Paris — accueil',
      'nav.menu': 'menu',
      'nav.close': 'fermer ×',
      'nav.home': 'accueil',
      'nav.gallery': 'galerie',
      'nav.archive': 'archives',
      'nav.visitors': 'vos trouvailles',
      'nav.curious': 'curieux',
      'nav.manifesto': 'manifeste',
      'nav.about': 'à propos',
      'lang.aria': 'Langue',
      'subnav.aria': 'Dans cette rubrique',
      'menu.open': 'Ouvrir le menu',
      'menu.close': 'Fermer le menu',
      'footer.aria': 'Navigation du pied de page',
      'footer.pos': 'n., de Paris',
      'footer.struck': 'Ce dont personne ne veut.',
      'footer.hand': 'une sociologie visuelle du quotidien. Paris, 2022 — la collecte continue.',
      'footer.copy': '© Garbage of Paris. Photos : Snezhana et ses proches.',
      'top.aria': 'Retour en haut',
      'top': '↑ haut',

      /* --- главная --- */
      'index.title': 'Garbage of Paris — une sociologie visuelle des déchets',
      'index.desc': 'Garbage of Paris est un projet de sociologie visuelle sur les déchets, les traces urbaines et le quotidien à Paris. Photos de Snezhana.',
      'index.kicker': 'dictionnaire de la rue · Paris, 2022 —',
      'index.pos': 'n. angl., indénombrable',
      'index.pron': '/ˈɡɑːr.bɪdʒ/ &nbsp;·&nbsp; en français : <i>ordures, déchets, poubelle</i>',
      'index.sense': '1. Déchets ; choses que l’on jette.',
      'index.correction': 'l’intime rendu public,<br>le dedans mis dehors',
      'index.lede': 'Garbage of Paris est une sociologie visuelle des déchets, des traces et de la vie urbaine. Sacs, poubelles, taches, objets, signes — photographiés là où on les a laissés.',
      'index.evidence': 'voir les preuves →',
      'index.read': 'lire le manifeste',
      'index.usage.no': '§ 01 — usage',
      'index.usage.h': 'à propos du projet <span class="pos">loc.</span>',
      'index.usage.lead': 'Je m’appelle Snezhana. Ou Jane. Comme vous voulez. Je suis sociologue et je photographie des déchets.',
      'index.usage.p1': 'Voici donc Garbage of Paris. Sacs, poubelles, taches, objets, signes. L’intime rendu public. Le dedans mis dehors.',
      'index.usage.p2': 'L’interprétation est laissée à chacun.',
      'index.usage.note': '« Le déchet constitue un objet de contemplation idéal. »',
      'index.receipt.aria': 'L’archive en chiffres',
      'index.receipt.sub': 'inventaire · rue de partout',
      'index.receipt.photos': 'photos',
      'index.receipt.places': 'lieux',
      'index.receipt.cats': 'catégories',
      'index.receipt.latest': 'dernière trouvaille',
      'index.receipt.thanks': 'merci · ni repris · ni échangé',
      'index.latest.no': '§ 02 — nouveautés',
      'index.latest.h': 'trouvailles fraîches <span class="pos">n. f. pl.</span>',
      'index.latest.all': 'les voir toutes →',
      'index.card.gallery': 'Toutes les photos, à filtrer par année et par catégorie.',
      'index.card.archive': 'Chaque trouvaille, classée par année. Un dictionnaire de la rue.',
      'index.card.manifesto': 'Pour en savoir plus. En français, in English и по-русски.',
      'index.card.open': 'ouvrir →',
      'index.card.read': 'lire →',
      'index.card.exhibitions': 'Une proposition d’exposition photographique à Paris, pour les lieux et les commissaires.',
      'index.hero.caption': 'laissé devant la porte, Paris',

      /* --- галерея --- */
      'gallery.title': 'Galerie — Garbage of Paris',
      'gallery.desc': 'Galerie de photos des déchets, des traces urbaines et des objets du quotidien à Paris.',
      'gallery.kicker': '§ 03 · photographies',
      'gallery.h1': 'galerie <span class="pos">n. f.</span>',
      'gallery.def': '<b>1.</b>Une collection d’observations urbaines, épinglées au mur.',
      'gallery.note': 'cliquez sur une photo pour la voir de plus près ↓',

      /* --- архив --- */
      'archive.title': 'Archives — Garbage of Paris',
      'archive.desc': 'Archives des observations urbaines, classées par année. Un dictionnaire des déchets, des traces et des objets de Paris.',
      'archive.kicker': '§ 04 · carnet de terrain',
      'archive.h1': 'archives <span class="pos">n. f. pl.</span>',
      'archive.def': '<b>1.</b>Toutes les observations, par ordre chronologique. Le déchet comme preuve. La ville comme document.',
      'archive.note': 'chaque trouvaille a un numéro, une date et un lieu',

      /* --- игра curious --- */
      'curious.title': 'Curieux — Garbage of Paris',
      'curious.desc': 'Sors des objets d’une poubelle parisienne interactive et découvre l’histoire des déchets : Eugène Poubelle, les chiffonniers, une colline faite de jarres et plus encore.',
      'curious.kicker': '§ 07 · pour les esprits curieux de tout âge',
      'curious.h1': 'curieux <span class="pos">adj.</span>',
      'curious.def': '<b>1.</b>Qui veut savoir ce qu’il y a à l’intérieur des choses. Surtout des poubelles.',
      'curious.note': 'touche la poubelle et sors-en quelque chose ↓',
      'curious.bin': 'Sortir quelque chose de la poubelle',
      'curious.count': '10 choses à l’intérieur. touche la poubelle !',
      'curious.intro.kicker': 'comment jouer',
      'curious.intro.word': 'fouiller <span class="pos">v.</span>',
      'curious.intro.text': 'Dix choses se cachent dans cette poubelle parisienne. Chacune raconte une histoire de déchets — de la Rome antique à aujourd’hui. Touche la poubelle, sors-les une par une et deviens un vrai <b>rudologue</b> (oui, ce mot existe : c’est quelqu’un qui étudie les déchets !).',
      'curious.intro.note': 'prêt ? touche la poubelle ←',
      'curious.timeline.no': '§ 07.2 — frise',
      'curious.timeline.h': 'à travers le temps <span class="pos">loc. adv.</span>',
      'curious.reset': 'tout remettre dans la poubelle ↺',
      'curious.hint': 'Tout ce que tu sors prend sa place dans l’histoire. Touche une trouvaille pour la relire.',
      'curious.sources.kicker': 'd’où ça vient',
      'curious.sources': 'Faits vérifiés dans des encyclopédies et des sources publiques, par exemple <a href="https://fr.wikipedia.org/wiki/Eug%C3%A8ne_Poubelle" target="_blank" rel="noopener">Eugène Poubelle</a>, <a href="https://fr.wikipedia.org/wiki/Monte_Testaccio" target="_blank" rel="noopener">Monte Testaccio</a>, <a href="https://fr.wikipedia.org/wiki/Chiffonnier" target="_blank" rel="noopener">Chiffonnier</a> et la Ville de Paris. Certaines vieilles histoires (comme celle du roi et de la boue puante) sont des légendes que les chroniqueurs aimaient raconter — nous le disons quand c’est le cas.',

      'dig.count.done': 'la poubelle est vide ! tu as trouvé les 10.',
      'dig.count': '{found} / {total} trouvées · encore {left} dedans. touche la poubelle !',
      'dig.find': 'trouvaille n° {n} sur {total}',
      'dig.done.kicker': 'la poubelle est vide',
      'dig.done.word': 'rudologue <span class="pos">n.</span>',
      'dig.done.text': 'Quelqu’un qui étudie les déchets pour comprendre comment vivent les gens. C’est toi, maintenant ! Tu connais une colline faite de jarres, un roi qui détestait la boue, un homme devenu poubelle et un tapis qui a un métier.',
      'dig.done.stamp': 'rudologue<br>certifié',
      'dig.done.note': 'la prochaine fois que tu passes devant une poubelle à Paris, regarde dedans. juste avec les yeux.',
      'dig.again': 'Relire : {word}',
      'dig.notyet': 'pas encore trouvé',
      'dig.reset.kicker': 'tout est rentré',
      'dig.reset.word': 'encore ! <span class="pos">adv.</span>',
      'dig.reset.text': 'Tout est de retour dans la poubelle. Touche-la pour recommencer à fouiller.',
      'dig.reset.note': 'prêt ? touche la poubelle',

      /* --- выставки (exhibitions.html) --- */
      'nav.exhibitions': 'expositions',
      'exh.title': 'Expositions — Garbage of Paris',
      'exh.desc': 'Une proposition d’exposition photographique à Paris : Garbage of Paris — Ce que la ville ne veut pas voir. Pour les lieux culturels indépendants, galeries, cafés associatifs, universités et médiathèques.',
      'exh.kicker': '§ 10 · pour les lieux et les commissaires',
      'exh.h1': 'expositions <span class="pos">n. f. pl.</span>',
      'exh.def': 'Une proposition d’exposition photographique à Paris.',
      'exh.note': 'une proposition ouverte ↓',
      'exh.working': 'titre provisoire',
      'exh.translation': '',
      'exh.epigraph': '« J’introduis dans une réalité polie et soigneusement lissée une parcelle du réel, de ce qu’il est convenu de cacher et d’éviter. »',
      'exh.epigraph.src': 'extrait du manifeste →',
      'exh.idea.no': '§ 10.1 — l’idée',
      'exh.idea.h': 'l’idée <span class="pos">n. f.</span>',
      'exh.idea.p1': 'Garbage of Paris est un projet photographique indépendant, commencé en 2022. Il circule entre la sociologie visuelle, l’ethnographie urbaine et l’art contemporain, sans appartenir tout à fait à l’un d’eux.',
      'exh.idea.p2': 'Je photographie ce que l’on abandonne dans les rues de Paris : sacs et poubelles, meubles, nourriture, inscriptions, une chaussure seule. Chaque image porte une date et un lieu. Ensemble, elles forment une archive du quotidien — de la part que l’on préfère garder hors de vue.',
      'exh.idea.p3': 'L’exposition porte sur les frontières que l’on trace sans y penser : entre le beau et le repoussant, le privé et le public, le visible et l’invisible, ce qui a encore de la valeur et ce qui n’en a plus.',
      'exh.idea.p4': 'Ce n’est pas une campagne écologique. Les déchets posent aussi une question environnementale — le site y consacre une page —, mais l’exposition part d’ailleurs : de notre regard sur les rues ordinaires, et de ce que la ville a cessé de voir.',
      'exh.sel.no': '§ 10.2 — une sélection',
      'exh.sel.h': 'une première sélection <span class="pos">n. f.</span>',
      'exh.sel.all': 'toute l’archive →',
      'exh.sel.intro': 'Neuf photographies de l’archive, réunies en trois thèmes. C’est une première proposition, pas un accrochage définitif : elle peut évoluer selon le lieu.',
      'exh.ch1.h': 'le privé, sur le trottoir',
      'exh.ch1.t': 'Matelas, chaises, pain, chaussures. Des objets de l’intérieur de nos maisons échouent sur le trottoir, encore marqués par ceux qui s’en servaient.',
      'exh.ch2.h': 'beau / repoussant',
      'exh.ch2.t': 'Un parapluie rouge, des boîtes de pop-corn rayées, des cagettes empilées en muraille. Un déchet peut être coloré, équilibré, presque élégant. Où commence alors le dégoût ?',
      'exh.ch3.h': 'ce qu’on ne voit plus',
      'exh.ch3.t': 'On passe, on regarde son téléphone, on porte ses courses. Les déchets sont là, sous nos yeux, et personne ne les voit.',
      'exh.fmt.no': '§ 10.3 — formats',
      'exh.fmt.h': 'formats possibles <span class="pos">n. m. pl.</span>',
      'exh.fmt.intro': 'Tout est à discuter et dépend du lieu. Rien n’est encore fixé.',
      'exh.fmt.fiche': 'fiche projet',
      'exh.fmt.1': 'une exposition temporaire de photographies de l’archive ;',
      'exh.fmt.2': 'entrée libre ;',
      'exh.fmt.3': 'de préférence un partenariat non commercial, sans location de l’espace ;',
      'exh.fmt.4': 'le nombre et le format des tirages, la durée et l’accrochage s’adaptent au lieu ;',
      'exh.fmt.5': 'ouvert aux structures culturelles, artistiques, éducatives et associatives.',
      'exh.fmt.extra': 'possible aussi : dans les médiathèques, les écoles ou pour les familles, les pages interactives du site — l’histoire des déchets et ce qu’ils nous coûtent — peuvent accompagner la visite.',
      'exh.fmt.stamp': 'à discuter',
      'exh.inv.no': '§ 10.4 — une invitation',
      'exh.inv.h': 'une invitation <span class="pos">n. f.</span>',
      'exh.inv.p1': 'Je cherche à Paris des lieux qui auraient envie de montrer ce travail : espaces culturels indépendants, cafés associatifs, galeries, universités, bibliothèques et médiathèques.',
      'exh.inv.p2': 'Si vous avez un mur, un couloir ou une vitrine à prêter pour un temps, je serai heureuse d’en parler avec vous.',
      'exh.contact.kicker': 'contact',
      'exh.contact.text': 'Le plus simple est de m’écrire sur Instagram ou sur Telegram. Présentez-moi votre lieu en quelques mots, et nous verrons ensemble ce qui est possible.',
      'exh.contact.credit': 'Photographies : Snezhana et ses proches.',

      /* --- экология (ecology.html) --- */
      'nav.ecology': 'écologie',
      'index.card.ecology': 'Combien on consomme, combien on jette : l’addition que paie la planète.',
      'index.eco.kicker': '§ 09 · écologie',
      'index.eco.word': 'l’addition <span class="pos">n. f.</span>',
      'index.eco.lead': 'depuis que tu as ouvert cette page, la France a jeté',
      'index.eco.text': 'de déchets ménagers. Chaque jour, chacun de nous jette l’équivalent de sept baguettes. Qui paie l’addition ?',
      'index.eco.link': 'voir l’addition →',
      'eco.title': 'Écologie — Garbage of Paris',
      'eco.desc': 'Combien achetons-nous et jetons-nous ? Un compteur en direct, le ticket d’un an de déchets, un quiz et ce que l’on peut faire : le côté écologique de Garbage of Paris.',
      'eco.kicker': '§ 09 · écologie',
      'eco.h1': 'l’addition <span class="pos">n. f.</span>',
      'eco.def': 'La note que l’on reçoit à la fin d’un repas.',
      'eco.correction': 'ce que la planète paie pour tout ce que nous jetons',
      'eco.note': 'combien, exactement ? comptons ↓',
      'eco.live.kicker': 'en direct · France',
      'eco.live.lead': 'Depuis que tu as ouvert cette page, la France a jeté',
      'eco.live.sub': 'de déchets ménagers. Le poids de',
      'eco.live.baguettes': 'baguettes.',
      'eco.live.note': 'La France collecte environ 41 millions de tonnes de déchets ménagers par an (2021) — environ 1,3 tonne chaque seconde. Chaque année, c’est à peu près 4 000 tours Eiffel de déchets.',
      'eco.receipt.no': '§ 09.1 — le ticket',
      'eco.receipt.h': 'une personne, un an <span class="pos">loc.</span>',
      'eco.receipt.intro': 'Voici la note moyenne de déchets d’une personne en France. Choisis une période et regarde-la grandir.',
      'eco.periods.aria': 'Période',
      'eco.period.day': 'un jour',
      'eco.period.week': 'une semaine',
      'eco.period.year': 'un an',
      'eco.period.life': 'une vie',
      'eco.receipt.compare': 'en baguettes de 250 g :',
      'eco.r.sub': 'note de déchets · 1 personne ·',
      'eco.r.total': 'total jeté',
      'eco.r.paidby': 'payé par',
      'eco.r.planet': 'la planète',
      'eco.r.thanks': 'ni repris · ni échangé · pas de planète B',
      'eco.r.stamp': 'impayé !',
      'eco.receipt.src': 'Sources : ADEME / Insee (déchets ménagers, 2021), ADEME (gaspillage alimentaire à la maison, 2016), Refashion (vêtements, 2023), Global E-waste Monitor 2024 (moyenne mondiale, données 2022).',
      'eco.r.household': 'déchets ménagers',
      'eco.r.blackbin': 'dont la poubelle ordinaire',
      'eco.r.food': 'nourriture jetée à la maison',
      'eco.r.packed': 'dont encore emballée',
      'eco.r.clothes': 'vêtements neufs achetés',
      'eco.r.ewaste': 'électronique usagée (moy. mondiale)',
      'eco.r.kg': 'kg',
      'eco.r.pcs': 'pièces',
      'eco.r.baguettes': '= {n} baguettes',
      'eco.r.period.day': 'un jour',
      'eco.r.period.week': 'une semaine',
      'eco.r.period.year': 'un an',
      'eco.r.period.life': 'une vie (80 ans)',
      'eco.quiz.no': '§ 09.2 — devine !',
      'eco.quiz.h': 'devine le chiffre <span class="pos">loc. v.</span>',
      'eco.quiz.intro': 'Dix questions sur ce que nous achetons et jetons. Choisis une réponse — la carte se retourne et raconte la vraie histoire.',
      'eco.quiz.options': 'Réponses possibles',
      'eco.quiz.right': 'bravo ! c’est ça.',
      'eco.quiz.wrong': 'presque ! la réponse est…',
      'eco.quiz.source': 'source',
      'eco.quiz.again': 'réessayer ↺',
      'eco.quiz.start': '{total} cartes. à toi !',
      'eco.quiz.score': '{right} bonnes réponses sur {done} · {total} cartes',
      'eco.r5.no': '§ 09.3 — que faire ?',
      'eco.r5.h': 'les cinq R <span class="pos">n. m. pl.</span>',
      'eco.r5.origin': 'Cinq verbes qui commencent tous par <span class="r">R</span> : la règle zéro déchet rendue célèbre par Bea Johnson dans son livre <i>Zéro déchet</i>.',
      'eco.r5.intro': 'Le déchet le plus facile à gérer, c’est celui qui n’existe pas. Coche ce que tu promets d’essayer — ta liste reste dans ce navigateur.',
      'eco.r5.refuse': '<span class="r">r</span>efuser',
      'eco.r5.refuse.t': '— dire non aux cadeaux publicitaires, prospectus et sacs plastique. Un autocollant « Stop Pub » sur la boîte aux lettres, ça marche.',
      'eco.r5.reduce': '<span class="r">r</span>éduire',
      'eco.r5.reduce.t': '— acheter moins et en vrac. Apporter son sac, sa gourde et sa boîte.',
      'eco.r5.reuse': '<span class="r">r</span>éutiliser',
      'eco.r5.reuse.t': '— réparer, échanger, emprunter, acheter d’occasion. Paris a des ressourceries qui donnent une nouvelle vie aux objets.',
      'eco.r5.recycle': '<span class="r">r</span>ecycler',
      'eco.r5.recycle.t': '— emballages et papiers dans le bac à couvercle jaune, le verre dans les bacs à verre. Chaque bouteille peut redevenir une bouteille.',
      'eco.r5.rot': '<span class="r">r</span>endre à la terre',
      'eco.r5.rot.t': '— composter : les restes de repas vont dans le bac marron ou au compost, pas à l’incinérateur.',
      'eco.r5.count': '{n} / {total} promesses',
      'eco.r5.stamp': 'promesse<br>faite !',
      'eco.stmt.no': '§ 09.4 — note d’intention',
      'eco.stmt.h': 'pourquoi regarder les déchets ? <span class="pos">loc.</span>',
      'eco.stmt.p1': 'Garbage of Paris est né d’une habitude de sociologue : regarder par terre. Mais chaque photo de cette archive est aussi une ligne de l’addition ci-dessus : un canapé dont personne n’a voulu, les bouteilles d’un vendredi soir, une chaussure seule.',
      'eco.stmt.p2': 'Les rues de Paris montrent ce que nous consommons — et à quelle vitesse nous nous en débarrassons. Ces images ne font la morale à personne. Elles invitent à regarder ce que l’on préfère ne pas voir, car regarder est le premier pas pour jeter moins.',
      'eco.stmt.note': 'l’intime rendu public — et l’addition rendue visible',
      'eco.stmt.gallery': 'voir les photos →',
      'eco.stmt.curious': 'fouiller la poubelle de l’histoire',
      'eco.src.kicker': 'd’où viennent ces chiffres',
      'eco.src.ademe': 'déchets ménagers et assimilés en France, 2021',
      'eco.src.food': 'le gaspillage alimentaire à la maison',
      'eco.src.paris': 'que deviennent les déchets non triés (2024)',
      'eco.src.glass': 'le verre',
      'eco.src.butts': 'les mégots',
      'eco.src.citeo': 'recyclage des emballages ménagers, 2023',
      'eco.src.refashion': 'baromètre des ventes de vêtements',
      'eco.src.eiffel': 'tour Eiffel : 10 100 tonnes',


      /* --- манифест (сам текст — в manifesto.html) --- */
      'manifesto.title': 'Manifeste — Garbage of Paris',
      'manifesto.desc': 'Le déchet comme objet culturel. Un manifeste sur les déchets, les traces urbaines et la culture matérielle à Paris.',
      'manifesto.kicker': '§ 05 · position',
      'manifesto.h1': 'manifeste <span class="pos">n. m.</span>',
      'manifesto.def': 'Déclaration publique d’intentions et de principes.',
      'manifesto.correction': 'plutôt une moquerie du genre',

      /* --- обо мне --- */
      'about.title': 'À propos — Garbage of Paris',
      'about.desc': 'À propos de Garbage of Paris — un projet de sociologie visuelle de Snezhana (Jane) sur les déchets, les traces et le quotidien à Paris.',
      'about.kicker': '§ 06 · qui et pourquoi',
      'about.h1': 'à propos <span class="pos">loc. adv.</span>',
      'about.def': '<b>1.</b>Une sociologue, l’appareil photo d’un téléphone et les rues de Paris.',
      'about.note': 'coucou ! c’est moi →',
      'about.card.name': 'nom',
      'about.card.name.v': 'Snezhana (ou Jane)',
      'about.photo.caption': 'c’est moi',
      'about.card.role': 'rôle',
      'about.card.role.v': 'étudiante en sociologie, photographe de déchets, observatrice',
      'about.card.based': 'basée à',
      'about.card.based.v': 'Paris',
      'about.h.who': '<span>1.</span> qui suis-je ?',
      'about.who.1': 'Je m’appelle Snezhana. Ou Jane. Comme vous voulez. Je suis sociologue, je vis à Paris et je photographie des déchets.',
      'about.who.2': 'Je me demandais simplement… Qu’est-ce que les gens jettent ? Et qu’est-ce que cela dit de nous ?',
      'about.h.project': '<span>2.</span> le projet',
      'about.project.1': 'Garbage of Paris a commencé en 2022 comme une pratique d’observation personnelle, avant de devenir une archive publique. Je ne suis pas photographe professionnelle et je ne cherche pas la perfection.',
      'about.project.2': 'Ce qui m’intéresse vraiment, c’est la façon dont les choses que nous jetons deviennent une part invisible de notre quotidien.',
      'about.project.3': 'Le projet se situe entre la sociologie visuelle, l’ethnographie urbaine et ce que certains appelleraient une pratique d’art contemporain — même si je ne tiens à aucune de ces catégories. Les photos existent. Vous pouvez les regarder, ou pas.',
      'about.h.method': '<span>3.</span> la méthode',
      'about.method.1': 'J’ai toujours regardé vers le haut, dans tous les sens du terme. Mais un jour, quelque chose s’est passé, et j’ai baissé les yeux. Désormais, dès que je remarque des déchets, je les prends aussitôt en photo.',
      'about.method.2': 'Chaque photo de cette archive a une date et un lieu, parce que le lieu et le moment comptent. Un déchet est toujours unique. Aussi unique que chaque promenade.',
      'about.h.not': '<span>4.</span> ce que ce n’est pas',
      'about.not.1': 'Ce n’est pas un projet sérieux ni rigoureux sur le plan méthodologique. J’écris déjà des travaux de recherche et j’adore la sociologie. C’est peut-être plutôt un exercice d’observation ? Mes amis et ma famille m’envoient déjà des photos de poubelles — que me faut-il de plus pour être heureuse ?',
      'about.quote': '« Comme les gens, les déchets aiment rester près d’autres déchets. »',
      'about.read': 'lire le manifeste',
      'about.gallery': 'voir la galerie →',

      /* --- 404 --- */
      '404.title': 'Introuvable — Garbage of Paris',
      '404.desc': 'Cette page a été jetée.',
      '404.kicker': 'erreur 404 · page introuvable',
      '404.h1': 'cette page <span class="pos">n. f.</span>',
      '404.sense': '1. Un document qui existe à cette adresse.',
      '404.correction': 'jetée. la poubelle est vide.',
      '404.home': 'retour à l’accueil',
      '404.gallery': 'voir la galerie →',

      /* --- ваши находки (visitors.html) --- */
      'visitors.title': 'Vos trouvailles — Garbage of Paris',
      'visitors.desc': 'Des déchets repérés par les visiteurs de Garbage of Paris. Vous avez vu quelque chose dans les rues de Paris ? Envoyez votre photo.',
      'visitors.kicker': '§ 08 · de la part des lecteurs',
      'visitors.h1': 'vos trouvailles <span class="pos">n. f. pl.</span>',
      'visitors.def': '<b>1.</b>Des déchets repérés par d’autres yeux. Envoyés via ce site.',
      'visitors.note': 'vu une belle poubelle ? envoyez-la ↓',
      'visitors.form.h': 'envoyer une trouvaille <span class="pos">loc. v.</span>',
      'visitors.closed': 'La boîte aux trouvailles ouvre très bientôt. Revenez dans quelques jours !',
      'visitors.f.name': 'votre nom ou pseudo',
      'visitors.f.optional': 'facultatif',
      'visitors.f.place': 'où à Paris',
      'visitors.f.place.hint': 'un quartier, une rue, une station de métro',
      'visitors.f.caption': 'légende',
      'visitors.f.caption.hint': 'une phrase ou deux, dans la langue de votre choix',
      'visitors.f.consent': 'J’ai pris cette photo moi-même et je suis d’accord pour qu’elle apparaisse sur Garbage of Paris.',
      'visitors.send': 'envoyer la trouvaille →',
      'visitors.send.hint': 'Snezhana regarde chaque photo avant de l’accrocher au mur. Les données de localisation sont retirées du fichier.',
      'visitors.wall.no': '§ 08.2 — le mur',
      'visitors.wall.h': 'envoyé par vous <span class="pos">loc. part.</span>',

      /* --- галерея зрителей: строки из скриптов --- */
      'vis.processing': 'traitement de la photo…',
      'vis.drop': 'choisir une photo',
      'vis.drop.hint': 'ou faites-la glisser ici · JPG, PNG, WebP · directement depuis la galerie du téléphone, ça marche aussi',
      'vis.drop.done': 'photo choisie ✓',
      'vis.drop.replace': '{file} · touchez pour la remplacer',
      'vis.file.info': '{w}×{h} px · {kb} Ko · données de localisation retirées',
      'vis.err.decode': 'Votre navigateur n’a pas pu ouvrir ce fichier. Si c’est une photo HEIC d’iPhone, choisissez-la depuis l’app Photos du téléphone (elle deviendra un JPEG) ou enregistrez-la en JPEG.',
      'vis.err.nophoto': 'Choisissez d’abord une photo.',
      'vis.err.consent': 'Cochez la case : la photo est à vous et peut apparaître sur le site.',
      'vis.sending': 'envoi…',
      'vis.thanks': 'Merci ! Votre trouvaille est dans la file d’attente. Elle apparaîtra sur le mur dès que Snezhana l’aura vue.',
      'vis.err.send': 'Un problème est survenu, la photo n’a pas été envoyée. Réessayez un peu plus tard.',
      'vis.err.full': 'La file d’attente est pleine pour le moment — Snezhana a beaucoup à regarder. Réessayez dans quelques jours.',
      'vis.loading': 'chargement…',
      'vis.empty': 'Rien au mur pour l’instant. Envoyez la première trouvaille !',
      'vis.err.wall': 'Impossible de charger les photos. Réessayez plus tard.',
      'vis.retry': 'réessayer ↺',
      'vis.open': 'Ouvrir la photo',
      'vis.alt': 'Une photo envoyée par un visiteur',
      'vis.by': 'photo : {name}',

      /* --- строки из скриптов --- */
      'lb.aria': 'Visionneuse de photos',
      'lb.close.aria': 'Fermer',
      'lb.close': 'fermer ×',
      'lb.prev.aria': 'Photo précédente',
      'lb.prev': '← préc.',
      'lb.next.aria': 'Photo suivante',
      'lb.next': 'suiv. →',
      'photo.open': 'Ouvrir la photo : {title}',
      'filter.year.aria': 'Filtrer par année',
      'filter.year': 'année :',
      'filter.year.all': 'toutes',
      'filter.cat.aria': 'Filtrer par catégorie',
      'filter.cat': 'quoi :',
      'filter.cat.all': 'tout',
      'finds': { one: '{n} trouvaille', other: '{n} trouvailles' },
      'gallery.empty': 'Rien ici. Même les poubelles sont vides.',
      'archive.pos': 'n., {cat}',
      'splash.kicker': 'dictionnaire de la rue',
      'splash.struck': 'déchets ; ordures',

      'cat.bins': 'poubelles',
      'cat.streets': 'rues',
      'cat.leftovers': 'restes',
      'cat.signs': 'signes',
      'cat.objects': 'objets',
      'cat.accidents': 'accidents',
      'cat.traces': 'traces'
    },


    /* ==========================================================
       РУССКИЙ
       ========================================================== */
    ru: {
      /* --- общее: шапка, подвал --- */
      'skip': 'Перейти к содержанию',
      'nav.aria': 'Главное меню',
      'nav.logo': 'Garbage of Paris — на главную',
      'nav.menu': 'меню',
      'nav.close': 'закрыть ×',
      'nav.home': 'главная',
      'nav.gallery': 'галерея',
      'nav.archive': 'архив',
      'nav.visitors': 'ваши находки',
      'nav.curious': 'любопытное',
      'nav.manifesto': 'манифест',
      'nav.about': 'обо мне',
      'lang.aria': 'Язык',
      'subnav.aria': 'В этом разделе',
      'menu.open': 'Открыть меню',
      'menu.close': 'Закрыть меню',
      'footer.aria': 'Меню в подвале сайта',
      'footer.pos': 'сущ., парижский',
      'footer.struck': 'То, что никому не нужно.',
      'footer.hand': 'визуальная социология повседневности. Париж, 2022 — сбор продолжается.',
      'footer.copy': '© Garbage of Paris. Фото: Снежана и близкие люди.',
      'top.aria': 'Наверх',
      'top': '↑ наверх',

      /* --- главная --- */
      'index.title': 'Garbage of Paris — визуальная социология мусора',
      'index.desc': 'Garbage of Paris — проект визуальной социологии о мусоре, городских следах и повседневной жизни Парижа. Фото: Снежана.',
      'index.kicker': 'словарь улицы · Париж, 2022 —',
      'index.pos': 'англ. сущ., неисч.',
      'index.pron': '/ˈɡɑːr.bɪdʒ/ &nbsp;·&nbsp; по-русски: <i>мусор, отбросы, помойка</i>',
      'index.sense': '1. Отходы; то, что выбрасывают.',
      'index.correction': 'личное, ставшее публичным,<br>внутреннее, вынесенное наружу',
      'index.lede': 'Garbage of Paris — визуальная социология мусора, следов и городской жизни. Пакеты, урны, пятна, вещи, знаки — сфотографированные там, где их оставили.',
      'index.evidence': 'смотреть улики →',
      'index.read': 'читать манифест',
      'index.signature': 'Снежана',
      'index.usage.no': '§ 01 — употребление',
      'index.usage.h': 'о проекте <span class="pos">словосоч.</span>',
      'index.usage.lead': 'Меня зовут Снежана. Я социолог и фотографирую мусор.',
      'index.usage.p1': 'Итак, это Garbage of Paris. Пакеты, урны, пятна, вещи, знаки. Личное, ставшее публичным. Внутреннее, вынесенное наружу.',
      'index.usage.p2': 'Интерпретации остаются за зрителем.',
      'index.usage.note': '«Мусор — идеальный объект для созерцания».',
      'index.receipt.aria': 'Архив в цифрах',
      'index.receipt.sub': 'инвентаризация · rue de partout',
      'index.receipt.photos': 'фотографий',
      'index.receipt.places': 'мест',
      'index.receipt.cats': 'категорий',
      'index.receipt.latest': 'последняя находка',
      'index.receipt.thanks': 'merci · обмену и возврату не подлежит',
      'index.latest.no': '§ 02 — свежее',
      'index.latest.h': 'свежие находки <span class="pos">сущ., мн.</span>',
      'index.latest.all': 'смотреть все →',
      'index.card.gallery': 'Все фотографии с фильтром по году и категории.',
      'index.card.archive': 'Все находки по годам. Словарь улицы.',
      'index.card.manifesto': 'Если хочется узнать больше. По-русски, in English et en français.',
      'index.card.open': 'открыть →',
      'index.card.read': 'читать →',
      'index.card.exhibitions': 'Предложение фотовыставки в Париже — для площадок и кураторов.',
      'index.hero.caption': 'оставлено у двери, Париж',

      /* --- галерея --- */
      'gallery.title': 'Галерея — Garbage of Paris',
      'gallery.desc': 'Галерея фотографий мусора, городских следов и повседневных вещей Парижа.',
      'gallery.kicker': '§ 03 · фотографии',
      'gallery.h1': 'галерея <span class="pos">ж.</span>',
      'gallery.def': '<b>1.</b>Коллекция городских наблюдений, приколотых к стене.',
      'gallery.note': 'нажмите на фото, чтобы рассмотреть поближе ↓',

      /* --- архив --- */
      'archive.title': 'Архив — Garbage of Paris',
      'archive.desc': 'Архив городских наблюдений по годам. Словарь мусора, следов и вещей Парижа.',
      'archive.kicker': '§ 04 · полевой дневник',
      'archive.h1': 'архив <span class="pos">м.</span>',
      'archive.def': '<b>1.</b>Все наблюдения в хронологическом порядке. Мусор как улика. Город как документ.',
      'archive.note': 'у каждой находки есть номер, дата и место',

      /* --- игра curious --- */
      'curious.title': 'Любопытное — Garbage of Paris',
      'curious.desc': 'Доставай вещи из интерактивной парижской урны и узнавай историю мусора: Эжен Пубель, тряпичники, холм из кувшинов и многое другое.',
      'curious.kicker': '§ 07 · для любопытных любого возраста',
      'curious.h1': 'любопытное <span class="pos">прил.</span>',
      'curious.def': '<b>1.</b>То, от чего хочется узнать, что внутри. Особенно внутри урны.',
      'curious.note': 'нажми на урну и достань что-нибудь ↓',
      'curious.bin': 'Достать что-нибудь из урны',
      'curious.count': 'внутри 10 вещей. нажми на урну!',
      'curious.intro.kicker': 'как играть',
      'curious.intro.word': 'рыться <span class="pos">гл.</span>',
      'curious.intro.text': 'В этой парижской урне спрятались десять вещей. У каждой есть своя история про мусор — от Древнего Рима до наших дней. Нажимай на урну, доставай их по одной и стань настоящим <b>гарбологом</b> (да, такое слово правда есть: так называют человека, который изучает мусор!).',
      'curious.intro.note': 'поехали? нажми на урну ←',
      'curious.timeline.no': '§ 07.2 — хронология',
      'curious.timeline.h': 'сквозь время <span class="pos">нареч. оборот</span>',
      'curious.reset': 'сложить всё обратно в урну ↺',
      'curious.hint': 'Всё, что ты достаёшь, встаёт на своё место в истории. Нажми на находку, чтобы прочитать о ней снова.',
      'curious.sources.kicker': 'откуда это всё',
      'curious.sources': 'Факты сверены с энциклопедиями и открытыми источниками, например: <a href="https://en.wikipedia.org/wiki/Eug%C3%A8ne_Poubelle" target="_blank" rel="noopener">Эжен Пубель</a>, <a href="https://en.wikipedia.org/wiki/Monte_Testaccio" target="_blank" rel="noopener">Монте-Тестаччо</a>, <a href="https://fr.wikipedia.org/wiki/Chiffonnier" target="_blank" rel="noopener">тряпичники (chiffonniers)</a> и мэрия Парижа. Некоторые старые истории (например, про короля и вонючую грязь) — легенды, которые любили пересказывать летописцы. Мы всегда предупреждаем, когда это так.',

      'dig.count.done': 'урна пуста! все 10 вещей найдены.',
      'dig.count': 'найдено {found} из {total} · внутри ещё {left}. нажми на урну!',
      'dig.find': 'находка № {n} из {total}',
      'dig.done.kicker': 'урна пуста',
      'dig.done.word': 'гарболог <span class="pos">м.</span>',
      'dig.done.text': 'Человек, который изучает мусор, чтобы понять, как живут люди. Теперь это ты! Ты знаешь про холм из кувшинов, короля, который терпеть не мог грязь, человека, который стал урной, и коврик, у которого есть работа.',
      'dig.done.stamp': 'дипломированный<br>гарболог',
      'dig.done.note': 'в следующий раз, проходя мимо урны в Париже, загляни внутрь. только глазами.',
      'dig.again': 'Прочитать снова: {word}',
      'dig.notyet': 'ещё не найдено',
      'dig.reset.kicker': 'всё снова внутри',
      'dig.reset.word': 'ещё раз! <span class="pos">нареч.</span>',
      'dig.reset.text': 'Всё снова лежит в урне. Нажми на неё, чтобы начать сначала.',
      'dig.reset.note': 'поехали? нажми на урну',

      /* --- выставки (exhibitions.html) --- */
      'nav.exhibitions': 'выставки',
      'exh.title': 'Выставки — Garbage of Paris',
      'exh.desc': 'Предложение фотовыставки в Париже: Garbage of Paris — Ce que la ville ne veut pas voir. Для независимых культурных пространств, галерей, ассоциативных кафе, университетов и медиатек.',
      'exh.kicker': '§ 10 · для площадок и кураторов',
      'exh.h1': 'выставки <span class="pos">сущ., мн. ч.</span>',
      'exh.def': 'Предложение провести фотовыставку в Париже.',
      'exh.note': 'открытое предложение ↓',
      'exh.working': 'рабочее название',
      'exh.translation': 'То, чего город не хочет видеть',
      'exh.epigraph': '«Я вношу в отполированную реальность частицу настоящего, того, что принято скрывать и чего принято избегать».',
      'exh.epigraph.src': 'из манифеста →',
      'exh.idea.no': '§ 10.1 — идея',
      'exh.idea.h': 'идея <span class="pos">сущ., ж. р.</span>',
      'exh.idea.p1': 'Garbage of Paris — независимый фотопроект, который я веду с 2022 года. Он существует на стыке визуальной социологии, городской этнографии и современного искусства, не принадлежа целиком ни одной из них.',
      'exh.idea.p2': 'Я фотографирую то, что люди оставляют на улицах Парижа: пакеты и баки, мебель, еду, надписи, одинокий ботинок. У каждого снимка есть дата и место. Вместе они складываются в архив повседневности — той её части, которую принято не замечать.',
      'exh.idea.p3': 'Выставка — о границах, которые мы проводим не задумываясь: между красивым и отталкивающим, частным и публичным, заметным и незаметным, ценным и ненужным.',
      'exh.idea.p4': 'Это не экологическая кампания. У мусора есть и экологическая сторона — ей на сайте посвящена отдельная страница, — но выставка начинается с другого: с того, как мы смотрим на обычные улицы, и с того, что город перестал видеть.',
      'exh.sel.no': '§ 10.2 — подборка',
      'exh.sel.h': 'первая подборка <span class="pos">сущ., ж. р.</span>',
      'exh.sel.all': 'весь архив →',
      'exh.sel.intro': 'Девять фотографий из архива в трёх темах. Это первый вариант, а не окончательная экспозиция: подборка может меняться под площадку.',
      'exh.ch1.h': 'частное на тротуаре',
      'exh.ch1.t': 'Матрасы, стулья, хлеб, обувь. Вещи из наших домов оказываются на тротуаре и ещё хранят следы своих хозяев.',
      'exh.ch2.h': 'красивое / отталкивающее',
      'exh.ch2.t': 'Красный зонт, полосатые коробки из-под попкорна, ящики, сложенные в стену. Мусор бывает ярким, продуманным, почти изящным. Где же тогда начинается отвращение?',
      'exh.ch3.h': 'то, чего мы больше не видим',
      'exh.ch3.t': 'Люди идут мимо, смотрят в телефон, несут покупки. Мусор прямо перед глазами — и его никто не видит.',
      'exh.fmt.no': '§ 10.3 — форматы',
      'exh.fmt.h': 'возможные форматы <span class="pos">сущ., мн. ч.</span>',
      'exh.fmt.intro': 'Всё обсуждается и зависит от площадки. Пока ничего не решено.',
      'exh.fmt.fiche': 'карточка проекта',
      'exh.fmt.1': 'временная выставка фотографий из архива;',
      'exh.fmt.2': 'вход свободный;',
      'exh.fmt.3': 'желательно некоммерческое партнёрство, без аренды пространства;',
      'exh.fmt.4': 'число и размер отпечатков, срок и развеска подстраиваются под площадку;',
      'exh.fmt.5': 'открыто для культурных, художественных, образовательных и общественных организаций.',
      'exh.fmt.extra': 'можно и так: в медиатеке, школе или для семей выставку дополнят интерактивные страницы сайта — об истории мусора и о том, во что он нам обходится.',
      'exh.fmt.stamp': 'обсуждается',
      'exh.inv.no': '§ 10.4 — приглашение',
      'exh.inv.h': 'приглашение <span class="pos">сущ., ср. р.</span>',
      'exh.inv.p1': 'Я ищу в Париже места, где эту работу захотели бы показать: независимые культурные пространства, ассоциативные кафе, галереи, университеты, библиотеки и медиатеки.',
      'exh.inv.p2': 'Если у вас найдётся стена, коридор или витрина на какое-то время — буду рада поговорить.',
      'exh.contact.kicker': 'контакт',
      'exh.contact.text': 'Проще всего написать мне в Instagram или Telegram. Расскажите в двух словах о вашем месте — и вместе посмотрим, что можно сделать.',
      'exh.contact.credit': 'Фото: Снежана и близкие люди.',

      /* --- экология (ecology.html) --- */
      'nav.ecology': 'экология',
      'index.card.ecology': 'Сколько мы покупаем и выбрасываем: счёт, который оплачивает планета.',
      'index.eco.kicker': '§ 09 · экология',
      'index.eco.word': 'счёт <span class="pos">сущ., м. р.</span>',
      'index.eco.lead': 'пока открыта эта страница, Франция выбросила',
      'index.eco.text': 'бытового мусора. Каждый день каждый из нас выбрасывает столько, сколько весят семь багетов. Кто оплатит счёт?',
      'index.eco.link': 'посмотреть счёт →',
      'eco.title': 'Экология — Garbage of Paris',
      'eco.desc': 'Сколько мы покупаем и выбрасываем? Живой счётчик, чек за год мусора, викторина и то, что можно сделать: экологическая сторона Garbage of Paris.',
      'eco.kicker': '§ 09 · экология',
      'eco.h1': 'счёт <span class="pos">сущ., м. р.</span>',
      'eco.def': 'Бумажка, которую приносят в конце обеда.',
      'eco.correction': 'то, что планета платит за всё, что мы выбрасываем',
      'eco.note': 'сколько именно? давай посчитаем ↓',
      'eco.live.kicker': 'прямо сейчас · Франция',
      'eco.live.lead': 'Пока открыта эта страница, Франция выбросила',
      'eco.live.sub': 'бытового мусора. Это вес',
      'eco.live.baguettes': 'багетов.',
      'eco.live.note': 'Франция собирает около 41 млн тонн бытовых отходов в год (2021) — примерно 1,3 тонны каждую секунду. За год это около 4000 Эйфелевых башен мусора.',
      'eco.receipt.no': '§ 09.1 — чек',
      'eco.receipt.h': 'один человек, один год <span class="pos">словосоч.</span>',
      'eco.receipt.intro': 'Это средний «мусорный счёт» одного человека во Франции. Выбери период и посмотри, как он растёт.',
      'eco.periods.aria': 'Период',
      'eco.period.day': 'день',
      'eco.period.week': 'неделя',
      'eco.period.year': 'год',
      'eco.period.life': 'вся жизнь',
      'eco.receipt.compare': 'в багетах по 250 г:',
      'eco.r.sub': 'мусорный счёт · 1 человек ·',
      'eco.r.total': 'всего выброшено',
      'eco.r.paidby': 'оплачивает',
      'eco.r.planet': 'планета',
      'eco.r.thanks': 'возврату не подлежит · планеты B нет',
      'eco.r.stamp': 'не оплачено!',
      'eco.receipt.src': 'Источники: ADEME / Insee (бытовые отходы, 2021), ADEME (пищевые отходы дома, 2016), Refashion (одежда, 2023), Global E-waste Monitor 2024 (в среднем по миру, данные 2022).',
      'eco.r.household': 'бытовые отходы',
      'eco.r.blackbin': 'из них обычный бак',
      'eco.r.food': 'выброшенная дома еда',
      'eco.r.packed': 'из неё нераспакованная',
      'eco.r.clothes': 'куплено новых вещей',
      'eco.r.ewaste': 'старая электроника (в ср. по миру)',
      'eco.r.kg': 'кг',
      'eco.r.pcs': 'шт.',
      'eco.r.baguettes': '= {n} багетов',
      'eco.r.period.day': 'за день',
      'eco.r.period.week': 'за неделю',
      'eco.r.period.year': 'за год',
      'eco.r.period.life': 'за жизнь (80 лет)',
      'eco.quiz.no': '§ 09.2 — угадай!',
      'eco.quiz.h': 'угадай число <span class="pos">глаг. словосоч.</span>',
      'eco.quiz.intro': 'Десять вопросов о том, сколько мы покупаем и выбрасываем. Выбери ответ — карточка перевернётся и расскажет, как на самом деле.',
      'eco.quiz.options': 'Варианты ответа',
      'eco.quiz.right': 'браво! верно.',
      'eco.quiz.wrong': 'почти! правильный ответ…',
      'eco.quiz.source': 'источник',
      'eco.quiz.again': 'ещё раз ↺',
      'eco.quiz.start': '{total} карточек. вперёд!',
      'eco.quiz.score': 'верно {right} из {done} · всего {total}',
      'eco.r5.no': '§ 09.3 — что делать?',
      'eco.r5.h': 'пять «R» <span class="pos">сущ., мн. ч.</span>',
      'eco.r5.origin': '«R» — первые буквы пяти английских глаголов: <i>refuse, reduce, reuse, recycle, rot</i>. Это правило «ноль отходов», которое прославила Беа Джонсон в книге <i>Zero Waste Home</i> («Дом без отходов»).',
      'eco.r5.intro': 'Проще всего справиться с мусором, которого нет. Отметь, что обещаешь попробовать, — список сохранится в этом браузере.',
      'eco.r5.refuse': 'отказаться <span class="promise__en"><span class="r">R</span>efuse</span>',
      'eco.r5.refuse.t': '— говорить «нет» рекламным подаркам, листовкам и пакетам. Во Франции можно наклеить на почтовый ящик наклейку «Stop Pub».',
      'eco.r5.reduce': 'сократить <span class="promise__en"><span class="r">R</span>educe</span>',
      'eco.r5.reduce.t': '— покупать меньше и на развес («en vrac»). Носить свою сумку, бутылку и контейнер.',
      'eco.r5.reuse': 'использовать снова <span class="promise__en"><span class="r">R</span>euse</span>',
      'eco.r5.reuse.t': '— чинить, меняться, брать напрокат, покупать с рук. В Париже есть «ressourceries» — магазины, где старые вещи получают новую жизнь.',
      'eco.r5.recycle': 'сортировать <span class="promise__en"><span class="r">R</span>ecycle</span>',
      'eco.r5.recycle.t': '— упаковку и бумагу в бак с жёлтой крышкой, стекло — в контейнеры для стекла. Каждая бутылка может снова стать бутылкой.',
      'eco.r5.rot': 'компостировать <span class="promise__en"><span class="r">R</span>ot</span>',
      'eco.r5.rot.t': '— очистки и остатки еды — в коричневый бак или компост, а не в мусоросжигатель.',
      'eco.r5.count': '{n} / {total} обещаний',
      'eco.r5.stamp': 'обещание<br>дано!',
      'eco.stmt.no': '§ 09.4 — о проекте',
      'eco.stmt.h': 'зачем смотреть на мусор? <span class="pos">словосоч.</span>',
      'eco.stmt.p1': 'Garbage of Paris начался с привычки социолога смотреть под ноги. Но каждая фотография в этом архиве — ещё и строчка в счёте выше: диван, который никому не нужен, бутылки пятничного вечера, одинокий ботинок.',
      'eco.stmt.p2': 'Улицы Парижа показывают, что мы потребляем — и как быстро от этого избавляемся. Эти снимки никого не поучают. Они предлагают посмотреть на то, чего мы предпочитаем не замечать, потому что увидеть — первый шаг к тому, чтобы выбрасывать меньше.',
      'eco.stmt.note': 'личное стало публичным — а счёт стал видимым',
      'eco.stmt.gallery': 'смотреть фотографии →',
      'eco.stmt.curious': 'покопаться в урне истории',
      'eco.src.kicker': 'откуда эти цифры',
      'eco.src.ademe': 'бытовые отходы во Франции, 2021',
      'eco.src.food': 'пищевые отходы дома',
      'eco.src.paris': 'что происходит с несортированным мусором (2024)',
      'eco.src.glass': 'стекло',
      'eco.src.butts': 'окурки',
      'eco.src.citeo': 'переработка бытовой упаковки, 2023',
      'eco.src.refashion': 'барометр продаж одежды',
      'eco.src.eiffel': 'Эйфелева башня: 10 100 тонн',


      /* --- манифест (сам текст — в manifesto.html) --- */
      'manifesto.title': 'Манифест — Garbage of Paris',
      'manifesto.desc': 'Мусор как объект культуры. Манифест об отходах, городских следах и материальной культуре Парижа.',
      'manifesto.kicker': '§ 05 · позиция',
      'manifesto.h1': 'манифест <span class="pos">м.</span>',
      'manifesto.def': 'Публичное заявление о взглядах и целях.',
      'manifesto.correction': 'скорее издевка над жанром',

      /* --- обо мне --- */
      'about.title': 'Обо мне — Garbage of Paris',
      'about.desc': 'О проекте Garbage of Paris — визуальная социология Снежаны: мусор, следы и повседневная жизнь Парижа.',
      'about.kicker': '§ 06 · кто и зачем',
      'about.h1': 'обо мне <span class="pos">предл. + мест.</span>',
      'about.def': '<b>1.</b>Социолог, камера телефона и улицы Парижа.',
      'about.note': 'привет! это я →',
      'about.card.name': 'имя',
      'about.card.name.v': 'Снежана',
      'about.photo.caption': 'это я',
      'about.card.role': 'кто',
      'about.card.role.v': 'студентка-социолог, фотограф мусора, наблюдательница',
      'about.card.based': 'где',
      'about.card.based.v': 'Париж',
      'about.h.who': '<span>1.</span> кто я?',
      'about.who.1': 'Меня зовут Снежана. Я социолог, живу в Париже и фотографирую мусор.',
      'about.who.2': 'Мне просто стало интересно… Что люди выбрасывают? И что это говорит о нас?',
      'about.h.project': '<span>2.</span> проект',
      'about.project.1': 'Garbage of Paris начался в 2022 году как личная практика наблюдения и стал публичным архивом. Я не профессиональный фотограф и не стремлюсь к совершенству.',
      'about.project.2': 'Что меня действительно интересует — то, как вещи, которые мы выбрасываем, становятся невидимой частью нашей повседневной жизни.',
      'about.project.3': 'Проект находится где-то между визуальной социологией, городской этнографией и тем, что кто-то назвал бы практикой современного искусства, — хотя я не держусь ни за одну из этих категорий. Фотографии существуют. На них можно смотреть, а можно и не смотреть.',
      'about.h.method': '<span>3.</span> метод',
      'about.method.1': 'Я всегда смотрела вверх — во всех смыслах. Но однажды что-то случилось, и я посмотрела вниз. Теперь, как только я замечаю мусор, я сразу же его фотографирую.',
      'about.method.2': 'У каждой фотографии в архиве есть дата и место, потому что место и время важны. Мусор всегда уникален. Так же уникален, как каждая прогулка.',
      'about.h.not': '<span>4.</span> чем это не является',
      'about.not.1': 'Это не серьёзный и не методологически строгий проект. Научные работы я и так пишу, а социологию люблю. Может быть, это скорее упражнение в наблюдении? Друзья и семья уже присылают мне фотографии мусорных баков — что ещё нужно для счастья?',
      'about.quote': '«Как и люди, мусор старается держаться поближе к другому мусору».',
      'about.read': 'читать манифест',
      'about.gallery': 'смотреть галерею →',

      /* --- 404 --- */
      '404.title': 'Не найдено — Garbage of Paris',
      '404.desc': 'Эту страницу выбросили.',
      '404.kicker': 'ошибка 404 · страница не найдена',
      '404.h1': 'эта страница <span class="pos">ж.</span>',
      '404.sense': '1. Документ, который существует по этому адресу.',
      '404.correction': 'выброшена. урна пуста.',
      '404.home': 'на главную',
      '404.gallery': 'смотреть галерею →',

      /* --- ваши находки (visitors.html) --- */
      'visitors.title': 'Ваши находки — Garbage of Paris',
      'visitors.desc': 'Мусор, который заметили посетители Garbage of Paris. Увидели что-то на улицах Парижа? Пришлите фото.',
      'visitors.kicker': '§ 08 · от читателей',
      'visitors.h1': 'ваши находки <span class="pos">сущ., мн.</span>',
      'visitors.def': '<b>1.</b>Мусор, замеченный чужими глазами. Присланный через этот сайт.',
      'visitors.note': 'видели красивую урну? пришлите ↓',
      'visitors.form.h': 'прислать находку <span class="pos">глаг. оборот</span>',
      'visitors.closed': 'Приём фото откроется совсем скоро. Загляните через несколько дней!',
      'visitors.f.name': 'ваше имя или ник',
      'visitors.f.optional': 'необязательно',
      'visitors.f.place': 'где в Париже',
      'visitors.f.place.hint': 'район, улица, станция метро',
      'visitors.f.caption': 'подпись',
      'visitors.f.caption.hint': 'одна-две фразы, на любом языке',
      'visitors.f.consent': 'Это фото сделано мной, и я не против, чтобы оно появилось на Garbage of Paris.',
      'visitors.send': 'отправить находку →',
      'visitors.send.hint': 'Снежана смотрит каждое фото, прежде чем повесить его на стену. Геоданные из файла удаляются.',
      'visitors.wall.no': '§ 08.2 — стена',
      'visitors.wall.h': 'прислано вами <span class="pos">прич. оборот</span>',

      /* --- галерея зрителей: строки из скриптов --- */
      'vis.processing': 'обрабатываю фото…',
      'vis.drop': 'выбрать фото',
      'vis.drop.hint': 'или перетащите его сюда · JPG, PNG, WebP · с телефона можно прямо из галереи',
      'vis.drop.done': 'фото выбрано ✓',
      'vis.drop.replace': '{file} · нажмите, чтобы заменить',
      'vis.file.info': '{w}×{h} px · {kb} КБ · геоданные удалены',
      'vis.err.decode': 'Браузер не смог открыть этот файл. Если это HEIC с iPhone, выберите фото через приложение «Фото» на самом телефоне (оно станет JPEG) или сохраните его как JPEG.',
      'vis.err.nophoto': 'Сначала выберите фото.',
      'vis.err.consent': 'Поставьте галочку: фото ваше, и его можно показать на сайте.',
      'vis.sending': 'отправляю…',
      'vis.thanks': 'Merci! Ваша находка в очереди. Она появится на стене, как только Снежана её посмотрит.',
      'vis.err.send': 'Что-то пошло не так, и фото не отправилось. Попробуйте ещё раз чуть позже.',
      'vis.err.full': 'Сейчас очередь переполнена — Снежане есть что посмотреть. Попробуйте через несколько дней.',
      'vis.loading': 'загружаю…',
      'vis.empty': 'На стене пока пусто. Пришлите первую находку!',
      'vis.err.wall': 'Не получилось загрузить фото. Попробуйте позже.',
      'vis.retry': 'ещё раз ↺',
      'vis.open': 'Открыть фото',
      'vis.alt': 'Фото, присланное посетителем',
      'vis.by': 'фото: {name}',

      /* --- строки из скриптов --- */
      'lb.aria': 'Просмотр фотографий',
      'lb.close.aria': 'Закрыть',
      'lb.close': 'закрыть ×',
      'lb.prev.aria': 'Предыдущая фотография',
      'lb.prev': '← назад',
      'lb.next.aria': 'Следующая фотография',
      'lb.next': 'дальше →',
      'photo.open': 'Открыть фото: {title}',
      'filter.year.aria': 'Фильтр по году',
      'filter.year': 'год:',
      'filter.year.all': 'все',
      'filter.cat.aria': 'Фильтр по категории',
      'filter.cat': 'что:',
      'filter.cat.all': 'всё',
      'finds': { one: '{n} находка', few: '{n} находки', many: '{n} находок', other: '{n} находки' },
      'gallery.empty': 'Здесь пусто. Даже урны пустые.',
      'archive.pos': 'сущ., {cat}',
      'splash.kicker': 'словарь улицы',
      'splash.struck': 'отходы; отбросы',

      'cat.bins': 'урны',
      'cat.streets': 'улицы',
      'cat.leftovers': 'остатки',
      'cat.signs': 'знаки',
      'cat.objects': 'вещи',
      'cat.accidents': 'происшествия',
      'cat.traces': 'следы'
    }
  };


  /* ============================================================
     Ниже — механика. Тексты выше.
     ============================================================ */

  function safeStorage(action, value) {
    try {
      return action === 'get' ? localStorage.getItem(STORAGE_KEY) : localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      return null;
    }
  }

  // Язык при загрузке: ?lang= в адресе → #fr/#ru на манифесте → сохранённый выбор → английский
  function initialLang() {
    let fromUrl = null;
    try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch (e) { /* старые браузеры */ }
    if (LANGS.includes(fromUrl)) {
      safeStorage('set', fromUrl);
      return fromUrl;
    }
    const hash = location.hash.replace('#', '');
    if (LANGS.includes(hash) && document.querySelector('[data-lang-block]')) {
      safeStorage('set', hash);
      return hash;
    }
    const saved = safeStorage('get');
    if (LANGS.includes(saved)) return saved;
    // Первый визит: берём язык браузера (французский куратор сразу видит французский)
    try {
      const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
      for (const pref of prefs) {
        const code = String(pref || '').slice(0, 2).toLowerCase();
        if (LANGS.includes(code)) return code;
      }
    } catch (e) { /* нет navigator.languages */ }
    return 'en';
  }

  let lang = initialLang();

  // Оригинальный английский текст из HTML — чтобы вернуться к нему без перезагрузки
  const originals = new Map();
  function original(el, attr) {
    if (!originals.has(el)) originals.set(el, {});
    const store = originals.get(el);
    if (!(attr in store)) store[attr] = attr === 'html' ? el.innerHTML : el.getAttribute(attr);
    return store[attr];
  }

  function lookup(key) {
    const dict = STRINGS[lang] || {};
    if (key in dict) return dict[key];
    return lang === 'en' ? undefined : STRINGS.en[key];
  }

  // t('finds', { n: 3 }) → «3 находки»
  function t(key, vars) {
    let value = lookup(key);
    if (value === undefined) value = STRINGS.en[key];
    if (value === undefined) return key;
    if (typeof value === 'object') {
      let form = 'other';
      try { form = new Intl.PluralRules(lang).select(vars && vars.n); } catch (e) { /* без Intl */ }
      value = value[form] || value.other;
    }
    return String(value).replace(/\{(\w+)\}/g, (m, name) =>
      vars && vars[name] != null ? vars[name] : m);
  }

  function category(name) {
    const key = 'cat.' + name;
    const value = t(key);
    return value === key ? name : value;
  }

  // Для текстов вида { en: '…', fr: '…', ru: '…' } (факты на странице curious)
  function pick(obj) {
    if (obj == null || typeof obj !== 'object') return obj;
    return obj[lang] != null ? obj[lang] : obj.en;
  }

  function apply() {
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const base = original(el, 'html');
      const value = lang === 'en' ? undefined : (STRINGS[lang] || {})[el.dataset.i18n];
      el.innerHTML = typeof value === 'string' ? value : base;
    });

    [['data-i18n-aria', 'aria-label'], ['data-i18n-content', 'content']].forEach(([marker, attr]) => {
      document.querySelectorAll('[' + marker + ']').forEach(el => {
        const base = original(el, attr);
        const value = lang === 'en' ? undefined : (STRINGS[lang] || {})[el.getAttribute(marker)];
        el.setAttribute(attr, typeof value === 'string' ? value : base);
      });
    });

    // Блоки, написанные целиком на одном языке (манифест)
    document.querySelectorAll('[data-lang-block]').forEach(el => {
      const on = el.dataset.langBlock === lang;
      el.hidden = !on;
      el.classList.toggle('active', on);
    });

    // Кнопки переключателя
    document.querySelectorAll('[data-set-lang]').forEach(b => {
      const on = b.dataset.setLang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    safeStorage('set', lang);

    // Чтобы в адресе не оставался старый язык
    try {
      const url = new URL(location.href);
      let changed = false;
      if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); changed = true; }
      if (document.querySelector('[data-lang-block]') && LANGS.includes(url.hash.slice(1))) {
        url.hash = lang;
        changed = true;
      }
      if (changed) history.replaceState(null, '', url);
    } catch (e) { /* file:// и т.п. — не страшно */ }

    apply();
    document.dispatchEvent(new CustomEvent('gop:langchange', { detail: { lang } }));
  }

  window.I18N = {
    get lang() { return lang; },
    t: t,
    category: category,
    pick: pick,
    set: setLang
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set-lang]');
    if (b) setLang(b.dataset.setLang);
  });

  // Скрипт подключён в конце <body>: страница уже прочитана — переводим сразу,
  // чтобы английский текст не мелькал перед переводом
  function start() {
    document.querySelectorAll('.lang-switch[hidden]').forEach(el => { el.hidden = false; });
    apply();
  }
  start();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
})();
