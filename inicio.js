/* Microsoft Clarity (mapas de calor y grabaciones), proyecto Fuoco */
/* Arranca después de que la página terminó de cargar, para no competir con fotos y estilos.
   La cola (window.clarity) existe desde el principio, así que no se pierde nada. */
(function(c,l,a,r,i){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};function go(){var t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;var y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);}function luego(){(c.requestIdleCallback||function(f){setTimeout(f,200)})(go,{timeout:2000});}if(l.readyState==='complete')luego();else c.addEventListener('load',luego);})(window,document,"clarity","script","zjx6j412gl");

/* =====================================================================
   FUOCO · Ajustes generales de la tienda
   1. Las fotos de los bloques "imagen + texto" del inicio (Pulseras,
      Colgantes y collares) llevan al mismo lugar que su botón.
   2. Los links que apuntan al dominio viejo (fuocopietre.empretienda.com.ar)
      se pasan a fuoco.com.ar, así el cliente no cambia de dominio
      y no pierde el carrito.
   3. La barra de arriba alterna los anuncios de ANUNCIOS.
   4. El teléfono del pie abre WhatsApp (antes abría un SMS).
   5. Las tarjetas de producto muestran el descuento por transferencia
      una sola vez (Empretienda lo repetía en dos renglones).
   6. Menos aire entre los bloques imagen + texto del inicio en PC.
   7. Banner del inicio en el celu más alto, para que el texto se lea.
   ===================================================================== */
(function () {
  var DOMINIO_VIEJO = /^https?:\/\/fuocopietre\.empretienda\.com\.ar/i;
  var ANUNCIOS = ['Si llevás una pieza: sucursal Andreani a $3.500 · 10% OFF por transferencia', 'Si llevás dos o más, o un combo: envío gratis · 10% OFF por transferencia'];
  var WHATSAPP = '5491166052393';

  document.head.insertAdjacentHTML('beforeend', '\x3cstyle>' +
    '.products-feed__product-additional,.block-products-feed__product-additional{display:none!important}' +
    /* Inicio en PC: los bloques imagen + texto dejaban 140 px vacíos entre sí. */
    /* Banner del inicio en el celu: más alto y recortado desde la izquierda, donde está el texto. */
    '@media (max-width:639px){.block-carrousel__image{width:100%;height:62vw;object-fit:cover;object-position:0 50%}}' +
    '@media (min-width:960px){.block-composed-images-text{padding-top:30px!important;padding-bottom:30px!important}}' +
    '.header-announcement__text{transition:opacity .25s}' +
    '.header-announcement__text.fu-out{opacity:.25}' +
    '\x3c/style>');

  function anuncios() {
    var p = document.querySelector('.header-announcement__text');
    if (!p || !ANUNCIOS.length) return;
    var i = 0;
    p.textContent = ANUNCIOS[0];
    if (2 > ANUNCIOS.length) return;
    setInterval(function () {
      p.classList.add('fu-out');
      setTimeout(function () {
        i = (i + 1) % ANUNCIOS.length;
        p.textContent = ANUNCIOS[i];
        p.classList.remove('fu-out');
      }, 250);
    }, 4000);
  }

  function telefonoWhatsapp() {
    document.querySelectorAll('a[href^="sms:"], a[href^="tel:"]').forEach(function (a) {
      a.setAttribute('href', 'https://wa.me/' + WHATSAPP);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
      var i = a.querySelector('i');
      if (i) i.className = i.className.replace(/\bfas fa-phone\b/, 'fab fa-whatsapp');
    });
  }

  function arreglarLinks() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (DOMINIO_VIEJO.test(h)) a.setAttribute('href', h.replace(DOMINIO_VIEJO, '') || '/');
    });
  }

  function fotosConLink() {
    document.querySelectorAll('.block-composed-images-text').forEach(function (bloque) {
      var boton = bloque.querySelector('a[href]');
      if (!boton) return;
      bloque.querySelectorAll('img.block-composed-images-text__image').forEach(function (img) {
        if (img.closest('a')) return;
        var link = document.createElement('a');
        link.href = boton.getAttribute('href');
        link.setAttribute('aria-label', (bloque.querySelector('h2') || boton).textContent.trim());
        link.style.display = 'block';
        img.parentNode.insertBefore(link, img);
        link.appendChild(img);
      });
    });
  }

  function correr() {
    arreglarLinks();
    fotosConLink();
    anuncios();
    telefonoWhatsapp();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', correr);
  else correr();
})();


