/* =====================================================================
   FUOCO · Mejoras del checkout (Envío, Pago, Revisión)
   Solo corre en /checkout. Los estilos generales del checkout están en inicio.js.
   1. Recuerda los datos del cliente en SU navegador (si deja la casilla
      tildada) y los completa solos en la próxima compra. No se guarda el DNI.
   2. Botón "Continuar con Google": completa email, nombre y apellido.
      Apagado hasta poner GOOGLE_ID.
   3. Aviso antes de pasar a Mercado Pago y pantalla de "te estamos llevando".
   4. En celu: resumen de la compra arriba, envío gratis y garantía a la vista,
      y menos distracciones.
   El checkout de Empretienda está hecho en React: acá solo se agregan
   elementos propios al lado de los suyos, nunca se mueven ni se borran.
   Ojo: no usar el signo menor en los textos con etiquetas; usar \x3c.
   ===================================================================== */
(function () {
  if (!/^\/checkout\/?$/.test(location.pathname) || window.__fuocoCheckout) return;
  window.__fuocoCheckout = true;

  /* ============================ AJUSTES ============================ */
  var GOOGLE_ID = '';             // ID de cliente de Google Cloud (termina en .apps.googleusercontent.com). Vacío = sin botón.
  var ENVIO_GRATIS_DESDE = 43500; // igual que en compra-sugerida.js
  var DIAS_RECORDAR = 180;        // después de este tiempo los datos guardados se borran
  /* ========================== FIN AJUSTES ========================== */

  var CLAVE = 'fuoco_datos';
  var MERCADO_PAGO = 1; // id del medio de pago en Empretienda

  /* Campo guardado -> id del input, en qué caso se completa y pista para el autocompletado del navegador. */
  var CAMPOS = {
    email:   { id: 'contact_email', auto: 'email' },
    nombre:  { id: 'contact_name', auto: 'given-name' },
    apellido:{ id: 'contact_surname', auto: 'family-name' },
    tel:     { id: 'contact_phone', auto: 'tel' },
    cp:      { id: 'shipment_zip_code', auto: 'postal-code' },
    /* La dirección solo se completa si el código postal es el mismo de la vez pasada. */
    calle:   { id: 'shipment_street_name', dir: true },
    numero:  { id: 'shipment_street_number', dir: true },
    piso:    { id: 'shipment_floor', dir: true },
    depto:   { id: 'shipment_apartment', dir: true },
    ciudad:  { id: 'shipment_city', dir: true, auto: 'address-level2' },
    provincia: { id: 'shipment_state', dir: true }
  };

  function $(id) { return document.getElementById(id); }
  function logueado() { return !!(window.customer && window.customer['in']); }
  function paso() {
    var t = document.querySelector('.checkout__tab.uk-active');
    return t ? parseInt(t.textContent, 10) : 0;
  }
  function crear(id, html, clase) {
    var d = document.createElement('div');
    d.id = id;
    if (clase) d.className = clase;
    d.innerHTML = html;
    return d;
  }
  function sacar(id) { var e = $(id); if (e) e.remove(); }

  /* ------------------------- Datos guardados ------------------------- */
  function leer() {
    try {
      var d = JSON.parse(localStorage.getItem(CLAVE)) || {};
      if (d.t && Date.now() - d.t > DIAS_RECORDAR * 864e5) { borrar(); return {}; }
      return d;
    } catch (e) { return {}; }
  }
  function borrar() { try { localStorage.removeItem(CLAVE); } catch (e) {} }
  function guardar(d) {
    d.t = Date.now();
    try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) {}
  }

  var datos = logueado() ? {} : leer();
  var hechos = {};     // campos que ya se intentaron completar (no se vuelve a pisar lo que borre el cliente)
  var completo = false; // se completó algo guardado: mostrar el aviso
  var recordar = true;
  var pendiente = null; // datos leídos al tocar Continuar, se guardan recién si el paso 1 fue válido

  function poner(el, valor) {
    var proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, valor);
    el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
  }

  /* Después de buscar los envíos el input del código postal desaparece y queda el link "Cambiar CP1407". */
  function cpActual() {
    var cp = $(CAMPOS.cp.id), btn = $('checkout__edit-zip-code-btn');
    return cp ? cp.value : ((btn && btn.textContent.match(/\d{4}/)) || [''])[0];
  }

  function completar() {
    Object.keys(CAMPOS).forEach(function (k) {
      var c = CAMPOS[k], el = $(c.id);
      if (!el) return;
      if (c.auto && el.getAttribute('autocomplete') !== c.auto) el.setAttribute('autocomplete', c.auto);
      if (hechos[k] || !datos[k]) return;
      if (c.dir) {
        if (!datos.cp || cpActual() !== String(datos.cp)) return;
      }
      hechos[k] = true;
      if (el.disabled || (el.value && el.tagName !== 'SELECT')) return;
      poner(el, datos[k]);
      if (!datos.deGoogle || k !== 'email') completo = completo || !!datos.t;
      /* Con el código postal puesto, busca los envíos sin que tenga que tocar Buscar. */
      if (k === 'cp') setTimeout(function () { var b = $('search-shipments'); if (b && !b.disabled) b.click(); }, 80);
    });
  }

  function casillaRecordar() {
    var b = $('step-1');
    if (!b || $('fk-recordar') || logueado()) return;
    var area = b.closest('.checkout__button-area');
    var d = crear('fk-recordar', '\x3clabel>\x3cinput type="checkbox">\x3cspan>Recordar mis datos en este dispositivo para la próxima compra\x3c/span>\x3c/label>');
    var i = d.querySelector('input');
    i.checked = recordar;
    i.addEventListener('change', function () { recordar = i.checked; });
    area.parentNode.insertBefore(d, area);
  }

  function avisoCompletado() {
    if (paso() !== 1 || !completo) { sacar('fk-completo'); return; }
    if ($('fk-completo')) return;
    var f = document.querySelector('.checkout__fields');
    if (!f) return;
    var d = crear('fk-completo', '\x3cspan>Completamos tus datos de la última compra. Revisalos antes de seguir.\x3c/span> \x3cbutton type="button">Borrarlos\x3c/button>');
    d.querySelector('button').addEventListener('click', function () {
      borrar();
      datos = {};
      completo = false;
      recordar = false;
      var r = document.querySelector('#fk-recordar input');
      if (r) r.checked = false;
      Object.keys(CAMPOS).forEach(function (k) {
        var el = $(CAMPOS[k].id);
        if (el && !el.disabled && el.tagName !== 'SELECT') poner(el, '');
      });
      d.remove();
    });
    f.insertBefore(d, f.firstChild);
  }

  /* ------------------------------ Google ------------------------------ */
  /* Google no deja iniciar sesión dentro del navegador de Instagram o Facebook: ahí no se muestra. */
  var EN_APP = /Instagram|FBAN|FBAV|FB_IAB|; wv\)/i.test(navigator.userAgent);
  var googleListo = false;

  function leerCredencial(jwt) {
    var b = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    var bytes = Uint8Array.from(atob(b), function (c) { return c.charCodeAt(0); });
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function conGoogle(r) {
    var g;
    try { g = leerCredencial(r.credential); } catch (e) { return; }
    var nuevos = { email: g.email, nombre: g.given_name, apellido: g.family_name };
    Object.keys(nuevos).forEach(function (k) {
      if (!nuevos[k]) return;
      datos[k] = nuevos[k];
      hechos[k] = true;
      var el = $(CAMPOS[k].id);
      if (el && !el.disabled) poner(el, nuevos[k]); else hechos[k] = false;
    });
    datos.deGoogle = true;
    var c = $('fk-google');
    if (c) c.innerHTML = '\x3cp>Listo, completamos tu nombre y tu email con Google.\x3c/p>';
  }
  function botonGoogle() {
    if (!GOOGLE_ID || EN_APP || logueado()) return;
    if (paso() !== 1) { sacar('fk-google'); return; }
    if ($('fk-google')) return;
    var f = document.querySelector('.checkout__fields');
    if (!f) return;
    var c = crear('fk-google', datos.deGoogle ? '' : '\x3cdiv>\x3c/div>\x3cp>o completá tus datos\x3c/p>');
    f.insertBefore(c, f.firstChild);
    if (datos.deGoogle) return;
    function dibujar() {
      if (!googleListo) {
        window.google.accounts.id.initialize({ client_id: GOOGLE_ID, callback: conGoogle });
        googleListo = true;
      }
      window.google.accounts.id.renderButton(c.firstChild, { theme: 'outline', size: 'large', text: 'continue_with', locale: 'es-419', width: Math.min(c.offsetWidth, 400) });
    }
    if (window.google && window.google.accounts) { dibujar(); return; }
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = dibujar;
    s.onerror = function () { c.style.display = 'none'; };
    document.head.appendChild(s);
  }

  /* --------------------------- Mercado Pago --------------------------- */
  var medios = window.payment_methods || [];
  var mp = null;
  for (var m = 0; medios.length > m; m++) if (medios[m].id === MERCADO_PAGO) mp = medios[m];
  /* Con "online" el botón final usa step_finish_btn_online en vez de "Finalizar". */
  if (mp) mp.online = true;
  if (window.checkout_labels) {
    window.checkout_labels.step_next_btn = 'Continuar';
    window.checkout_labels.step_finish_btn = 'Confirmar pedido';
    window.checkout_labels.step_finish_btn_online = 'Ir a Mercado Pago';
  }
  var pagaConMP = false;

  function avisoMP() {
    var b = $('step-3');
    if (!b || !pagaConMP || $('fk-mp')) return;
    var area = b.closest('.checkout__button-area');
    var logos = (mp && mp.icons || []).slice(0, 4).map(function (u) { return '\x3cimg src="' + u + '" alt="">'; }).join('');
    area.parentNode.insertBefore(crear('fk-mp',
      '\x3cdiv class="fk-mp-t">\x3csvg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\x3crect x="4" y="11" width="16" height="10" rx="2"/>\x3cpath d="M8 11V7a4 4 0 0 1 8 0v4"/>\x3c/svg>\x3cb>El pago se hace en Mercado Pago\x3c/b>\x3c/div>' +
      '\x3cp>Al tocar el botón se abre su página segura. Pagás con tarjeta o con el dinero de tu cuenta, y nosotros nunca vemos los datos de tu tarjeta.\x3c/p>' +
      '\x3cdiv class="fk-mp-l">' + logos + '\x3c/div>'), area);
  }

  function pantallaMP() {
    if ($('fk-yendo')) return;
    document.body.appendChild(crear('fk-yendo', '\x3cdiv>\x3ci>\x3c/i>\x3cb>Te estamos llevando a Mercado Pago\x3c/b>\x3cp>Tarda unos segundos. No cierres esta página.\x3c/p>\x3c/div>'));
    /* Si el pedido falla, Empretienda vuelve a habilitar el botón: se saca la pantalla para que se lea el error. */
    var reloj = setInterval(function () {
      var b = $('step-3');
      if (b && b.disabled) return;
      clearInterval(reloj);
      sacar('fk-yendo');
    }, 700);
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) sacar('fk-yendo'); });

  /* Se escucha antes que React para leer los campos mientras todavía están en pantalla. */
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.querySelector('#step-1')) {
      var viejos = logueado() ? {} : leer();
      pendiente = {};
      Object.keys(CAMPOS).forEach(function (k) {
        var el = $(CAMPOS[k].id);
        var v = k === 'cp' ? cpActual() : el ? el.value.trim() : (viejos[k] || '');
        if (v) pendiente[k] = v;
      });
    } else if (f.querySelector('#step-2')) {
      var r = f.querySelector('.payment_option_radio:checked');
      pagaConMP = !!r && parseInt(r.value, 10) === MERCADO_PAGO;
    } else if (f.querySelector('#step-3') && pagaConMP) {
      pantallaMP();
    }
  }, true);

  function guardarSiPaso() {
    if (!pendiente || paso() !== 2) return;
    if (!logueado()) { if (recordar) guardar(pendiente); else borrar(); }
    pendiente = null;
  }

  /* ------------------------- Resumen y orden ------------------------- */
  function resumen() {
    var marca = document.querySelector('.checkout__brand-container');
    var lista = document.querySelector('#cart-sidenav .checkout__detail-list');
    if (!marca || !lista) return;
    var caja = $('fk-resumen');
    if (!caja) {
      caja = crear('fk-resumen',
        '\x3cbutton type="button" aria-expanded="false">\x3cimg alt="">\x3cspan class="fk-r-n">\x3c/span>\x3cb>\x3c/b>\x3c/button>' +
        '\x3cdiv class="fk-r-d" hidden>\x3c/div>\x3cp class="fk-r-c">\x3c/p>');
      caja.querySelector('button').addEventListener('click', function () {
        var d = caja.querySelector('.fk-r-d');
        d.hidden = !d.hidden;
        this.setAttribute('aria-expanded', String(!d.hidden));
      });
      marca.parentNode.insertBefore(caja, marca.nextSibling);
    }
    var firma = lista.textContent;
    if (caja.__firma === firma) return;
    caja.__firma = firma;
    var piezas = 0;
    [].forEach.call(lista.querySelectorAll('.checkout__detail-product-title'), function (p) { piezas += parseInt(p.textContent, 10) || 1; });
    var foto = lista.querySelector('.checkout__detail-product-image');
    var total = lista.querySelector('.checkout__detail-resume-price--bigger');
    var sub = lista.querySelector('.checkout__detail-resume-price');
    var img = caja.querySelector('button img');
    if (foto) img.src = foto.src; else img.remove();
    caja.querySelector('.fk-r-n').textContent = piezas === 1 ? 'Tu compra · 1 pieza' : 'Tu compra · ' + piezas + ' piezas';
    caja.querySelector('b').textContent = total ? total.textContent : '';
    var d = caja.querySelector('.fk-r-d');
    d.innerHTML = '';
    d.appendChild(lista.cloneNode(true));
    var monto = sub ? parseInt(sub.textContent.split(',')[0].replace(/\D/g, ''), 10) : 0;
    caja.querySelector('.fk-r-c').textContent = (monto >= ENVIO_GRATIS_DESDE ? 'Tenés envío gratis · ' : '') + 'Si se corta, te la rearmamos sin cargo';
  }

  /* La nota del pedido exige 20 caracteres y ocupa media pantalla: queda detrás de un link. */
  function nota() {
    var t = $('other_comments');
    if (!t || $('fk-nota')) return;
    var sec = t.closest('.uk-grid-small');
    if (!sec || t.value) return;
    var d = crear('fk-nota', '\x3cbutton type="button">+ Agregar una nota al pedido (opcional)\x3c/button>');
    sec.style.display = 'none';
    d.querySelector('button').addEventListener('click', function () {
      sec.style.display = '';
      d.style.display = 'none';
      t.focus();
    });
    sec.parentNode.insertBefore(d, sec);
  }

  document.head.insertAdjacentHTML('beforeend', '\x3cstyle id="fk-checkout">' +
    '#fk-recordar,#fk-completo,#fk-google,#fk-mp,#fk-nota,#fk-resumen,#fk-yendo{font-family:"DM Sans",sans-serif;color:#1A1410}' +
    '#fk-recordar{margin:18px 0 4px}#fk-recordar label{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.4;color:#5B4F47;cursor:pointer}#fk-recordar input{width:18px;height:18px;margin:1px 0 0;flex:none}' +
    '#fk-completo{margin:-26px 0 34px;padding:10px 12px;border-radius:4px;background:rgba(46,125,79,.09);color:#2e7d4f;font-size:14px;line-height:1.4}' +
    '#fk-completo button,#fk-nota button{padding:0;border:0;background:none;font:inherit;color:#C2502E;text-decoration:underline;cursor:pointer}' +
    '#fk-nota{margin:20px 0 4px;font-size:14px}' +
    '#fk-google{margin:-26px 0 34px;text-align:center}#fk-google>div{display:flex;justify-content:center;min-height:44px}#fk-google p{margin:10px 0 0;font-size:13px;color:#6B625B}' +
    '#fk-mp{margin:22px 0 4px;padding:14px 16px;border:1px solid #D6C9B6;border-radius:6px;background:#FFFDF9}#fk-mp p{margin:6px 0 10px;font-size:14px;line-height:1.45;color:#5B4F47}.fk-mp-t{display:flex;gap:8px;align-items:center;font-size:15px}.fk-mp-t svg{color:#2e7d4f;flex:none}.fk-mp-l{display:flex;gap:6px}.fk-mp-l img{height:22px;width:auto}' +
    '#fk-yendo{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;background:#EFE6D8;text-align:center}#fk-yendo b{display:block;font:700 18px/1.35 Syne,sans-serif}#fk-yendo p{margin:8px 0 0;font-size:15px;color:#5B4F47}#fk-yendo i{display:block;width:34px;height:34px;margin:0 auto 18px;border:3px solid #D6C9B6;border-top-color:#C2502E;border-radius:50%;animation:fk-gira .9s linear infinite}@keyframes fk-gira{to{transform:rotate(360deg)}}' +
    '#fk-resumen{display:none}' +
    '@media (max-width:959px){' +
      '#checkout__side-btn,.checkout__contact-message{display:none!important}' +
      '#fk-resumen{display:block;margin:0 0 14px;border:1px solid #D6C9B6;border-radius:6px;background:#F5EEE3;overflow:hidden}' +
      '#fk-resumen>button{display:flex;align-items:center;gap:10px;width:100%;padding:10px 14px;border:0;background:none;font:500 14px/1.3 "DM Sans",sans-serif;color:#1A1410;text-align:left;cursor:pointer}' +
      '#fk-resumen>button img{width:38px;height:38px;border-radius:4px;object-fit:cover}#fk-resumen>button b{margin-left:auto;font-size:16px;white-space:nowrap}' +
      '.fk-r-n:after{content:"";display:inline-block;width:6px;height:6px;margin:0 0 3px 9px;border:solid #C2502E;border-width:0 2px 2px 0;transform:rotate(45deg)}[aria-expanded=true] .fk-r-n:after{transform:rotate(225deg);margin-bottom:-1px}' +
      '.fk-r-d{padding:0 14px 8px}.fk-r-d ul{margin:0;padding:0;list-style:none}' +
      '#fk-resumen .fk-r-c{margin:0;padding:8px 14px;border-top:1px solid #D6C9B6;background:rgba(46,125,79,.09);font-size:13px;line-height:1.35;color:#2e7d4f}' +
    '}' +
    '\x3c/style>');

  function todo() {
    guardarSiPaso();
    completar();
    casillaRecordar();
    botonGoogle();
    avisoCompletado();
    avisoMP();
    resumen();
    nota();
  }
  var t;
  function pronto() { clearTimeout(t); t = setTimeout(function () { try { todo(); } catch (e) {} }, 60); }
  new MutationObserver(pronto).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  pronto();
})();
