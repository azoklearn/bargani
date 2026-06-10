/* =========================================================================
   LES MAINS DE BARGANI — interactions
   ========================================================================= */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------------------------- Année footer --------------------------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------- Header / scroll ------------------------------ */
  var header = $('#header');
  var scrollFill = $('#scrollbar-fill');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (scrollFill) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      scrollFill.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------- Menu mobile ---------------------------------- */
  var burger = $('#burger');
  var nav = $('#nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------------------------- Reveal au scroll ----------------------------- */
  var reveals = $$('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  }

  /* déclenche le soulignement orange du hero */
  var hero = $('#accueil');
  if (hero) requestAnimationFrame(function () { hero.classList.add('is-in'); });

  /* ---------------------------------- Compteur ------------------------------------- */
  function countUp(el) {
    var to = parseInt(el.getAttribute('data-to'), 10) || 0;
    if (prefersReduced) { el.textContent = to; return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * to);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = $$('.count');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------------------------------- Nav active ----------------------------------- */
  var sections = $$('main section[id]');
  var navLinks = $$('.nav__link');
  if ('IntersectionObserver' in window && sections.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.getAttribute('id');
          navLinks.forEach(function (l) {
            l.classList.toggle('is-current', l.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { so.observe(s); });
  }

  /* ============================ AVANT / APRÈS ============================ */
  var baStage  = $('#ba-stage');
  var baBefore = $('#ba-before');
  var baHandle = $('#ba-handle');
  var baAfter  = $('#ba-after');

  var baScenes = {
    salon:   { avant: 'images/avant-salon.jpg',   apres: 'images/apres-salon.jpg',   label: 'SALON' },
    cuisine: { avant: 'images/avant-cuisine.jpg', apres: 'images/apres-cuisine.jpg', label: 'CUISINE' },
    sdb:     { avant: 'images/avant-sdb.jpg',      apres: 'images/apres-sdb.jpg',      label: 'SALLE DE BAIN' },
    mur:     { avant: 'images/avant-mur.jpg',      apres: 'images/apres-mur.jpg',      label: 'MURS & FINITIONS' }
  };

  if (baStage && baBefore && baHandle) {
    var dragging = false;

    function setPos(pct) {
      pct = Math.max(0, Math.min(100, pct));
      baBefore.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      baHandle.style.left = pct + '%';
      baHandle.setAttribute('aria-valuenow', Math.round(pct));
    }
    function posFromEvent(clientX) {
      var r = baStage.getBoundingClientRect();
      setPos(((clientX - r.left) / r.width) * 100);
    }
    function startDrag(e) {
      dragging = true; baStage.style.cursor = 'ew-resize';
      posFromEvent((e.touches ? e.touches[0] : e).clientX);
      e.preventDefault();
    }
    function moveDrag(e) {
      if (!dragging) return;
      posFromEvent((e.touches ? e.touches[0] : e).clientX);
    }
    function endDrag() { dragging = false; }

    baHandle.addEventListener('mousedown', startDrag);
    baStage.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('mouseup', endDrag);
    baHandle.addEventListener('touchstart', startDrag, { passive: false });
    baStage.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('touchmove', moveDrag, { passive: false });
    window.addEventListener('touchend', endDrag);

    baHandle.addEventListener('keydown', function (e) {
      var cur = parseInt(baHandle.getAttribute('aria-valuenow'), 10) || 50;
      if (e.key === 'ArrowLeft')  { setPos(cur - 4); e.preventDefault(); }
      if (e.key === 'ArrowRight') { setPos(cur + 4); e.preventDefault(); }
    });

    /* scènes */
    var sceneBtns = $$('.ba__scene');
    sceneBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-scene');
        var sc = baScenes[key];
        if (!sc) return;
        sceneBtns.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('is-active'); btn.setAttribute('aria-selected', 'true');

        var imgA = $('img', baAfter), imgB = $('img', baBefore);
        baAfter.setAttribute('data-spec', sc.label + ' · Après travaux');
        baBefore.setAttribute('data-spec', sc.label + ' · Avant travaux');
        if (imgA) { imgA.classList.remove('media-img--missing'); imgA.src = sc.apres; }
        if (imgB) { imgB.classList.remove('media-img--missing'); imgB.src = sc.avant; }
        setPos(50);
      });
    });

    setPos(50);
  }

  /* ============================ PRESTATIONS (index interactif) ============================ */
  var services = [
    { title: 'Peinture', img: 'images/prestation-peinture.jpg', label: 'PEINTURE', spec: '01 · Préparation & application',
      text: "Préparation rigoureuse des supports et application soignée. Finitions mates ou satinées pour des murs nets, réguliers et durables.",
      tags: ['Préparation des supports', 'Finitions mates & satinées', 'Murs & plafonds'] },
    { title: 'Enduit', img: 'images/prestation-enduit.jpg', label: 'ENDUIT', spec: '02 · Lissage & rebouchage',
      text: "Enduits de lissage et de rebouchage pour des surfaces planes et impeccables, prêtes à recevoir peinture ou revêtement.",
      tags: ['Lissage', 'Rebouchage', 'Surfaces prêtes à peindre'] },
    { title: 'Carrelage', img: 'images/prestation-carrelage.jpg', label: 'CARRELAGE', spec: '03 · Pose sol & mur',
      text: "Pose droite ou en diagonale, calepinage précis et joints maîtrisés. Sols et murs réalisés au millimètre.",
      tags: ['Calepinage précis', 'Sol & mur', 'Joints maîtrisés'] },
    { title: 'Plomberie', img: 'images/prestation-plomberie.jpg', label: 'PLOMBERIE', spec: '04 · Sanitaires & réseaux',
      text: "Alimentation, évacuation, sanitaires et raccordements. Une plomberie fiable, conforme et durable.",
      tags: ['Alimentation & évacuation', 'Sanitaires', 'Mises aux normes'] },
    { title: 'Rénovation complète', img: 'images/prestation-renovation.jpg', label: 'RÉNOVATION', spec: '05 · Chantier coordonné',
      text: "Coordination de l'ensemble du chantier, de la dépose à la livraison. Un interlocuteur unique, un résultat cohérent.",
      tags: ['Interlocuteur unique', 'Tous corps de métier', 'Clé en main'] },
    { title: 'Remise en état après sinistre', img: 'images/prestation-sinistre.jpg', label: 'APRÈS SINISTRE', spec: '06 · Remise à neuf',
      text: "Intervention après dégât des eaux, incendie ou usure. Remise à neuf complète pour retrouver un intérieur sain.",
      tags: ['Dégâts des eaux', 'Assèchement & reprise', 'Remise à neuf'] },
    { title: 'Travaux intérieurs sur mesure', img: 'images/prestation-surmesure.jpg', label: 'SUR MESURE', spec: '07 · Aménagements',
      text: "Aménagements et finitions adaptés à vos besoins. Des solutions pensées pour votre espace et votre usage.",
      tags: ['Aménagements', 'Finitions personnalisées', 'Conseil'] }
  ];

  var servItems = $$('.serv__item');
  var servMedia = $('#serv-media');
  var servTitle = $('#serv-title');
  var servText  = $('#serv-text');
  var servTags  = $('#serv-tags');
  var servPanelIdx = $('#serv-panel-idx');
  var servCurrent = 0;

  function setService(i) {
    if (i === servCurrent) return;
    var s = services[i];
    if (!s || !servMedia) return;
    servCurrent = i;
    servItems.forEach(function (it, idx) { it.classList.toggle('is-active', idx === i); });

    servMedia.classList.add('is-swapping');
    setTimeout(function () {
      var img = $('img', servMedia);
      servMedia.setAttribute('data-label', s.label);
      servMedia.setAttribute('data-spec', s.spec);
      if (img) { img.classList.remove('media-img--missing'); img.src = s.img; img.alt = 'Prestation : ' + s.title; }
      if (servTitle) servTitle.textContent = s.title;
      if (servText) servText.textContent = s.text;
      if (servPanelIdx) servPanelIdx.textContent = ('0' + (i + 1)).slice(-2) + ' / 07';
      if (servTags) servTags.innerHTML = s.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('');
      servMedia.classList.remove('is-swapping');
    }, 180);
  }

  servItems.forEach(function (it, i) {
    it.addEventListener('mouseenter', function () { setService(i); });
    it.addEventListener('click', function () { setService(i); });
  });

  /* ============================ GALERIE : filtres ============================ */
  var filters = $$('.filter');
  var cards = $$('.gallery .card');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var cat = f.getAttribute('data-filter');
      filters.forEach(function (x) { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
      f.classList.add('is-active'); f.setAttribute('aria-selected', 'true');
      cards.forEach(function (c) {
        var match = cat === 'all' || (c.getAttribute('data-cat') || '').split(' ').indexOf(cat) !== -1;
        c.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ============================ GALERIE : lightbox ============================ */
  var lb = $('#lightbox');
  var lbMedia = $('#lightbox-media');
  var lbImg = $('#lightbox-img');
  var lbMeta = $('#lightbox-meta');
  var lbTitle = $('#lightbox-title');
  var lbClose = $('#lightbox-close');

  function openLb(card) {
    if (!lb) return;
    var img = card.getAttribute('data-img');
    var title = card.getAttribute('data-title') || '';
    var meta = card.getAttribute('data-meta') || '';
    var fig = $('.media', card);
    lbMedia.setAttribute('data-label', fig ? fig.getAttribute('data-label') : '');
    lbMedia.setAttribute('data-spec', fig ? fig.getAttribute('data-spec') : '');
    lbImg.classList.remove('media-img--missing');
    lbImg.src = img; lbImg.alt = title;
    lbMeta.textContent = meta; lbTitle.textContent = title;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = '';
  }
  cards.forEach(function (c) { c.addEventListener('click', function () { openLb(c); }); });
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  /* ============================ FORMULAIRE ============================ */
  var form = $('#form');
  var success = $('#form-success');
  if (form) {
    /* ---------------------------------------------------------------
       ENVOI DU FORMULAIRE
       Par défaut : ouvre WhatsApp (numéro réel 06 52 55 85 51) avec le
       récapitulatif pré-rempli. La demande arrive directement sur le
       téléphone de l'entreprise, sans serveur.

       NUMÉRO : modifiable ci-dessous (constante WHATSAPP, format
       international sans "+" : 33 + numéro sans le 0).

       PRÉFÉREZ PLUTÔT L'E-MAIL OU UN CRM ?
       Branchez Formspree / Web3Forms / Netlify Forms :
         1) <form action="https://formspree.io/f/XXXX" method="POST">
         2) remplacez le bloc d'ouverture WhatsApp par :  form.submit();
       --------------------------------------------------------------- */
    var WHATSAPP = '33652558551';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nom = $('#f-nom'), tel = $('#f-tel');
      var ok = true;
      [nom, tel].forEach(function (f) {
        if (!f.value.trim()) { f.classList.add('is-error'); ok = false; }
        else { f.classList.remove('is-error'); }
      });
      if (!ok) { nom.value.trim() ? tel.focus() : nom.focus(); return; }

      var data = {
        Nom: nom.value.trim(),
        Téléphone: tel.value.trim(),
        Email: ($('#f-email').value || '').trim(),
        'Type de projet': $('#f-type').value || 'Non précisé',
        Message: ($('#f-msg').value || '').trim()
      };
      var lines = Object.keys(data).map(function (k) { return k + ' : ' + (data[k] || '—'); }).join('\n');
      var text = 'Demande de devis — Les Mains de Bargani\n\n' + lines;
      var wa = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);

      if (success) success.hidden = false;
      window.open(wa, '_blank', 'noopener');
    });

    $$('#form input, #form textarea').forEach(function (f) {
      f.addEventListener('input', function () { f.classList.remove('is-error'); });
    });
  }
})();