/* =====================================================================
   Checkout (Envío, Pago, Revisión) con la estética de la tienda:
   títulos en Syne, fondo crema, bordes arena, botones y links brasa.
   ===================================================================== */
(function () {
  if (location.pathname.indexOf('/checkout') !== 0) return;
  document.head.insertAdjacentHTML('beforeend', '\x3cstyle id="fs-checkout">' +
    '.checkout{background:#EFE6D8}.checkout__fields-container{background:#FAF5EE;border:1px solid #D6C9B6;border-radius:6px;overflow:hidden}.checkout__tabs,.checkout__tab{background:transparent!important}.checkout__tabs{border-bottom:1px solid #D6C9B6!important}.checkout__fields{padding:4px 20px 24px!important}.checkout__tab{font-family:Syne,sans-serif!important;font-size:12.5px!important;font-weight:700!important;letter-spacing:.08em!important;text-transform:uppercase!important;color:rgba(26,20,16,.35)!important;border-bottom:2px solid transparent!important}.checkout__tab.uk-active{color:#1A1410!important;border-bottom-color:#C2502E!important}.checkout__section-title{font-family:Syne,sans-serif!important;font-size:17px!important;font-weight:700!important;letter-spacing:.04em!important;text-transform:uppercase!important;color:#1A1410!important}.checkout__section-subtitle,.checkout__label-text,.checkout__contact-message{font-family:"DM Sans",sans-serif!important;font-size:14px!important;color:#5B4F47!important}.field__label{font-size:12px!important;letter-spacing:.08em!important;color:#6B625B!important}.field__input,.checkout select,.checkout textarea{background:#FFFDF9!important;border:1px solid #D6C9B6!important;border-radius:3px!important;color:#1A1614!important;font-family:"DM Sans",sans-serif!important}.field__input:focus,.checkout select:focus,.checkout textarea:focus{border-color:#C2502E!important;outline:0!important;box-shadow:0 0 0 2px rgba(194,80,46,.15)!important}.checkout .uk-button,.checkout .button{font-family:"DM Sans",sans-serif!important;font-size:14px!important;font-weight:500!important;letter-spacing:1.28px!important;text-transform:uppercase!important;border-radius:3px!important}.checkout__contact-message-link,.login__link{color:#C2502E!important;text-decoration:underline!important}.checkbox__check{border-color:#C2502E!important;color:#C2502E!important}.checkout input[type=radio],.checkout input[type=checkbox]{accent-color:#C2502E}.checkout__detail-container{background:#F5EEE3!important;border-left:1px solid #D6C9B6}.checkout__detail-title{font-family:Syne,sans-serif!important;font-weight:700!important;font-size:20px!important;letter-spacing:.04em!important;text-transform:uppercase!important;color:#1A1410!important}.checkout__detail-cart-qty{background:#C2502E!important;color:#EFE6D8!important}.checkout__detail-product-image{border-radius:4px}.checkout__detail-product-title{font-family:"DM Sans",sans-serif!important;font-weight:500!important;color:#1A1410!important}.checkout__detail-product-subtitle,.checkout__detail-resume-title{color:#6B625B!important}.checkout__detail-resume-title--bigger,.checkout__detail-resume-price--bigger{font-family:Syne,sans-serif!important;font-weight:700!important;text-transform:uppercase;color:#1A1410!important}.checkout__detail-divider{border-color:#D6C9B6!important;background:#D6C9B6!important}.modal__title{font-family:Syne,sans-serif!important;font-weight:700!important;text-transform:uppercase;letter-spacing:.04em}' +
    '\x3c/style>');
})();

/* =====================================================================
   Resultados de "Calculá el costo de envío" (ficha y carrito):
   - El punto de retiro (gratis) va primero y resaltado.
   - Arriba de las opciones, recordatorio del envío gratis (2 o más piezas o un combo).
   ===================================================================== */
