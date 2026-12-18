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
'\x3cp>La piedra y la cadena de acero quirúrgico son \x3cstrong>resistentes al agua\x3c/strong>. Con el tiempo, el capuchón puede tomar un tono cobrizo: es parte del metal y le da carácter a la pieza.\x3c/p>',
entregas:
'\x3cp>Despachamos tu pedido en \x3cstrong>hasta 5 días hábiles\x3c/strong> desde la compra, por Correo Argentino o Andreani, a domicilio o a sucursal, a \x3cstrong>todo el país\x3c/strong>.\x3c/p>\x3cp>\x3cstrong>Una pieza:\x3c/strong> envío a sucursal Andreani a \x3cstrong>$3.500\x3c/strong> (a domicilio o por Correo Argentino, según la tarifa del correo para tu código postal).\x3c/p>\x3cp>\x3cstrong>Dos piezas o más, o cualquier combo: envío gratis.\x3c/strong>\x3c/p>\x3cp>Te pasamos el número de seguimiento por mail o WhatsApp.\x3c/p>\x3cp>Si estás en CABA, también podés \x3cstrong>retirarlo sin cargo\x3c/strong> en nuestro punto de entrega en Parque Avellaneda.\x3c/p>\x3cp>\x3ca href="/envios">Ver toda la info de envíos\x3c/a>\x3c/p>',
cambios:
'\x3cul>\x3cli>\x3cstrong>Garantía de rearmado:\x3c/strong> si tu pieza se corta o se desarma, te la rearmamos sin cargo. Solo necesitamos que nos traigas todas las cuentas (o la piedra, en los colgantes).\x3c/li>\x3cli>\x3cstrong>Cambio de talle:\x3c/strong> te la rearmamos a tu medida sin costo de armado. El envío lo pagamos mitad y mitad: vos una parte y nosotros la otra. También podés traerla sin cargo a Parque Avellaneda.\x3c/li>\x3cli>\x3cstrong>Cambios:\x3c/strong> hasta 15 días desde que la recibís, sin uso y en su packaging original. El envío corre por tu cuenta, o traela sin cargo a Parque Avellaneda. Por única vez.\x3c/li>\x3cli>\x3cstrong>¿Te llegó otra pieza o llegó dañada?\x3c/strong> Avisanos dentro de las 48 h y te la reponemos sin costo.\x3c/li>\x3c/ul>\x3cp>\x3ca href="/cambios-y-devoluciones">Ver la política completa\x3c/a>\x3c/p>'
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
(window.FUOCO_FAQ ? seccion('Preguntas frecuentes', window.FUOCO_FAQ.map(function (q) { return '\x3cp>\x3cstrong>' + q[0] + '\x3c/strong>\x3cbr>' + q[1] + '\x3c/p>'; }).join(''), false) : '') +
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
var CONFIANZA = 'Envío a sucursal Andreani: $3.500\x3cbr>Llevando 2 o más piezas (o un combo), el envío es gratis\x3cbr>Retiro sin cargo en Parque Avellaneda, CABA\x3cbr>10% OFF pagando con transferencia o en efectivo al retirar';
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
/* Solo se frena el salto a la foto de la variante (número). Los pases al
   deslizar ('next'/'previous') siguen: si no, la foto quedaba a mitad de camino. */
