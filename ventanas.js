/* =====================================================================
   FUOCO · Ventanas desplegables de la ficha de producto
   Arma las solapas Descripción / Medidas / Cuidados (solo colgantes) /
   Entregas / Cambios a partir de los títulos h3 de cada descripción.
   Los textos fijos de Cuidados, Entregas y Cambios están en TEXTOS.
   ===================================================================== */
/* Estilos */
document.head.insertAdjacentHTML("beforeend","\x3cstyle>.fuoco-acc{margin:8px 0 0;border-top:1px solid rgba(26,20,16,.18);font-family:'DM Sans',sans-serif}.fuoco-acc details{border-bottom:1px solid rgba(26,20,16,.18)}.fuoco-acc summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:18px 2px;font-family:'Syne',sans-serif;font-weight:700;font-size:17px;letter-spacing:.01em;color:#1A1410}.fuoco-acc summary::-webkit-details-marker{display:none}.fuoco-acc summary::after{content:'';width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translate(-3px,-3px);transition:transform .25s ease;flex:none;margin-left:12px}.fuoco-acc details[open] summary::after{transform:rotate(-135deg) translate(-3px,-3px)}.fuoco-acc .fuoco-acc__body{padding:0 2px 18px;font-size:15px;line-height:1.6;color:#2B231D}.fuoco-acc .fuoco-acc__body p{margin:0 0 10px}.fuoco-acc .fuoco-acc__body ul{margin:0 0 10px;padding-left:18px}.fuoco-acc .fuoco-acc__body li{margin-bottom:6px}.fuoco-acc .fuoco-acc__body a{color:#B8461B;text-decoration:underline}.fuoco-video{margin:0 0 16px}@media (min-width:960px){.fuoco-medidas{display:grid;grid-template-columns:220px 1fr;column-gap:28px;align-items:start}.fuoco-medidas .fuoco-video{margin:0}}.fuoco-video p{margin:0 0 8px!important;font-weight:700}.fuoco-video video{display:block;width:100%;max-width:220px;aspect-ratio:9/16;border-radius:6px;background:#e9dfd0;object-fit:cover}@media (min-width:960px){.fuoco-acc-ancho{margin:48px 0 0;display:grid;grid-template-columns:1fr 1fr;column-gap:64px;align-items:start}.fuoco-acc-ancho .fuoco-acc{margin:0}}\x3c/style>");