(function () {
  var SEL = '.product-vip__shipping-results,.cart-sidenav_shipment-results';
  document.head.insertAdjacentHTML('beforeend', '\x3cstyle>' +
    '.fs-envio-nota{display:flex;gap:10px;align-items:center;margin:0 0 4px!important;padding:10px 12px;border-radius:4px;background:rgba(46,125,79,.09);color:#2e7d4f;font:500 14px/1.35 "DM Sans",sans-serif}' +
    '.fs-envio-nota b{font-weight:700}' +
    '.fs-retiro ul{border:1.5px solid #2e7d4f!important;background:rgba(46,125,79,.04)}' +
    '.fs-retiro .fs-gratis{color:#2e7d4f;font-weight:700;text-transform:uppercase;letter-spacing:.04em}' +
    '.fs-andreani{position:relative;outline:2px solid #2e7d4f;outline-offset:-2px;border-radius:4px;background:rgba(46,125,79,.06)}' +
    '.fs-fav{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background:#2e7d4f;color:#fff;font:700 10px/1.6 "DM Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase;vertical-align:middle;white-space:nowrap}' +
    '\x3c/style>');
  function ordenar(box) {
    if (box.getAttribute('data-fs-envio')) return;
    var grupos = [].slice.call(box.children);
    if (!grupos.length) return;
    box.setAttribute('data-fs-envio', '1');
    for (var i = 0; i < grupos.length; i++) {
      var g = grupos[i];
      if (/gratis/i.test(g.textContent) && /retir/i.test(g.textContent) && !/correo/i.test(g.querySelector('p') ? g.querySelector('p').textContent : '')) {
        g.classList.add('fs-retiro');
        [].forEach.call(g.querySelectorAll('p,span'), function (el) {
          if (el.children.length === 0 && /^\s*gratis\s*$/i.test(el.textContent)) el.classList.add('fs-gratis');
        });
        box.insertBefore(g, box.firstChild);
        break;
      }
    }
    /* Andreani: recuadro verde, primero en su lista y tarjetita "Opción favorita". */
    [].forEach.call(box.querySelectorAll('li'), function (li) {
      var img = li.querySelector('img');
      if (!img || !/andreani/i.test(img.src) || li.classList.contains('fs-andreani')) return;
      li.classList.add('fs-andreani');
      var tit = li.querySelector('[class*="info-title"]') || li.querySelector('p');
      if (tit) tit.insertAdjacentHTML('beforeend', '\x3cspan class="fs-fav">Opción favorita\x3c/span>');
      if (li.parentElement) li.parentElement.insertBefore(li, li.parentElement.firstChild);
    });
    var nota = document.createElement('div');
    nota.innerHTML = '\x3cp class="fs-envio-nota">\x3ci class="fas fa-truck">\x3c/i>\x3cspan>\x3cb>1 pieza: sucursal Andreani $3.500.\x3c/b> Llevando 2 o más piezas o un combo, \x3cb>el envío es gratis\x3c/b>.\x3c/span>\x3c/p>';
    box.insertBefore(nota, box.firstChild);
  }
  function revisar() { [].forEach.call(document.querySelectorAll(SEL), ordenar); }
  new MutationObserver(revisar).observe(document.documentElement, { childList: true, subtree: true });
  revisar();
})();

