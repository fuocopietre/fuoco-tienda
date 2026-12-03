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
      '.pswp{--pswp-bg:#1a1410}';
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
  var abriendo = false;
  function abrir(src) {
    if (abriendo) return;
    abriendo = true;
    var lista = fotos();
    var idx = Math.max(0, lista.indexOf(src));
    Promise.all([cargarPswp(), Promise.all(lista.map(medidas))]).then(function (r) {
      var pswp = new r[0]({
        dataSource: r[1], index: idx,
        bgOpacity: 1, wheelToZoom: true, showHideAnimationType: 'fade',
        secondaryZoomLevel: 2.5, maxZoomLevel: 4,
        closeTitle: 'Cerrar', zoomTitle: 'Zoom', arrowPrevTitle: 'Anterior', arrowNextTitle: 'Siguiente',
        errorMsg: 'No se pudo cargar la foto'
      });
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
    p = { img: img, clon: c, fondo: f, d0: dist(e.touches), m0: m, escala: 1 };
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
    setTimeout(function () { q.img.style.visibility = ''; q.clon.remove(); q.fondo.remove(); }, 260);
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