/* Armado */
(function () {
var TEXTOS = {
cuidados:
'\x3cp>Te recomendamos \x3cstrong>sacártelo para bañarte\x3c/strong>: con el tiempo, el agua puede hacer que el capuchón tome un tono cobrizo.\x3c/p>',
entregas:
'\x3cp>Despachamos tu pedido en \x3cstrong>2 a 10 días hábiles\x3c/strong> por Correo Argentino o Andreani, a domicilio o a sucursal, a \x3cstrong>todo el país\x3c/strong>.\x3c/p>\x3cp>\x3cstrong>Envío gratis en compras desde $80.000.\x3c/strong>\x3c/p>\x3cp>Te pasamos el número de seguimiento por mail o WhatsApp. El costo lo calculás con tu código postal, más arriba.\x3c/p>\x3cp>Si estás en CABA, también podés \x3cstrong>retirarlo sin cargo\x3c/strong> en nuestro punto de entrega en Parque Avellaneda.\x3c/p>\x3cp>\x3ca href="/envios">Ver toda la info de envíos\x3c/a>\x3c/p>',
cambios:
'\x3cul>\x3cli>\x3cstrong>Cambios:\x3c/strong> hasta 15 días desde que la recibís, sin uso y en su packaging original. El envío corre por tu cuenta, o traela sin cargo a Parque Avellaneda. Por única vez.\x3c/li>\x3cli>\x3cstrong>¿Te llegó otra pieza o llegó dañada?\x3c/strong> Avisanos dentro de las 48 h y te la reponemos sin costo.\x3c/li>\x3cli>\x3cstrong>Arrepentimiento:\x3c/strong> 10 días con el Botón de arrepentimiento, al pie de la tienda. La devolución la pagamos nosotros.\x3c/li>\x3c/ul>\x3cp>\x3ca href="/cambios-y-devoluciones">Ver la política completa\x3c/a>\x3c/p>'
};
/* Títulos que ya vienen escritos dentro de la descripción */
var T_DESC = /^descripci[oó]n$/i;
var T_MEDIDAS = /^(medidas|talle|largo)/i;
var T_FUERA = /^(cuidados|entregas?|env[ií]os?|cambios)/i;
/* Por si algún producto no tiene títulos */
var INICIO_MEDIDAS = /^(elegí tu largo|elegí el largo|medidas|largo|talle)/i;
var INICIO_ENVIO = /^¿cómo es el envío/i;
var A_MEDIDA = /^¿l[oa] querés a tu medida/i;
var DESCARTAR = /env[ií]os? a todo el pa[ií]s/i;
function seccion(titulo, html, abierta) {
return '\x3cdetails'+(abierta ? ' open' : '')+'>\x3csummary>'+titulo +
'\x3c/summary>\x3cdiv class="fuoco-acc__body">'+html+'\x3c/div>\x3c/details>';
}
/* Video de cómo medir la muñeca, arriba de Medidas, solo en pulseras. */
var VIDEO_MEDIR = 'https://cdn.jsdelivr.net/gh/fuocopietre/fuoco-tienda@dffc7b5/media/como-medir-muneca';
function esPulsera() {
var t = document.querySelector('.product-vip__title');
return /pulsera|combo/i.test(t ? t.textContent : '') || /\/pulseras\//.test(location.pathname);
}
function videoMedir() {
return '\x3cdiv class="fuoco-video">\x3cp>Cómo medir tu muñeca\x3c/p>\x3cvideo src="' + VIDEO_MEDIR + '.mp4" poster="' + VIDEO_MEDIR + '.jpg" muted loop playsinline preload="none" controls>\x3c/video>\x3c/div>';
}
function esColgante() {
var t = document.querySelector('.product-vip__title');
return /colgante/i.test(t ? t.textContent : location.pathname.split('/').pop());
}
function armar(cont) {
if (cont.getAttribute('data-fuoco-acc')) return;
cont.setAttribute('data-fuoco-acc', '1');
var desc = [], medidas = [], zona = 'desc', tituloMedidas = 'Medidas';
Array.prototype.slice.call(cont.children).forEach(function (el) {
var t = (el.textContent || '').trim();
if (!t && !el.querySelector('img,iframe')) return;
if (/^H[1-6]$/.test(el.tagName)) {
if (T_DESC.test(t)) { zona = 'desc'; return; }
if (T_MEDIDAS.test(t)) { zona = 'medidas'; tituloMedidas = t; return; }
if (T_FUERA.test(t)) { zona = 'fuera'; return; }
}
if (INICIO_ENVIO.test(t)) { zona = 'fuera'; return; }
if (zona === 'fuera') return;
if (zona === 'desc' && INICIO_MEDIDAS.test(t)) { zona = 'medidas'; tituloMedidas = 'Medidas y talle'; }
if (DESCARTAR.test(t) && 40 > t.length) return;
if (A_MEDIDA.test(t)) { medidas.push(el.outerHTML); return; }
(zona === 'medidas' ? medidas : desc).push(el.outerHTML);
});
var html = '\x3cdiv class="fuoco-acc">' +
seccion('Descripción', desc.join(''), true) +
(medidas.length ? seccion(tituloMedidas, (esPulsera() ? '\x3cdiv class="fuoco-medidas">' + videoMedir() + '\x3cdiv>' + medidas.join('') + '\x3c/div>\x3c/div>' : medidas.join('')), false) : '') +
(esColgante() ? seccion('Cuidados', TEXTOS.cuidados, false) : '') +
seccion('Entregas', TEXTOS.entregas, false) +
seccion('Cambios y devoluciones', TEXTOS.cambios, false) +
'\x3c/div>';
cont.innerHTML = html;
/* El video arranca solo al abrir la ventana y se pausa al cerrarla. */
if (!window.__fuocoVideoToggle) { window.__fuocoVideoToggle = 1;
document.addEventListener('toggle', function (e) {
var v = e.target && e.target.querySelector && e.target.querySelector('.fuoco-video video');
if (!v) return;
if (e.target.open) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
}, true); }
cont.style.height = 'auto';
var grilla = document.querySelector('.product-vip__container');
if (cont.classList.contains('uk-visible@m') && grilla) {
var det = cont.querySelectorAll('details');
var ancho = document.createElement('div');
ancho.className = 'fuoco-acc-ancho uk-visible@m';
var izq = document.createElement('div'), der = document.createElement('div');
izq.className = der.className = 'fuoco-acc';
var nIzq = Math.floor(det.length / 2);
Array.prototype.forEach.call(det, function (d, i) { (nIzq > i ? izq : der).appendChild(d); });
ancho.appendChild(izq); ancho.appendChild(der);
grilla.parentNode.insertBefore(ancho, grilla.nextSibling);
cont.style.display = 'none';
}
}
function correr() {
document.querySelectorAll('.product-vip__description').forEach(armar);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', correr);
else correr();
})();

/* =====================================================================
   Ayuda para elegir y confianza junto al botón (ficha de producto)
   - Talle: arranca en 18 cm (el más común) y suma el link
     "¿Cuál es mi talle?" que abre la ventana de medidas.
   - Debajo de "Agregar al carrito": línea con hecho a mano, despacho,
     envío gratis y cambios, y botón "¿Dudas? Escribinos por WhatsApp"
     con el nombre y el link de la pieza ya escritos.
   ===================================================================== */
(function () {
var TALLE_INICIAL = '18 cm';
var WHATSAPP = '5491166052393';
var CONFIANZA = 'Hecha a mano en Buenos Aires · Despacho en 2 a 10 días hábiles\x3cbr>Envío gratis desde $80.000 · Cambios hasta 15 días';
function abrirMedidas(e) {
e.preventDefault();
var dets = document.querySelectorAll('.fuoco-acc details');
for (var i = 0; i < dets.length; i++) {
var s = dets[i].querySelector('summary');
if (s && /^(medidas|talle|largo)/i.test(s.textContent.trim()) && dets[i].offsetParent) {
dets[i].open = true;
dets[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
return;
}
}
}
/* Elige el talle recién cuando la tienda ya escucha el cambio
   (si no, el selector muestra 18 pero el carrito sumaría otro talle).
   Si el stock no acompaña el cambio, vuelve al talle original. */
/* Cuando el cliente cambia el talle, la tienda salta a la foto que tiene
   asignada esa variante (no es una foto del talle): la foto queda donde está. */
document.addEventListener('change', function (e) {
var t = e.target;
if (!t || !t.matches || !t.matches('#add_to_cart-form select[name^="atributos"]')) return;
var car = document.querySelector('.product-vip__carrousel');
var sl = car && window.UIkit && UIkit.getComponent(car, 'slider');
if (!sl || sl.__fsQuieto) return;
var mostrar = sl.show;
sl.__fsQuieto = true;
sl.show = function () {};
setTimeout(function () { sl.show = mostrar; sl.__fsQuieto = false; }, 600);
}, true);
function elegirTalle(form, sel) {
var stock = form.querySelector('input[name="stock"]');
function aplicar() {
if (sel.selectedIndex !== 0) return;
var antes = stock ? stock.value : null;
/* El salto del carrusel lo frena el escucha de 'change' de arriba. */
sel.value = TALLE_INICIAL;
sel.dispatchEvent(new Event('change', { bubbles: true }));
setTimeout(function () {
if (stock && stock.value === antes) {
sel.selectedIndex = 0;
sel.dispatchEvent(new Event('change', { bubbles: true }));
}
}, 400);
}
if (document.readyState === 'complete') setTimeout(aplicar, 300);
else window.addEventListener('load', function () { setTimeout(aplicar, 300); });
}
function ayuda() {
var form = document.getElementById('add_to_cart-form');
if (!form || form.getAttribute('data-fs-ayuda')) return;
form.setAttribute('data-fs-ayuda', '1');
var sel = form.querySelector('select[name^="atributos"]');
var lab = sel ? form.querySelector('label[for="' + sel.id + '"]') : null;
var tipo = lab ? lab.textContent.trim() : '';
if (sel && /^(talle|largo)$/i.test(tipo)) {
var op = Array.prototype.filter.call(sel.options, function (o) { return o.value === TALLE_INICIAL && !o.disabled; })[0];
if (op && sel.selectedIndex === 0) elegirTalle(form, sel);
var a = document.createElement('a');
a.href = '#';
a.className = 'fs-talle';
a.textContent = /^largo$/i.test(tipo) ? '¿Qué largo elijo?' : '¿Cuál es mi talle?';
a.style.cssText = 'float:right;font-size:13px;text-decoration:underline;color:inherit';
a.addEventListener('click', abrirMedidas);
lab.appendChild(a);
}
var btn = document.getElementById('add_to_cart-btn');
if (btn) {
var t = document.createElement('div');
t.className = 'fs-confianza';
t.style.cssText = 'margin-top:12px;font-size:13px;line-height:1.6;text-align:center;opacity:.85';
t.innerHTML = CONFIANZA;
form.appendChild(t);
var tit = document.querySelector('.product-vip__title');
var pieza = tit ? tit.textContent.trim() : document.title.split(' - ')[0];
var w = document.createElement('a');
w.className = 'fs-whatsapp';
w.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Hola! Tengo una consulta sobre la ' + pieza + ' (' + location.href.split('?')[0] + ')');
w.target = '_blank';
w.rel = 'noopener';
w.textContent = '¿Dudas? Escribinos por WhatsApp';
w.style.cssText = 'display:block;margin:12px auto 0;padding:11px 14px;max-width:320px;border:1.5px solid #1A1410;border-radius:999px;text-align:center;font-size:14px;font-weight:600;color:#1A1410;text-decoration:none';
form.appendChild(w);
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ayuda);
else ayuda();
})();

/* ---------------------------------------------------------------
   VALOR ARRIBA DEL PRECIO (03/12): gancho + bajada + 3 líneas debajo
   del título. En el celu, la descripción sube antes de "Combiná con".
   Pieza nueva = una entrada más en VALOR (clave = final del link).
---------------------------------------------------------------- */
(function () {
var AGUA = 'Cierre de acero quirúrgico · Resistente al agua';
var MANO = 'Armada a mano a tu medida, en Buenos Aires';
var VALOR = {
'pulsera-de-piedra-volcanica': ['Esta piedra fue lava', 'Se enfrió tan rápido que el gas quedó atrapado adentro. Por eso es porosa y guarda tu perfume todo el día.', ['Piedra volcánica 100% natural, cuentas de 8 mm', MANO, AGUA]],
'pulsera-de-lapislazuli': ['La piedra de Sagitario', 'Azul profundo con destellos dorados: mirar una cuenta es como asomarse al cielo de noche.', ['Lapislázuli 100% natural, cuentas de 8 mm', MANO, AGUA]],
'pulsera-de-ojo-de-tigre': ['Movela a la luz', 'La veta dorada se mueve como la mirada de un felino. Ese brillo tiene nombre: chatoyancia.', ['Ojo de tigre 100% natural, cuentas de 8 mm', MANO, AGUA]],
'pulsera-de-piedra-de-la-luna': ['Ninguna cuenta se repite', 'Tonos claros con inclusiones oscuras: cada cuenta tiene su propio dibujo.', ['Piedra de la luna 100% natural, cuentas de 8 mm', MANO, AGUA]],
'collar-de-ojo-de-tigre': ['Movelo a la luz', 'La veta dorada se mueve como la mirada de un felino. Ese brillo tiene nombre: chatoyancia.', ['Ojo de tigre 100% natural, cuentas de 8 mm', 'Armado a mano, cuenta por cuenta, en Buenos Aires', AGUA]],
'colgante-de-pirita': ['Su nombre significa fuego', 'Pyr, en griego: saca chispas al golpearla contra el metal. Brillo dorado natural, sin tratamientos.', ['Pirita 100% natural', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico']],
'colgante-de-onix-negro': ['Un espejo oscuro', 'Negro profundo, con un pulido que refleja la luz. De esas piezas que combinan con todo.', ['Ónix negro 100% natural', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico de 60 cm']],
'colgante-de-onix-cielo': ['Nubes en un cielo de invierno', 'Tonos suaves con vetas que no se repiten: cada ónix cielo tiene su propio dibujo.', ['Ónix cielo 100% natural', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico de 60 cm']],
'trio-de-colgantes': ['Tres piedras, una para cada día', 'Ojo de tigre, citrino y ónix cielo. Para usar juntos, ir rotando o repartir en regalos.', ['Tres piedras 100% naturales', 'Armados a mano en Buenos Aires', 'Cadenas de acero quirúrgico']],
'combo-fuego-piedra-volcanica-ojo-de-tigre': ['Mate + brillo', 'El negro mate de la volcánica hace brillar la veta del ojo de tigre: dos pulseras que no compiten, se completan.', ['Dos pulseras de piedra 100% natural, 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]],
'combo-noche-obsidiana-piedra-de-la-luna': ['Oscuro + claro', 'El negro espejo de la obsidiana junto a los tonos claros de la piedra de la luna: un contraste limpio.', ['Dos pulseras de piedra 100% natural, 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]],
'combo-mar-lapislazuli-piedra-de-la-luna': ['Color + neutro', 'El azul profundo del lapislázuli brilla más al lado de la piedra de la luna, clara y suave.', ['Dos pulseras de piedra 100% natural, 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]]
};
var CSS = '.fv-valor{margin:6px 0 14px}' +
'.fv-gancho{font-family:Syne,inherit;font-weight:800;text-transform:uppercase;font-size:15px;letter-spacing:.02em;color:#c2492a;margin:0 0 4px}' +
'.fv-sub{font-size:14px;line-height:1.45;color:#3b332d;margin:0 0 10px}' +
'.fv-lista{list-style:none;margin:0;padding:0;display:grid;gap:6px}' +
'.fv-lista li{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.35;color:#2a231e}' +
'.fv-lista svg{flex:none;width:16px;height:16px;margin-top:1px;stroke:#c2492a;fill:none;stroke-width:2}' +
'.fv-ahorra{display:inline-block;margin:10px 0 0;font-size:13px;font-weight:700;color:#fff;background:#c2502e;border-radius:2px;padding:3px 9px}' +
'#fv-desc{margin:18px 0 6px}';
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
function ahorro() {
try {
var s = (window.stock || [])[0];
if (s && s.s_oferta && s.s_precio_oferta && s.s_precio > s.s_precio_oferta) return s.s_precio - s.s_precio_oferta;
} catch (e) {}
return 0;
}
function valor() {
var slug = location.pathname.replace(/\/+$/, '').split('/').pop();
var v = VALOR[slug], tit = document.querySelector('h1.product-vip__title');
if (!v || !tit || document.querySelector('.fv-valor')) return;
var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
var ck = '\x3csvg viewBox="0 0 24 24">\x3cpath d="M4 12.5l5 5L20 6.5"/>\x3c/svg>';
var a = ahorro();
var div = document.createElement('div');
div.className = 'fv-valor';
div.innerHTML = '\x3cp class="fv-gancho">' + esc(v[0]) + '\x3c/p>\x3cp class="fv-sub">' + esc(v[1]) + '\x3c/p>\x3cul class="fv-lista">' +
v[2].map(function (l) { return '\x3cli>' + ck + esc(l) + '\x3c/li>'; }).join('') + '\x3c/ul>' +
(a && /^(combo|trio)/.test(slug) ? '\x3cspan class="fv-ahorra">Ahorrás ' + plata(a) + ' vs. por separado\x3c/span>' : '');
tit.parentNode.insertBefore(div, tit.nextSibling);
}
/* Celu: la descripción (con sus ventanas) va justo debajo del botón, antes de "Combiná con". */
function subirDescripcion(n) {
if (window.matchMedia && window.matchMedia('(min-width: 960px)').matches) return;
var desc = document.querySelector('.uk-hidden\\@m .product-vip__description');
var form = document.getElementById('add_to_cart-form');
if (!desc || !form || document.getElementById('fv-desc')) return;
if (!desc.querySelector('.fuoco-acc') && 15 > n) { setTimeout(function () { subirDescripcion(n + 1); }, 200); return; }
var w = document.createElement('div');
w.id = 'fv-desc';
var ancla = form.parentElement && form.parentElement.classList.contains('uk-first-column') ? form.parentElement : form;
ancla.parentNode.insertBefore(w, ancla.nextSibling);
w.appendChild(desc);
var d = desc.querySelector('details'); if (d) d.open = true;
}
function correr() { valor(); subirDescripcion(0); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', correr);
else correr();
})();