/* 8. Precios sin ",00" en toda la tienda + cartel de cookies compacto */
(function () {
  var RE = /(\$\s?[\d.]+),00\b/g;
  function limpiar(raiz) {
    if (!raiz || !raiz.nodeType) return;
    if (raiz.nodeType === 3) {
      if (RE.test(raiz.nodeValue)) { RE.lastIndex = 0; raiz.nodeValue = raiz.nodeValue.replace(RE, '$1'); }
      RE.lastIndex = 0;
      return;
    }
    if (raiz.nodeType !== 1 || /^(SCRIPT|STYLE|INPUT|TEXTAREA)$/.test(raiz.nodeName)) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf(',00') < 0) continue;
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') continue;
      var v = n.nodeValue.replace(RE, '$1');
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  }
  function iniciar() {
    limpiar(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') limpiar(m.target);
        else for (var i = 0; i < m.addedNodes.length; i++) limpiar(m.addedNodes[i]);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  var css = document.createElement('style');
  css.textContent =
    '.cookie-banner{padding:8px 12px!important;font-size:12px!important;line-height:1.35!important;min-height:0!important}' +
    '.cookie-banner p,.cookie-banner span,.cookie-banner div{font-size:12px!important;line-height:1.35!important;margin:0!important}' +
    '.cookie-banner button,.cookie-banner a.button,.cookie-banner .uk-button{padding:4px 12px!important;font-size:12px!important;line-height:1.4!important;min-height:0!important;height:auto!important}' +
    '@media(max-width:959px){.cookie-banner{display:flex!important;align-items:center;gap:8px;padding:5px 10px!important}' +
    '.cookie-banner__text{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.cookie-banner__close{flex:none;padding:0 4px!important}}';
  (document.head || document.documentElement).appendChild(css);
  /* En celu: cartel de cookies en una línea y por encima del botón fijo de compra (18/12) */
  function cookiesUnaLinea() {
    var b = document.querySelector('.cookie-banner');
    if (!b) return;
    if (window.matchMedia('(max-width:959px)').matches) {
      var t = b.querySelector('.cookie-banner__text'), a = t && t.querySelector('a');
      if (t && a && !t.getAttribute('data-fa')) {
        t.setAttribute('data-fa', '1');
        a.textContent = 'Política de privacidad';
        t.textContent = 'Usamos cookies. ';
        t.appendChild(a);
      }
    }
    function ajustar() {
      var f = document.querySelector('.fa-fijo');
      var on = f && document.documentElement.classList.contains('fa-fijo-on') && getComputedStyle(f).display !== 'none';
      b.style.bottom = on ? f.offsetHeight + 'px' : '';
      var c = document.querySelector('.chat');
      if (!c || !window.matchMedia('(max-width:959px)').matches) return;
      var visible = b.isConnected && b.offsetHeight > 0 && getComputedStyle(b).display !== 'none';
      if (visible) c.style.setProperty('bottom', ((on ? f.offsetHeight : 0) + b.offsetHeight + 10) + 'px', 'important');
      else c.style.removeProperty('bottom');
    }
    ajustar();
    setTimeout(ajustar, 1500);
    new MutationObserver(ajustar).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    b.addEventListener('click', function (e) { if (e.target.closest('.cookie-banner__close')) setTimeout(ajustar, 50); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cookiesUnaLinea); else cookiesUnaLinea();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();

/* 9. Propiedades asociadas de cada piedra debajo del nombre (inicio, listados y ficha).
   Mismas líneas que las tarjetas de la bolsa (tarjetas-dorso-final.md). Pieza nueva = una línea. */
window.FUOCO_PROP = {
  'pulsera-de-piedra-volcanica': 'Fuerza · raíz · renacer',
  'pulsera-de-lapislazuli': 'Verdad · sabiduría · expresión',
  'pulsera-de-ojo-de-tigre': 'Coraje · confianza · protección',
  'collar-de-ojo-de-tigre': 'Coraje · confianza · protección',
  'pulsera-de-piedra-de-la-luna': 'Intuición · ciclos · nuevos comienzos',
  'colgante-de-pirita': 'Abundancia · voluntad · protección',
  'colgante-de-onix-negro': 'Protección · firmeza · autocontrol',
  'colgante-de-onix-cielo': 'Calma · comunicación · serenidad',
  'trio-de-colgantes': 'Coraje · alegría · calma',
  'combo-fuego-piedra-volcanica-ojo-de-tigre': 'Fuerza · coraje · protección',
  'combo-noche-obsidiana-piedra-de-la-luna': 'Protección · intuición · nuevos comienzos',
  'combo-mar-lapislazuli-piedra-de-la-luna': 'Verdad · intuición · expresión',
  'combo-ocaso-obsidiana-ojo-de-tigre': 'Protección · coraje · firmeza',
  'pulsera-de-obsidiana': 'Protección · verdad · autoconocimiento',
  'pulsera-7-chakras': 'Equilibrio · energía · armonía',
  'colgante-de-amatista': 'Calma · intuición · claridad mental'
};
(function () {
  var css = document.createElement('style');
  css.textContent = '.fv-prop-card{margin:2px 0 6px;font-family:Syne,sans-serif;font-weight:600;font-size:10.5px;letter-spacing:1.4px;text-transform:uppercase;color:#c2492a;line-height:1.3}' +
    '.fv-gratis-card{position:absolute;z-index:2;display:inline-flex;align-items:center;gap:5px;padding:2px 6px;font:500 12px/18px "DM Sans",sans-serif;letter-spacing:.96px;text-transform:uppercase;white-space:nowrap;pointer-events:none}' +
    '.fv-gratis-card svg{width:22px;height:14px;flex:none}' +
    '@media(max-width:767px){.fv-gr-env{display:none}}';
  (document.head || document.documentElement).appendChild(css);
  var CAMION = '\x3csvg viewBox="0 0 32 20" fill="currentColor" aria-hidden="true">\x3cdefs>\x3cmask id="fvcm">\x3crect width="32" height="20" fill="#fff"/>\x3ccircle cx="13" cy="16" r="4.3" fill="#000"/>\x3ccircle cx="25" cy="16" r="4.3" fill="#000"/>\x3c/mask>\x3c/defs>\x3cg mask="url(#fvcm)">\x3cpath d="M9.5 1h11a.5.5 0 0 1 .5.5V15H9V1.5a.5.5 0 0 1 .5-.5z"/>\x3cpath fill-rule="evenodd" d="M21.5 5H26l4 5v5h-9V5.5zM23 7v3h4.6L25.2 7z"/>\x3c/g>\x3cpath fill-rule="evenodd" d="M13 13a3 3 0 1 1 0 6a3 3 0 1 1 0-6zm0 1.9a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2zM25 13a3 3 0 1 1 0 6a3 3 0 1 1 0-6zm0 1.9a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z"/>\x3crect y="3" width="7" height="1.8" rx=".9"/>\x3crect x="2" y="7" width="6" height="1.8" rx=".9"/>\x3crect y="11" width="7" height="1.8" rx=".9"/>\x3c/svg>';
  function marcar() {
    [].forEach.call(document.querySelectorAll('.block-products-feed__product-name, .products-feed__product-name'), function (h) {
      if (h.nextElementSibling && h.nextElementSibling.className === 'fv-prop-card') return;
      var a = h.querySelector('a[href]') || h.closest('a[href]');
      if (!a) return;
      var slug = a.getAttribute('href').split('?')[0].replace(/\/$/, '').split('/').pop();
      var p = window.FUOCO_PROP[slug];
      if (!p) return;
      var el = document.createElement('p');
      el.className = 'fv-prop-card';
      el.textContent = p;
      h.parentNode.insertBefore(el, h.nextSibling);
      /* Combos y trío: tarjetita "Envío gratis" con camioncito, debajo del 10% OFF de la foto. */
      if (/^(combo|trio)/.test(slug)) {
        var w = h.parentNode;
        while (w && w !== document.body && !w.querySelector('img')) w = w.parentNode;
        var off = w && w.querySelector('[class*="product-offer"]');
        var box = off ? off.parentNode : w && w.querySelector('img') && w.querySelector('img').parentNode;
        if (box && !box.querySelector('.fv-gratis-card')) {
          var g = document.createElement('span');
          g.className = 'fv-gratis-card background--primary contrast_text--primary';
          g.innerHTML = CAMION + '\x3cspan class="fv-gr-env">Envío \x3c/span>gratis';
          if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
          var cs = off && getComputedStyle(off);
          g.style.top = off ? (off.offsetTop + off.offsetHeight + 4) + 'px' : '8px';
          g.style.right = cs && cs.right !== 'auto' ? cs.right : '0px';
          box.appendChild(g);
        }
      }
    });
  }
  function iniciar() {
    marcar();
    var t;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(marcar, 150); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();

/* =====================================================================
   Checkout: las opciones de envío de Andreani en recuadro verde
   con la tarjetita "Opción favorita" (igual que en la ficha).
   ===================================================================== */
(function () {
  if (!/^\/checkout/.test(location.pathname)) return;
  document.head.insertAdjacentHTML('beforeend', '\x3cstyle>' +
    '.fs-andreani-co{outline:2px solid #2e7d4f!important;outline-offset:-2px;border-radius:4px;background:rgba(46,125,79,.06)!important}' +
    '.fs-andreani-co{position:relative!important;padding-top:22px!important}' +
    '.fs-fav-co{position:absolute;top:0;left:0;padding:2px 10px;border-radius:3px 0 8px 0;background:#2e7d4f;color:#fff;font:700 10px/1.6 "DM Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;pointer-events:none;z-index:1}' +
    '\x3c/style>');
  function esAndreani(el) {
    var img = el.querySelector('img');
    return (img && /andreani/i.test(img.src + ' ' + (img.alt || ''))) || /andreani/i.test(el.textContent);
  }
  function marcar() {
    [].forEach.call(document.querySelectorAll('input[type="radio"]'), function (r) {
      /* Sube hasta la caja de la opción: la primera que tenga solo este radio. */
      var c = r.closest('label') || r.parentElement;
      var n = 0;
      while (c && c.parentElement && 6 > n && c.parentElement.querySelectorAll('input[type="radio"]').length === 1) { c = c.parentElement; n++; }
      if (!c || c === document.body || c.querySelector('.header-announcement,header,form') || c.offsetHeight > 220) return;
      if (c.classList.contains('fs-andreani-co') || !esAndreani(c)) return;
      c.classList.add('fs-andreani-co');
      if (!c.querySelector('.fs-fav-co')) c.insertAdjacentHTML('afterbegin', '\x3cspan class="fs-fav-co">Opción favorita\x3c/span>');
    });
  }
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(marcar, 150); }).observe(document.documentElement, { childList: true, subtree: true });
  marcar();
})();


/* =====================================================================
   AUDITORÍA (11/12)
   A. Combos y trío: la etiqueta "% OFF" de la foto pasa a "Ahorrás $X"
      (el % se confundía con el 10% por transferencia).
   B. Inicio: los que más venden primero (lapislázuli, volcánica, combos).
   C. Inicio: franja con la promesa de marca antes de la colección.
   D. Inicio: "Nuestra historia" corta + preguntas frecuentes antes del pie.
   ===================================================================== */
(function () {
  var PRIMEROS = ['pulsera-de-lapislazuli', 'pulsera-de-piedra-volcanica', 'combo-fuego-piedra-volcanica-ojo-de-tigre', 'combo-noche-obsidiana-piedra-de-la-luna', 'combo-ocaso-obsidiana-ojo-de-tigre', 'combo-mar-lapislazuli-piedra-de-la-luna'];
  var FAQ = [
    ['¿Las piedras son naturales?', 'Sí. Trabajamos con piedra 100% natural: por eso cada pieza tiene su propio tono y su propia veta, y ninguna es igual a otra. La única excepción es la pulsera 7 chakras, que combina piedras de colores.'],
    ['¿Me la puedo mojar?', 'Sí. La piedra, el cierre y la cadena de acero quirúrgico son resistentes al agua. No hace falta sacártela para bañarte.'],
    ['¿Cómo sé mi talle?', 'En cada pulsera, en Medidas y talle, tenés la tabla y un video corto de cómo medirte la muñeca. Si te queda mal, te la rearmamos a tu medida sin costo de armado.'],
    ['¿Cuánto tarda en llegar?', 'La despachamos en hasta 5 días hábiles por Andreani o Correo Argentino, a todo el país, y te pasamos el número de seguimiento. También podés retirarla sin cargo en Parque Avellaneda, CABA.'],
    ['¿Cuánto sale el envío?', 'Una pieza: sucursal Andreani a $3.500. Dos o más piezas, o cualquier combo: envío gratis.'],
    ['¿Qué pasa si se corta?', 'Te la rearmamos sin cargo. Solo necesitamos todas las cuentas (o la piedra, en los colgantes).'],
    ['¿Es para regalar?', 'Sí. Va en su caja, con la tarjeta que cuenta la historia de la piedra. Si es regalo y no sabés el talle, escribinos y te ayudamos a elegirlo.'],
    ['¿Cómo pago?', 'Con tarjeta o Mercado Pago, o por transferencia con 10% OFF. Si retirás, también en efectivo con 10% OFF.']
  ];
  var css = document.createElement('style');
  css.textContent =
    '.fa-promesa{background:#1a1410;color:#efe6d8;text-align:center;padding:22px 20px}' +
    '.fa-promesa p{margin:0;font-family:Syne,sans-serif;font-weight:700;font-size:20px;letter-spacing:.02em;line-height:1.3}' +
    '.fa-promesa small{display:block;margin-top:6px;font:400 13px/1.4 "DM Sans",sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.75}' +
    '.fa-sec{max-width:880px;margin:0 auto;padding:48px 20px;font-family:"DM Sans",sans-serif;color:#1a1410}' +
    '.fa-sec h2{margin:0 0 18px;font-family:Syne,sans-serif;font-weight:800;font-size:26px;letter-spacing:.04em;text-transform:uppercase;text-align:center}' +
    '.fa-hist{display:grid;gap:14px;font-size:16px;line-height:1.65;text-align:center}' +
    '.fa-hist p{margin:0}.fa-hist b{color:#c2502e}' +
    '.fa-faq{border-top:1px solid rgba(26,20,16,.18)}' +
    '.fa-faq details{border-bottom:1px solid rgba(26,20,16,.18)}' +
    '.fa-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:16px 2px;font-weight:700;font-size:16px}' +
    '.fa-faq summary::-webkit-details-marker{display:none}' +
    '.fa-faq summary::after{content:"+";font-size:22px;font-weight:400;margin-left:12px}' +
    '.fa-faq details[open] summary::after{content:"−"}' +
    '.fa-faq details p{margin:0;padding:0 2px 16px;font-size:15px;line-height:1.6;color:#3b332d}' +
    '@media(max-width:639px){.fa-promesa p{font-size:17px}.fa-sec{padding:36px 18px}.fa-sec h2{font-size:21px}}';
  (document.head || document.documentElement).appendChild(css);

  function num(t) { return parseInt(String(t).replace(/[^\d]/g, ''), 10) || 0; }
  function slugDe(card) {
    var a = card.querySelector('a[href]');
    return a ? a.getAttribute('href').split('?')[0].replace(/\/$/, '').split('/').pop() : '';
  }
  /* A */
  function ahorro() {
    [].forEach.call(document.querySelectorAll('[class*="product-offer"]'), function (o) {
      if (o.getAttribute('data-fa')) return;
      var card = o.closest('[class*="product-wrapper"]');
      if (!card || !/^(combo|trio)/.test(slugDe(card))) return;
      var pr = card.querySelector('[class*="product-price"]');
      var del = pr && pr.querySelector('del');
      if (!del) return;
      var antes = num(del.textContent), ahora = num(pr.textContent.replace(del.textContent, ''));
      if (!(antes > ahora)) return;
      o.setAttribute('data-fa', '1');
      o.textContent = 'Ahorrás $' + (antes - ahora).toLocaleString('es-AR');
    });
  }
  /* B */
  function ordenar() {
    if (location.pathname !== '/') return;
    var grid = document.querySelector('.block-products-feed__products');
    if (!grid || grid.getAttribute('data-fa')) return;
    grid.setAttribute('data-fa', '1');
    var cards = [].slice.call(grid.children);
    PRIMEROS.slice().reverse().forEach(function (sl) {
      var c = cards.filter(function (x) { return slugDe(x) === sl; })[0];
      if (c) grid.insertBefore(c, grid.firstChild);
    });
  }
  /* C y D */
  function secciones() {
    if (location.pathname !== '/' || document.querySelector('.fa-promesa')) return;
    /* Va antes de "Toda la colección" (fuera de la primera pantalla) para no mover nada al cargar. */
    var hero = document.querySelector('.block-products-feed');
    if (hero) {
      var p = document.createElement('div');
      p.className = 'fa-promesa';
      p.innerHTML = '\x3cp>Piedras naturales nacidas del fuego de la tierra.\x3c/p>\x3csmall>Armadas a mano, una por una, en Buenos Aires\x3c/small>';
      hero.parentNode.insertBefore(p, hero);
    }
    var info = document.querySelector('.block-purchase-info');
    if (!info) return;
    var h = document.createElement('section');
    h.className = 'fa-sec';
    h.innerHTML = '\x3ch2>Nuestra historia\x3c/h2>\x3cdiv class="fa-hist">' +
      '\x3cp>Fuoco nació en 2023 del sueño de \x3cb>dos primos\x3c/b> que querían viajar de mochileros por Latinoamérica y bancarse el viaje vendiendo lo que hacían con las manos.\x3c/p>' +
      '\x3cp>El viaje quedó pendiente. Las piedras se quedaron. Hoy el artesano arma cada pieza a mano, cuenta por cuenta, en Buenos Aires, y elige las piedras de los colgantes una por una, por su forma y su veta.\x3c/p>' +
      '\x3cp>No vendemos promesas mágicas: vendemos piedras reales, con historia, hechas para usarse todos los días.\x3c/p>\x3c/div>';
    var f = document.createElement('section');
    f.className = 'fa-sec';
    f.innerHTML = '\x3ch2>Preguntas frecuentes\x3c/h2>\x3cdiv class="fa-faq">' + FAQ.map(function (q) {
      return '\x3cdetails>\x3csummary>' + q[0] + '\x3c/summary>\x3cp>' + q[1] + '\x3c/p>\x3c/details>';
    }).join('') + '\x3c/div>';
    info.parentNode.insertBefore(h, info);
    info.parentNode.insertBefore(f, info);
  }
  /* Empretienda no deja cambiar el título del inicio (arma "Tienda online de Fuoco"): se cambia acá. */
  if (location.pathname === '/') document.title = 'Fuoco · Pulseras y colgantes de piedras naturales hechas a mano';
  function correr() { ahorro(); ordenar(); secciones(); }
  function iniciar() {
    correr();
    var t;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(ahorro, 200); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.FUOCO_FAQ = FAQ;
})();

/* =====================================================================
   CATEGORÍA COMBOS (18/12): franja con el porqué del combo arriba de la
   grilla y el Combo Mar al final (pedido de Nahuel). Solo con el orden
   por defecto (sin ?orden elegido por el cliente).
   ===================================================================== */
(function () {
  if (!/^\/combos\/?$/.test(location.pathname)) return;
  var ULTIMOS = ['combo-mar-lapislazuli-piedra-de-la-luna'];
  var css = document.createElement('style');
  css.textContent =
    '.fa-combos-intro{margin:4px 0 26px;padding:22px 24px;background:#0E0C0B;color:#efe6d8;border-radius:4px;text-align:center}' +
    '.fa-combos-intro h2{margin:0 0 8px;font-family:Syne,sans-serif;font-weight:800;font-size:22px;letter-spacing:.02em;text-transform:uppercase;color:#efe6d8}' +
    '.fa-combos-intro p{margin:0 auto;max-width:640px;font-family:"DM Sans",sans-serif;font-size:15px;line-height:1.5;color:#efe6d8}' +
    '.fa-combos-intro p b{color:#e0673f}' +
    '@media(max-width:767px){.fa-combos-intro{padding:18px 16px}.fa-combos-intro h2{font-size:18px}.fa-combos-intro p{font-size:14px}}';
  document.head.appendChild(css);
  function slugDe(card) {
    var a = card.querySelector('a[href]');
    return a ? a.getAttribute('href').split('?')[0].replace(/\/+$/, '').split('/').pop() : '';
  }
  function correr() {
    var head = document.querySelector('.category-feed__head');
    var grid = document.querySelector('.category-feed .products-feed__products');
    if (!head || !grid) return false;
    if (!document.querySelector('.fa-combos-intro')) {
      var d = document.createElement('div');
      d.className = 'fa-combos-intro';
      d.innerHTML = '\x3ch2>Dos piedras que se completan\x3c/h2>\x3cp>Ahorrás \x3cb>hasta $20.900\x3c/b> frente a comprarlas por separado y \x3cb>el envío corre por nuestra cuenta\x3c/b>. Usalas juntas o regalá una.\x3c/p>';
      head.parentNode.insertBefore(d, head.nextSibling);
    }
    if (!location.search && !grid.getAttribute('data-fa')) {
      grid.setAttribute('data-fa', '1');
      [].slice.call(grid.children).forEach(function (c) {
        if (ULTIMOS.indexOf(slugDe(c)) >= 0) grid.appendChild(c);
      });
    }
    return true;
  }
  var n = 0;
  (function loop() { if (!correr() && 30 > n++) setTimeout(loop, 300); })();
})();
