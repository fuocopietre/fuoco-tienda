/* =====================================================================
   FUOCO · Zoom de fotos en la ficha de producto (celu)
   1. Tocar una foto la abre a pantalla completa (PhotoSwipe), con zoom
      de dedos, doble toque para agrandar y deslizar entre fotos.
   2. Pellizcar la foto en la ficha la agranda en el lugar, siguiendo los
      dedos, y vuelve a su tamaño al soltar (como en Instagram).
   Solo corre en pantallas de celu y tablet (menos de 960 px).
   ===================================================================== */
(function () {
  if (window.__fuocoZoom) return;
  window.__fuocoZoom = 1;

  var PSWP = 'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/';
  var MOVIL = '(max-width: 959px)';
  var SEL = '.product-vip__carrousel-image';

  function esMovil() { return window.matchMedia && window.matchMedia(MOVIL).matches; }
  function srcDe(img) { return img.getAttribute('src') || img.getAttribute('data-src') || ''; }

  function estilos() {
    if (document.getElementById('fz-css')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = PSWP + 'photoswipe.css';
    document.head.appendChild(l);
    var s = document.createElement('style');
    s.id = 'fz-css';
    s.textContent = SEL + '{cursor:zoom-in;touch-action:pan-y}' +
      '.fz-clon{position:fixed;z-index:2147483000;pointer-events:none;will-change:transform;box-shadow:0 10px 40px rgba(0,0,0,.35)}' +
      '.fz-fondo{position:fixed;inset:0;z-index:2147482999;background:#1a1410;opacity:0;pointer-events:none;transition:opacity .2s}' +
      '.pswp{--pswp-bg:#1a1410}' +
      '.fz-blur{position:absolute;inset:-40px;background:#1a1410 center/cover no-repeat;filter:blur(28px) brightness(.75);transform:scale(1.15);transition:background-image .3s}' +
      '.pswp__bg{display:none}' +
      '.pswp .fz-blur{z-index:0}.pswp__scroll-wrap{z-index:1}' +
      '.pswp__top-bar{height:76px}' +
      '.pswp__button--close{position:absolute;left:14px;top:16px;width:44px;height:44px;margin:0;border-radius:50%;background:rgba(0,0,0,.28)!important;display:flex;align-items:center;justify-content:center}' +
      '.pswp__button--close .pswp__icn{position:static;width:24px;height:24px}' +
      '.pswp__counter{position:absolute;right:14px;top:20px;margin:0;height:auto;line-height:1;padding:9px 14px;border-radius:20px;background:rgba(0,0,0,.28);font:600 15px "DM Sans",sans-serif;opacity:1}' +
      '.fz-puntos{position:absolute;left:0;right:0;bottom:156px;z-index:11;display:flex;justify-content:center;gap:7px;pointer-events:none}' +
      '.fz-puntos i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.45)}' +
      '.fz-puntos i.on{background:#fff}' +
      '.fz-tarjeta{position:absolute;left:12px;right:84px;bottom:14px;display:grid;grid-template-columns:56px 1fr;gap:9px;padding:8px;border-radius:10px;background:#f5efe6;color:#1a1410;font-family:"DM Sans",sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3)}' +
      '.fz-tarjeta img{width:56px;height:56px;object-fit:cover;border-radius:8px}' +
      '.fz-info p{margin:0}' +
      '.fz-tit{font-size:13px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}' +
      '.fz-lista{display:none}' +
      '.fz-precio{font-size:16px;font-weight:700;display:flex;align-items:center;gap:5px;margin-top:2px!important}' +
      '.fz-off{font-size:10.5px;font-weight:700;color:#fff;background:#2e7d4f;padding:2px 6px;border-radius:4px}' +
      '.fz-transf{font-size:11px;color:#2e7d4f;margin-top:1px!important}' +
      '.fz-botones{display:flex;gap:6px;margin-top:6px;grid-column:1/-1}' +
      '.fz-botones button{border:0;border-radius:8px;height:34px;font:600 14px "DM Sans",sans-serif;cursor:pointer}' +
      '.fz-carrito{width:42px;flex:none;background:rgba(194,80,46,.14);color:#c2502e;display:flex;align-items:center;justify-content:center}' +
      '.fz-comprar{flex:1;background:#c2502e;color:#fff}' +
      '.pswp__button--fz-compartir{position:absolute;right:6px;bottom:40px;width:72px!important;justify-content:center;z-index:12;width:auto;height:auto;padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;color:#fff;opacity:1;background:none;filter:drop-shadow(0 1px 4px rgba(0,0,0,.5))}' +
      '.pswp__button--fz-compartir span{font:600 13px "DM Sans",sans-serif;color:#fff;white-space:nowrap}';
    document.head.appendChild(s);
  }

  /* ---------------- 1. Foto a pantalla completa ---------------- */
  var PhotoSwipe = null;
  function cargarPswp() {
    if (PhotoSwipe) return Promise.resolve(PhotoSwipe);
    return import(PSWP + 'photoswipe.esm.min.js').then(function (m) { PhotoSwipe = m.default; return PhotoSwipe; });
  }
  function medidas(src) {
    return new Promise(function (ok) {
      var i = new Image();
      i.onload = function () { ok({ src: src, width: i.naturalWidth, height: i.naturalHeight }); };
      i.onerror = function () { ok({ src: src, width: 1200, height: 1500 }); };
      i.src = src;
    });
  }
  function fotos() {
    var vistas = {}, lista = [];
    document.querySelectorAll(SEL).forEach(function (img) {
      var s = srcDe(img);
      if (s && !vistas[s]) { vistas[s] = 1; lista.push(s); }
    });
    return lista;
  }
  /* Datos de la ficha para la tarjeta de abajo (como en Mercado Libre). */
  function txt(sel) { var e = document.querySelector(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function datosFicha() {
    var pv = document.querySelector('.product-vip__price-value');
    var del = pv && pv.querySelector('del');
    var precio = pv ? pv.textContent.replace(del ? del.textContent : '', '').trim() : '';
    return {
      titulo: txt('.product-vip__title'),
      lista: del ? del.textContent.trim() : '',
      precio: precio.replace(/,00$/, ''),
      off: txt('.product-vip__off-value'),
      transf: txt('.final-price').replace(/,00$/, '')
    };
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Agregar al carrito con el botón real de la ficha (respeta el largo elegido). */
  function agregar(pswp, ir) {
    pswp.close();
    var b = document.getElementById('add_to_cart-btn');
    if (!b) return;
    setTimeout(function () {
      b.click();
      if (!ir) return;
      var n = 0, t = setInterval(function () {
        var c = document.querySelector('#cart-sidenav.uk-open #fs-fin') || document.querySelector('#cart-sidenav.uk-open #start_checkout-btn');
        if (c) { clearInterval(t); setTimeout(function () { c.click(); }, 300); }
        else if (++n > 30) clearInterval(t);
      }, 300);
    }, 250);
  }

  /* Carrusel de la ficha (UIkit): lo dejamos quieto mientras hay pellizco
     o se está cerrando el visor, y después lo devolvemos a su foto. */
  var bloqueo = 0, dedos = 0, sigue = false;
  ['touchstart', 'touchend', 'touchcancel'].forEach(function (t) {
    window.addEventListener(t, function (e) {
      dedos = e.touches.length;
      if (!dedos && sigue) { sigue = false; quieto(300); }
    }, true);
  });
  function carrusel() { var c = document.querySelector('.product-vip__carrousel'); return c && window.UIkit && UIkit.getComponent(c, 'slider'); }
  function quieto(ms) { bloqueo = Math.max(bloqueo, Date.now() + ms); if (dedos) sigue = true; }
  function volverA(i) { var s = carrusel(); if (s && i >= 0 && s.index !== i) s.show(i); }
  ['pointermove', 'pointerdown'].forEach(function (t) {
    window.addEventListener(t, function (e) {
      if ((p || sigue || Date.now() < bloqueo) && e.pointerType !== 'mouse' && !(e.target.closest && e.target.closest('.pswp'))) e.stopImmediatePropagation();
    }, true);
  });
  var abriendo = false;
  function abrir(src) {
    if (abriendo) return;
    abriendo = true;
    var lista = fotos();
    var idx = Math.max(0, lista.indexOf(src));
    var d = datosFicha();
    Promise.all([cargarPswp(), Promise.all(lista.map(medidas))]).then(function (r) {
      var pswp = new r[0]({
        dataSource: r[1], index: idx,
        bgOpacity: 1, showHideAnimationType: 'fade', wheelToZoom: true,
        initialZoomLevel: function (z) { return z.panAreaSize.x / z.elementSize.x; },
        secondaryZoomLevel: function (z) { return 2.5 * z.panAreaSize.x / z.elementSize.x; },
        maxZoomLevel: function (z) { return 4 * z.panAreaSize.x / z.elementSize.x; },
        arrowPrev: false, arrowNext: false, zoom: false,
        closeTitle: 'Cerrar', errorMsg: 'No se pudo cargar la foto',
        paddingFn: function () { return { top: 76, bottom: 146, left: 0, right: 0 }; }
      });
      pswp.on('uiRegister', function () {
        /* Fondo: la misma foto, difuminada. */
        pswp.ui.registerElement({
          name: 'fz-blur', appendTo: 'root', order: 1, isButton: false,
          onInit: function (el, ps) {
            el.className = 'fz-blur';
            ps.element.insertBefore(el, ps.element.firstChild);
            var poner = function () { var it = r[1][ps.currIndex] || r[1][0]; el.style.backgroundImage = 'url("' + it.src + '")'; };
            ps.on('change', poner); poner();
          }
        });
        /* Puntitos de qué foto es. */
        pswp.ui.registerElement({
          name: 'fz-puntos', appendTo: 'root', order: 8, isButton: false,
          onInit: function (el, ps) {
            el.className = 'fz-puntos';
            el.innerHTML = r[1].map(function () { return '\x3ci>\x3c/i>'; }).join('');
            var marcar = function () { [].forEach.call(el.children, function (x, i) { x.className = i === ps.currIndex ? 'on' : ''; }); };
            ps.on('change', marcar); marcar();
          }
        });
        /* Compartir, al costado como en Mercado Libre. */
        pswp.ui.registerElement({
          name: 'fz-compartir', appendTo: 'root', order: 10, isButton: true, title: 'Compartir',
          html: '\x3csvg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">\x3cpath d="M14 5l7 6.5-7 6.5v-4c-5 0-8.5 1.5-11 5 1-5.5 4-10 11-10.5z"/>\x3c/svg>\x3cspan>Compartir\x3c/span>',
          onClick: function (e, el) {
            var url = location.href.split('#')[0].split('?')[0];
            var datos = { title: d.titulo, text: d.titulo + ' · Fuoco', url: url };
            if (navigator.share) { navigator.share(datos).catch(function () {}); return; }
            var listo = function () { var sp = el.querySelector('span'); sp.textContent = '¡Link copiado!'; setTimeout(function () { sp.textContent = 'Compartir'; }, 1800); };
            if (navigator.clipboard) navigator.clipboard.writeText(url).then(listo, function () { window.open('https://wa.me/?text=' + encodeURIComponent(d.titulo + ' ' + url), '_blank'); });
            else window.open('https://wa.me/?text=' + encodeURIComponent(d.titulo + ' ' + url), '_blank');
          }
        });
        /* Tarjeta con los detalles del producto. */
        pswp.ui.registerElement({
          name: 'fz-tarjeta', appendTo: 'root', order: 9, isButton: false,
          onInit: function (el, ps) {
            el.className = 'fz-tarjeta';
            el.innerHTML =
              '\x3cimg src="' + esc(r[1][0].src) + '" alt="">' +
              '\x3cdiv class="fz-info">' +
                '\x3cp class="fz-tit">' + esc(d.titulo) + '\x3c/p>' +
                (d.lista ? '\x3cp class="fz-lista">' + esc(d.lista.replace(/,00$/, '')) + '\x3c/p>' : '') +
                '\x3cp class="fz-precio">' + esc(d.precio) + (d.off ? ' \x3cspan class="fz-off">' + esc(d.off) + '% OFF\x3c/span>' : '') + '\x3c/p>' +
                (d.transf ? '\x3cp class="fz-transf">' + esc(d.transf) + ' con transferencia\x3c/p>' : '') +
              '\x3c/div>' +
              '\x3cdiv class="fz-botones">' +
                  '\x3cbutton type="button" class="fz-carrito" aria-label="Agregar al carrito">\x3csvg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">\x3cpath d="M3 4h2l2.4 10.2a1.5 1.5 0 0 0 1.5 1.1h8.3a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2"/>\x3ccircle cx="9.5" cy="19.5" r="1.3"/>\x3ccircle cx="17" cy="19.5" r="1.3"/>\x3cpath d="M13 9.5v4M11 11.5h4"/>\x3c/svg>\x3c/button>' +
                  '\x3cbutton type="button" class="fz-comprar">Comprar ahora\x3c/button>' +
              '\x3c/div>';
            el.querySelector('.fz-carrito').addEventListener('click', function () { agregar(ps, false); });
            el.querySelector('.fz-comprar').addEventListener('click', function () { agregar(ps, true); });
          }
        });
      });
      /* Al cerrar (también pellizcando para achicar) los dedos todavía
         apoyados no tienen que arrastrar el carrusel de la ficha. */
      pswp.on('close', function () { quieto(700); });
      pswp.on('destroy', function () { var i = pswp.currIndex; quieto(500); volverA(i); });
      pswp.init();
      abriendo = false;
    }).catch(function () { abriendo = false; });
  }

  /* ---------------- 2. Pellizco en la ficha ---------------- */
  var p = null; /* estado del pellizco */
  function dist(t) { var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); }
  function medio(t) { return { x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 }; }

  function empezar(img, e) {
    var r = img.getBoundingClientRect();
    var c = img.cloneNode();
    c.removeAttribute('class');
    c.className = 'fz-clon';
    c.src = img.currentSrc || srcDe(img);
    c.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;object-fit:' + (getComputedStyle(img).objectFit || 'cover');
    var f = document.createElement('div');
    f.className = 'fz-fondo';
    document.body.appendChild(f);
    document.body.appendChild(c);
    var m = medio(e.touches);
    c.style.transformOrigin = (m.x - r.left) + 'px ' + (m.y - r.top) + 'px';
    img.style.visibility = 'hidden';
    var sl = carrusel();
    p = { img: img, clon: c, fondo: f, d0: dist(e.touches), m0: m, escala: 1, idx: sl ? sl.index : -1 };
  }
  function mover(e) {
    var esc = Math.max(1, Math.min(4, dist(e.touches) / p.d0));
    var m = medio(e.touches);
    p.escala = esc;
    p.clon.style.transform = 'translate(' + (m.x - p.m0.x) + 'px,' + (m.y - p.m0.y) + 'px) scale(' + esc + ')';
    p.fondo.style.opacity = Math.min(.6, (esc - 1) * .6);
  }
  function terminar() {
    var q = p;
    p = null;
    q.clon.style.transition = 'transform .25s ease';
    q.clon.style.transform = 'translate(0,0) scale(1)';
    q.fondo.style.opacity = 0;
    quieto(500);
    volverA(q.idx);
    setTimeout(function () { q.img.style.visibility = ''; q.clon.remove(); q.fondo.remove(); volverA(q.idx); }, 260);
  }

  function enganchar() {
    estilos();
    var toque = null;
    /* Fase de captura: el carrusel de la tienda no se entera de los dos dedos. */
    document.addEventListener('touchstart', function (e) {
      if (!esMovil()) return;
      var img = e.target.closest && e.target.closest(SEL);
      if (!img) return;
      if (e.touches.length === 2) {
        e.preventDefault(); e.stopPropagation();
        toque = null;
        if (!p) empezar(img, e);
      } else if (e.touches.length === 1) {
        toque = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), img: img };
      }
    }, { capture: true, passive: false });
    document.addEventListener('touchmove', function (e) {
      if (p && e.touches.length === 2) { e.preventDefault(); e.stopPropagation(); mover(e); return; }
      if (toque && e.touches.length === 1) {
        var dx = e.touches[0].clientX - toque.x, dy = e.touches[0].clientY - toque.y;
        if (dx * dx + dy * dy > 100) toque = null;
      }
    }, { capture: true, passive: false });
    document.addEventListener('touchend', function (e) {
      if (p && 2 > e.touches.length) { e.stopPropagation(); terminar(); return; }
      /* Toque corto sin arrastrar = abrir la foto grande. */
      if (toque && !e.touches.length && 350 > Date.now() - toque.t) {
        var img = toque.img;
        toque = null;
        e.preventDefault();
        abrir(srcDe(img));
      }
    }, { capture: true, passive: false });
    document.addEventListener('touchcancel', function () { if (p) terminar(); toque = null; }, true);
    /* Deslizar fotos: si el gesto arranca más horizontal que vertical, la página no
       se mueve hacia arriba/abajo. Si la página se movía, el navegador cortaba el
       arrastre del carrusel y la foto volvía a la anterior ("se traba"). */
    var gesto = null;
    document.addEventListener('touchstart', function (e) {
      gesto = (e.touches.length === 1 && e.target.closest && e.target.closest('.product-vip__carrousel'))
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY, h: null } : null;
    }, { capture: true, passive: true });
    document.addEventListener('touchmove', function (e) {
      if (!gesto || p || e.touches.length !== 1) return;
      if (gesto.h === null) {
        var dx = Math.abs(e.touches[0].clientX - gesto.x), dy = Math.abs(e.touches[0].clientY - gesto.y);
        if (dx < 3 && dy < 3) return;
        gesto.h = dx >= dy * 0.8;
      }
      if (gesto.h && e.cancelable) e.preventDefault();
    }, { capture: true, passive: false });
    document.addEventListener('touchend', function (e) { if (!e.touches.length) gesto = null; }, true);
    /* Con mouse en pantallas chicas (o si no hubo touch), el clic también abre. */
    document.addEventListener('click', function (e) {
      if (!esMovil()) return;
      var img = e.target.closest && e.target.closest(SEL);
      if (!img) return;
      e.preventDefault();
      abrir(srcDe(img));
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enganchar);
  else enganchar();
})();