sl.show = function (i) { if (typeof i === 'number') return; return mostrar.apply(this, arguments); };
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
'pulsera-de-piedra-volcanica': ['Esta piedra fue lava', 'Se enfrió tan rápido que el gas quedó atrapado adentro. Por eso es porosa y guarda tu perfume todo el día.', ['Cuentas de piedra volcánica de 8 mm', MANO, AGUA]],
'pulsera-de-lapislazuli': ['La piedra de Sagitario', 'Azul profundo con destellos dorados: mirar una cuenta es como asomarse al cielo de noche.', ['Cuentas de lapislázuli de 8 mm', MANO, AGUA]],
'pulsera-de-ojo-de-tigre': ['Movela a la luz', 'La veta dorada se mueve como la mirada de un felino. Ese brillo tiene nombre: chatoyancia.', ['Cuentas de ojo de tigre de 8 mm', MANO, AGUA]],
'pulsera-de-piedra-de-la-luna': ['Ninguna cuenta se repite', 'Tonos claros con inclusiones oscuras: cada cuenta tiene su propio dibujo.', ['Cuentas de piedra de la luna de 8 mm', MANO, AGUA]],
'collar-de-ojo-de-tigre': ['Movelo a la luz', 'La veta dorada se mueve como la mirada de un felino. Ese brillo tiene nombre: chatoyancia.', ['Cuentas de ojo de tigre de 8 mm', 'Armado a mano, cuenta por cuenta, en Buenos Aires', AGUA]],
'colgante-de-pirita': ['Su nombre significa fuego', 'Pyr, en griego: saca chispas al golpearla contra el metal. Brillo dorado natural, sin tratamientos.', ['Piedra elegida a mano por su forma y su brillo', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico']],
'colgante-de-onix-negro': ['Un espejo oscuro', 'Negro profundo, con un pulido que refleja la luz. De esas piezas que combinan con todo.', ['Piedra elegida a mano por su forma y su brillo', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico de 60 cm']],
'colgante-de-onix-cielo': ['Nubes en un cielo de invierno', 'Tonos suaves con vetas que no se repiten: cada ónix cielo tiene su propio dibujo.', ['Piedra elegida a mano por su forma y su veta', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico de 60 cm']],
'trio-de-colgantes': ['Tres piedras, una para cada día', 'Ojo de tigre, citrino y ónix cielo. Para usar juntos, ir rotando o repartir en regalos.', ['Ojo de tigre, citrino y ónix cielo', 'Armados a mano en Buenos Aires', 'Cadenas de acero quirúrgico']],
'combo-fuego-piedra-volcanica-ojo-de-tigre': ['Mate + brillo', 'El negro mate de la volcánica hace brillar la veta del ojo de tigre: dos pulseras que no compiten, se completan.', ['Dos pulseras de cuentas de 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]],
'combo-noche-obsidiana-piedra-de-la-luna': ['Oscuro + claro', 'El negro espejo de la obsidiana junto a los tonos claros de la piedra de la luna: un contraste limpio.', ['Dos pulseras de cuentas de 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]],
'combo-mar-lapislazuli-piedra-de-la-luna': ['Color + neutro', 'El azul profundo del lapislázuli brilla más al lado de la piedra de la luna, clara y suave.', ['Dos pulseras de cuentas de 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]],
'combo-ocaso-obsidiana-ojo-de-tigre': ['Negro + dorado', 'El negro espejo de la obsidiana y la franja dorada del ojo de tigre: la luz que se va y la noche que llega.', ['Dos pulseras de cuentas de 8 mm', 'Armadas a mano a tu medida, en Buenos Aires', AGUA]],
'pulsera-de-obsidiana': ['Fuego detenido', 'Lava que se enfrió tan rápido que no llegó a cristalizar: por eso tiene ese negro de espejo.', ['Cuentas de obsidiana de 8 mm', MANO, AGUA]],
'colgante-de-amatista': ['Su nombre significa "no ebrio"', 'Los griegos tallaban copas de amatista para no perder la lucidez. Violeta natural, con su propio degradé.', ['Piedra elegida a mano por su color y su transparencia', 'Armado a mano en Buenos Aires', 'Cadena de acero quirúrgico de 60 cm']],
'pulsera-7-chakras': ['Un arcoíris en la muñeca', 'Siete piedras, siete colores: del rojo de la tierra al violeta del cielo, en una sola vuelta.', ['Siete piedras de colores, cuentas de 8 mm', MANO, AGUA]],
};
var CSS = '.fv-valor{margin:6px 0 14px}' +
'.fv-prop{margin:-2px 0 12px;font-family:Syne,sans-serif;font-weight:600;font-size:12px;letter-spacing:1.8px;text-transform:uppercase;color:#c2492a}' +
'.fv-gancho{font-family:Syne,inherit;font-weight:800;text-transform:uppercase;font-size:15px;letter-spacing:.02em;color:#c2492a;margin:0 0 4px}' +
'.fv-sub{font-size:14px;line-height:1.45;color:#3b332d;margin:0 0 10px}' +
'.fv-lista{list-style:none;margin:0;padding:0;display:grid;gap:6px}' +
'.fv-lista li{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.35;color:#2a231e}' +
'.fv-lista svg{flex:none;width:16px;height:16px;margin-top:1px;stroke:#c2492a;fill:none;stroke-width:2}' +
'.fv-ahorra{display:inline-block;margin:10px 0 0;font-size:13px;font-weight:700;color:#fff;background:#c2502e;border-radius:2px;padding:3px 9px}' +
'.fv-gratis{display:table;margin:6px 0 0;font-size:13px;font-weight:700;color:#fff;background:#2e7d4f;border-radius:2px;padding:3px 9px}' +
'#fv-desc{margin:18px 0 6px}' +
'.fv-natural{display:flex;align-items:center;gap:10px;margin:8px 0 12px;padding:9px 12px;border:1.5px solid #c2492a;border-radius:4px;background:#fbf3ea}' +
'.fv-natural svg{flex:none;width:30px;height:30px}' +
'.fv-natural b{display:block;font-family:Syne,inherit;font-weight:800;font-size:14px;letter-spacing:.04em;text-transform:uppercase;color:#1a1410;line-height:1.2}' +
'.fv-natural span{display:block;font-size:12.5px;color:#5a4e45;line-height:1.3}' +
'.fv-sello{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:18px 0 8px;text-align:center}' +
'.fv-sello div{font-size:11.5px;line-height:1.25;color:#3b332d}' +
'.fv-sello svg{display:block;margin:0 auto 6px;width:76px;height:76px;max-width:100%;color:#c2492a;overflow:visible}' +
'.fv-sello div:nth-child(1) svg{transform:rotate(-6deg)}.fv-sello div:nth-child(2) svg{transform:rotate(4deg)}.fv-sello div:nth-child(3) svg{transform:rotate(-3deg)}' +
'.fv-sello text{font-family:Syne,sans-serif;font-weight:700;font-size:9.6px;letter-spacing:.6px;fill:currentColor}' +
'.fv-sello b{display:block;font-size:12px;color:#1a1410}';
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
var sello = '\x3csvg viewBox="0 0 32 32">\x3ccircle cx="16" cy="16" r="14" fill="#c2492a"/>\x3ccircle cx="16" cy="16" r="11" fill="none" stroke="#fbf3ea" stroke-width="1" stroke-dasharray="2 2"/>\x3cpath d="M10 16.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>\x3c/svg>';
var SIN_NATURAL = { 'pulsera-7-chakras': 1 };
var natural = SIN_NATURAL[slug] ? '' : '\x3cdiv class="fv-natural">' + sello + '\x3cdiv>\x3cb>Piedra 100% natural\x3c/b>\x3cspan>El tono y la veta cambian en cada pieza.\x3c/span>\x3c/div>\x3c/div>';
/* 04/12: Nahuel pidió sacar gancho/bajada/3 líneas de arriba; quedan propiedades + sello natural (+ ahorro en combos). VALOR queda como dato. */
var prop = (window.FUOCO_PROP || {})[slug];
div.innerHTML = (prop ? '\x3cp class="fv-prop">' + esc(prop) + '\x3c/p>' : '') + natural +
(a && /^(combo|trio)/.test(slug) ? '\x3cspan class="fv-ahorra">Ahorrás ' + plata(a) + ' vs. por separado\x3c/span>' : '') +
(/^(combo|trio)/.test(slug) ? '\x3cspan class="fv-gratis">Envío gratis a todo el país\x3c/span>' : '');
tit.parentNode.insertBefore(div, tit.nextSibling);
selloConfianza(0);
}
function selloConfianza(n) {
var btn = document.getElementById('add_to_cart-btn');
if (!btn) return;
if (document.querySelector('.fv-sello')) return;
var conf = document.querySelector('#add_to_cart-form .fs-confianza');
if (!conf && 15 > n) { setTimeout(function () { selloConfianza(n + 1); }, 200); return; }
var ic = {
gem: '\x3cpath d="M6 3h12l3 6-9 12L3 9zM3 9h18M9 3l3 6 3-6"/>',
shield: '\x3cpath d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>\x3cpath d="M8.5 12l2.5 2.5 4.5-5"/>',
swap: '\x3cpath d="M4 8h14l-3-3M20 16H6l3 3"/>'
};
var s = document.createElement('div');
s.className = 'fv-sello';
var sinNat = /\/pulsera-7-chakras\/?$/.test(location.pathname);
s.innerHTML = [sinNat ? ['gem', 'HECHA A MANO · BUENOS AIRES · FUOCO · ', 'Hecha a mano', 'en Buenos Aires'] : ['gem', 'PIEDRA 100% NATURAL · GARANTIZADA · ', 'Piedra natural', 'garantizada'], ['shield', 'GARANTÍA DE REARMADO · FUOCO · ', 'Garantía', 'si se corta, la rearmamos'], ['swap', 'CAMBIO DE TALLE · SIN COSTO DE ARMADO · ', 'Cambio de talle', 'sin costo de armado']].map(function (x, i) {
var id = 'fvs' + i;
return '\x3cdiv>\x3csvg viewBox="0 0 100 100" aria-hidden="true">' +
'\x3ccircle cx="50" cy="50" r="48" fill="#fbf3ea" stroke="currentColor" stroke-width="2"/>' +
'\x3ccircle cx="50" cy="50" r="33" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2.2"/>' +
'\x3cpath id="' + id + '" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1 -80 0" fill="none"/>' +
'\x3ctext>\x3ctextPath href="#' + id + '" textLength="247" lengthAdjust="spacing">' + x[1] + '\x3c/textPath>\x3c/text>' +
'\x3cg transform="translate(35 35) scale(1.25)" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ic[x[0]] + '\x3c/g>' +
'\x3c/svg>\x3cb>' + x[2] + '\x3c/b>' + x[3] + '\x3c/div>';
}).join('');
/* 11/12: los sellos van debajo del botón, después de las líneas de envío. */
conf ? conf.parentNode.insertBefore(s, conf.nextSibling) : btn.parentNode.insertBefore(s, btn.nextSibling);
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
var comb = document.getElementById('fs-ficha');
if (comb && comb.parentNode === ancla.parentNode) ancla = comb;
ancla.parentNode.insertBefore(w, ancla.nextSibling);
w.appendChild(desc);
var d = desc.querySelector('details'); if (d) d.open = true;
}
/* MATERIALES (04/12): "Con qué está hecha", arriba de los sellos y del botón. */
var PIEDRA = { 'pulsera-de-piedra-volcanica': 'volcánica', 'pulsera-de-lapislazuli': 'lapislázuli', 'pulsera-de-ojo-de-tigre': 'ojo de tigre', 'collar-de-ojo-de-tigre': 'ojo de tigre', 'pulsera-de-piedra-de-la-luna': 'piedra de la luna', 'colgante-de-pirita': 'pirita', 'colgante-de-onix-negro': 'ónix negro', 'colgante-de-onix-cielo': 'ónix cielo', 'pulsera-de-obsidiana': 'obsidiana', 'pulsera-7-chakras': 'siete piedras de colores', 'trio-de-colgantes': 'ojo de tigre, citrino y ónix cielo', 'combo-fuego-piedra-volcanica-ojo-de-tigre': 'volcánica y ojo de tigre', 'combo-noche-obsidiana-piedra-de-la-luna': 'obsidiana y piedra de la luna', 'combo-mar-lapislazuli-piedra-de-la-luna': 'lapislázuli y piedra de la luna', 'combo-ocaso-obsidiana-ojo-de-tigre': 'obsidiana y ojo de tigre', 'colgante-de-amatista': 'amatista' };
/* Cuando Nahuel confirme el material del hilo, poner el texto acá (vacío = no se muestra la línea). */
var HILO = '';
function materiales(n) {
var btn = document.getElementById('add_to_cart-btn');
if (!btn || document.querySelector('.fv-mat')) return;
var sello = document.querySelector('.fv-sello');
if (!sello && 15 > n) { setTimeout(function () { materiales(n + 1); }, 200); return; }
var slug = location.pathname.replace(/\/$/, '').split('/').pop();
var piedra = PIEDRA[slug]; if (!piedra) return;
var colg = /^(colgante|trio)/.test(slug), varias = /^(combo|trio)/.test(slug);
var filas = colg ? [
  [varias ? 'Piedras' : 'Piedra', piedra],
  [varias ? 'Cadenas' : 'Cadena', 'acero quirúrgico, 60 cm']
] : [
  [varias ? 'Piedras' : 'Piedra', piedra + ', 8 mm'],
  [varias ? 'Cierres' : 'Cierre', 'acero quirúrgico']
];
if (!colg && HILO) filas.push(['Hilo', HILO]);
filas.push(['Armado', 'a mano, Bs. As.']);
var ancho = 0; filas.forEach(function (f) { ancho = Math.max(ancho, f[0].length); });
var m = document.createElement('div');
m.className = 'fv-mat';
m.innerHTML = '\x3cp>Fuoco · Tu pieza\x3c/p>\x3cdiv class="fv-mat-l">' + filas.map(function (f) {
  return '\x3cdiv class="fv-mat-f">\x3cb>' + f[0] + ' ' + new Array(ancho - f[0].length + 4).join('.') + ' \x3c/b>\x3ci>' + f[1] + '\x3c/i>\x3c/div>';
}).join('') + '\x3c/div>\x3csmall>' + (colg ? 'Ninguna es igual a otra.' : 'Hecha a tu medida. Ninguna es igual a otra.') + '\x3c/small>';
(sello || btn).parentNode.insertBefore(m, sello || btn);
}
var cssMat = document.createElement('style');
cssMat.textContent = '.fv-mat{position:relative;margin:8px 0 16px 6px;padding:18px 18px 14px 40px;background:#efe4d3;border:1px solid #cdb89c;border-radius:4px 16px 16px 4px;box-shadow:2px 3px 0 #e2d3bd;transform:rotate(-1deg);font-family:"Courier New",Courier,monospace;color:#2b231d}' +
'.fv-mat:before{content:"";position:absolute;left:14px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#f5ede2;border:1px solid #b9a283}' +
'.fv-mat>p{margin:0 0 8px!important;font-family:Syne,sans-serif;font-weight:800;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#1a1410}' +
'.fv-mat .fv-mat-l{display:block!important;font-size:13px;line-height:1.55;font-family:"Courier New",Courier,monospace!important}' +
'.fv-mat .fv-mat-f{display:flex!important;align-items:baseline}.fv-mat-f b,.fv-mat-f i{font:inherit!important;color:inherit;font-style:normal!important;font-weight:400!important}.fv-mat-f b{white-space:pre;flex:none}' +
'.fv-mat small{display:block;margin-top:8px;font-family:"Courier New",Courier,monospace!important;font-size:11px;color:#6b5d50}';
(document.head || document.documentElement).appendChild(cssMat);
function correr() { valor(); subirDescripcion(0); materiales(0); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', correr);
else correr();
})();

/* Fotos 2 en adelante de la ficha: la tienda les pone la imagen recién cuando
   termina de deslizar (data-src), así que mientras se desliza la foto que entra
   está vacía y aparece de golpe. Después de cargar la página les ponemos la
   imagen nosotros, de a una, para que la foto entre deslizando junto al dedo. */
(function () {
  function cargar() {
    var imgs = [].slice.call(document.querySelectorAll('.product-vip__carrousel-image')).filter(function (i) {
      return i.getAttribute('data-src') && !i.getAttribute('src');
    });
    (function sig(k) {
      if (k >= imgs.length) return;
      var img = imgs[k];
      if (img.getAttribute('src')) return sig(k + 1);
      img.decoding = 'async';
      img.addEventListener('load', function () { sig(k + 1); }, { once: true });
      img.addEventListener('error', function () { sig(k + 1); }, { once: true });
      img.setAttribute('src', img.getAttribute('data-src'));
    })(0);
  }
  function luego() { setTimeout(cargar, 200); }
  if (document.readyState === 'complete') luego();
  else window.addEventListener('load', luego);
})();


/* =====================================================================
   AUDITORÍA (11/12) · Celu: botón de compra fijo abajo.
   Aparece cuando el botón "Agregar al carrito" sale de la pantalla y
   toca el botón real (así respeta el talle elegido y los avisos).
   ===================================================================== */
(function () {
  var btn = document.getElementById('add_to_cart-btn');
  if (!btn) return;
  var css = document.createElement('style');
  css.textContent = '.fa-fijo{position:fixed;left:0;right:0;bottom:0;z-index:900;display:none;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:#efe6d8;border-top:1px solid rgba(26,20,16,.15);box-shadow:0 -4px 14px rgba(26,20,16,.08);transform:translateY(110%);transition:transform .25s}' +
    '.fa-fijo.on{transform:none}.fa-fijo div{flex:1;min-width:0;font:400 12px/1.3 "DM Sans",sans-serif;color:#3b332d}' +
    '.fa-fijo div b{display:block;font-size:16px;color:#1a1410}' +
    '.fa-fijo button{flex:none;border:0;border-radius:2px;padding:13px 18px;background:#c2502e;color:#efe6d8;font:600 14px/1 "DM Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase}' +
    '@media(max-width:959px){.fa-fijo{display:flex}}';
  document.head.appendChild(css);
  function precio() {
    var p = document.querySelector('.product-vip__price, [class*="product-vip__price"]');
    var t = p ? p.textContent : '';
    var m = t.match(/\$\s?[\d.]+/g);
    return m ? m[m.length - 1].replace(/\s/g, '') : '';
  }
  var bar = document.createElement('div');
  bar.className = 'fa-fijo';
  bar.innerHTML = '\x3cdiv>\x3cb>' + precio() + '\x3c/b>10% OFF por transferencia\x3c/div>\x3cbutton type="button">Agregar al carrito\x3c/button>';
  bar.querySelector('button').addEventListener('click', function () { btn.click(); });
  document.body.appendChild(bar);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var fuera = !en[0].isIntersecting;
      bar.classList.toggle('on', fuera);
      document.documentElement.classList.toggle('fa-fijo-on', fuera);
    }).observe(btn);
  }
  var css2 = document.createElement('style');
  css2.textContent = '.chat{transition:bottom .25s}@media(max-width:959px){html.fa-fijo-on .chat{bottom:84px!important}}';
  document.head.appendChild(css2);
})();
/* =====================================================================
   COMBOS (18/12): ficha de combos y trío más persuasiva.
   - Sin el "17% OFF" nativo (ya está el "Ahorrás $X").
   - Debajo del botón, envío gratis primero y sin la línea de $3.500.
   - Aviso de largo: las dos en el mismo largo, o distintos por WhatsApp.
   - Arriba de la descripción: por qué el combo + qué guarda cada piedra.
   - Tildes brasa en vez del ✔️ violeta (en todas las fichas).
   ===================================================================== */
(function () {
var slug = location.pathname.replace(/\/+$/, '').split('/').pop();
var esCombo = /^(combo|trio)/.test(slug);
var PIEDRAS = {
'obsidiana': ['Obsidiana', 'Protección · verdad · autoconocimiento', 'Que te mires de frente y nada te quite tu verdad.'],
'ojo de tigre': ['Ojo de tigre', 'Coraje · confianza · protección', 'Que camines con coraje y confíes en tu propio paso.'],
'volcanica': ['Piedra volcánica', 'Fuerza · raíz · renacer', 'Que tengas raíz para quedarte firme y fuego para volver a empezar.'],
'luna': ['Piedra de la luna', 'Intuición · ciclos · nuevos comienzos', 'Que confíes en tus ciclos y cada final te traiga un comienzo.'],
'lapislazuli': ['Lapislázuli', 'Verdad · sabiduría · expresión', 'Que digas tu verdad con la sabiduría de los que vinieron antes.'],
'citrino': ['Citrino', 'Alegría · abundancia · creatividad', 'Que tu alegría sea contagiosa y tus ideas encuentren su lugar.'],
'onix cielo': ['Ónix cielo', 'Calma · comunicación · serenidad', 'Que tus palabras lleguen en calma y siempre vuelvas a puerto.']
};
var ORDEN = ['ojo de tigre', 'citrino', 'onix cielo', 'volcanica', 'obsidiana', 'luna', 'lapislazuli'];
var CHECK = '\x3csvg viewBox="0 0 24 24" aria-hidden="true">\x3cpath d="M4 12.5l5 5L20 6.5"/>\x3c/svg>';
var css = document.createElement('style');
css.textContent =
'html.fa-combo .product-vip__off{display:none!important}' +
'.fa-chk{display:inline-flex;width:16px;height:16px;margin-right:8px;vertical-align:-2px}' +
'.fa-chk svg{width:16px;height:16px;stroke:#c2492a;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}' +
'.fa-largo{margin:6px 0 4px;font-size:13px;line-height:1.45;color:#3b332d}' +
'.fa-largo a{color:#c2492a;font-weight:600;text-decoration:underline}' +
'.fa-porque{margin:0 0 18px;padding:14px 16px;border:1.5px solid #c2492a;border-radius:4px;background:#fbf3ea}' +
'.fa-porque h4{margin:0 0 8px;font-family:Syne,sans-serif;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#c2492a}' +
'.fa-porque ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:5px}' +
'.fa-porque li{font-size:14px;line-height:1.4;color:#1a1614}' +
'.fa-porque .fa-p::before,.fa-porque .fa-p::after{content:none!important;display:none!important}.fa-porque .fa-p{margin:0 0 8px;font-size:14px;line-height:1.45;color:#1a1614}' +
'.fa-porque .fa-p b{font-weight:700}' +
'.fa-porque .fa-p span{display:block;font-family:Syne,sans-serif;font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#c2492a;margin:1px 0}' +
'.fa-porque .fa-p i{font-style:italic;color:#3b332d}';
document.head.appendChild(css);
if (esCombo) document.documentElement.classList.add('fa-combo');

function tildes() {
[].forEach.call(document.querySelectorAll('.fuoco-acc__body p, .product-vip__description p'), function (p) {
if (p.getAttribute('data-fa')) return;
var html = p.innerHTML;
if (!/^\s*✔️?/.test(html)) return;
p.setAttribute('data-fa', '1');
p.innerHTML = html.replace(/^\s*✔️?\s*/, '\x3cspan class="fa-chk">' + CHECK + '\x3c/span>');
});
}
function piedrasDel() {
var t = (document.querySelector('.product-vip__title') || {}).textContent || slug.replace(/-/g, ' ');
t = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
if (/^trio/.test(slug)) return ['ojo de tigre', 'citrino', 'onix cielo'];
return ORDEN.filter(function (k) { return t.indexOf(k) >= 0; });
}
function ahorro() {
var a = document.querySelector('.fv-ahorra');
var m = a && a.textContent.match(/\$\s?[\d.]+/);
return m ? m[0].replace(/\s/g, '') : '';
}
function porque() {
var bodies = [].filter.call(document.querySelectorAll('.fuoco-acc details'), function (d) {
var s = d.querySelector('summary');
return s && /^descripci/i.test(s.textContent.trim());
}).map(function (d) { return d.querySelector('.fuoco-acc__body'); });
if (!bodies.length) return false;
var trio = /^trio/.test(slug), ah = ahorro();
var li = [];
if (ah) li.push('Ahorrás ' + ah + ' frente a comprarl' + (trio ? 'os' : 'as') + ' por separado.');
li.push('Envío gratis a todo el país.');
li.push(trio ? 'Usalos juntos, rotalos o regalá uno: cada colgante se usa solo.' : 'Usalas juntas o regalá una: cada pulsera se usa sola.');
var ps = piedrasDel().map(function (k) {
var p = PIEDRAS[k];
return '\x3cdiv class="fa-p">\x3cb>' + p[0] + '\x3c/b>\x3cspan>' + p[1] + '\x3c/span>\x3ci>' + p[2] + '\x3c/i>\x3c/div>';
}).join('');
var html = '\x3ch4>Por qué en combo\x3c/h4>\x3cul>' + li.map(function (x) { return '\x3cli>\x3cspan class="fa-chk">' + CHECK + '\x3c/span>' + x + '\x3c/li>'; }).join('') + '\x3c/ul>' +
(ps ? '\x3ch4>Lo que guarda cada piedra\x3c/h4>' + ps : '');
bodies.forEach(function (b) {
if (!b || b.querySelector('.fa-porque')) return;
var d = document.createElement('div');
d.className = 'fa-porque';
d.innerHTML = html;
b.insertBefore(d, b.firstChild);
});
return true;
}
function confianza() {
var c = document.querySelector('#add_to_cart-form .fs-confianza');
if (!c) return false;
if (!c.getAttribute('data-fa')) {
c.setAttribute('data-fa', '1');
c.innerHTML = '\x3cb>Envío gratis a todo el país\x3c/b>\x3cbr>Retiro sin cargo en Parque Avellaneda, CABA\x3cbr>10% OFF pagando con transferencia o en efectivo al retirar';
}
return true;
}
function largo() {
if (/^trio/.test(slug)) return true;
var f = document.querySelector('#add_to_cart-form .field--atributos-0');
if (!f) return false;
if (document.querySelector('#add_to_cart-form .fa-largo')) return true;
var tit = (document.querySelector('.product-vip__title') || {}).textContent || 'combo';
var p = document.createElement('p');
p.className = 'fa-largo';
p.innerHTML = 'Las dos pulseras van en el mismo largo. ¿Una es para regalar? \x3ca target="_blank" rel="noopener" href="https://wa.me/5491166052393?text=' +
encodeURIComponent('Hola! Quiero el ' + tit.trim() + ' con un largo distinto para cada pulsera') + '">Escribinos\x3c/a> y te las armamos en largos distintos.';
/* en celu el campo Largo es una columna angosta: el aviso va debajo, a todo el ancho */
var hijo = f, padre = f.parentElement;
while (padre && padre.id !== 'add_to_cart-form' && padre.offsetWidth < f.offsetWidth * 1.3) { hijo = padre; padre = padre.parentElement; }
if (padre && padre.offsetWidth >= f.offsetWidth * 1.3 && hijo !== f) padre.insertBefore(p, hijo.nextSibling);
else if (padre && padre.offsetWidth >= f.offsetWidth * 1.3) f.parentNode.insertBefore(p, f.nextSibling);
else f.appendChild(p);
p.style.width = '100%';
return true;
}
var n = 0;
(function loop() {
tildes();
var ok = !esCombo || (confianza() & largo() & porque());
if (!ok && 30 > n++) setTimeout(loop, 300);
else setTimeout(tildes, 1500);
})();
})();
