/* Leo y Comprendo — lógica de la aplicación (v1.2).
   Sin conexión y sin datos personales: cada registro se asocia solo a un código.
   Fundamentos de diseño (ver tesis, cap. 2):
   - Lectura sincronizada: resalta la oración que suena (Mayer: señalización y contigüidad).
   - Ayuda en tres niveles: pista → oración resaltada → respuesta explicada (Vygotsky, Shute).
   - Actividades del nivel literal: seleccionar, localizar, completar y ordenar (MEN).
   - Glosario tocable ligado al texto (Gough y Tunmer; Furenes et al.).
   - Panel docente con diagnóstico por tipo de pregunta y por texto. */
(function () {
  'use strict';
  const VERSION = '1.5.0';
  const LS = { codigo: 'lyc_codigo', resp: 'lyc_respuestas', lec: 'lyc_lecturas', pin: 'lyc_pin', tam: 'lyc_tam', retos: 'lyc_retos' };
  const $ = (id) => document.getElementById(id);
  const textos = window.CONTENIDO;
  const EXTRA = window.EXTRA || {};
  const TIEMPOS = window.TIEMPOS || {};

  // ---------- almacenamiento seguro ----------
  const mem = {};
  function leer(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : def; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  function borrar(k) { try { localStorage.removeItem(k); } catch (e) { delete mem[k]; } }

  // ---------- utilidades de texto ----------
  // Divide un párrafo en oraciones (mismo criterio usado para calcular los tiempos del audio).
  const oracionesDe = (p) => p.split(/(?<=[.!?])\s+(?=[—¿¡A-ZÁÉÍÓÚÑ])/);
  function estructura(t) {
    // unidades: 0 = título; luego cada oración con su párrafo
    const u = [{ texto: t.titulo, parrafo: -1 }];
    t.parrafos.forEach((p, pi) => oracionesDe(p).forEach((o) => u.push({ texto: o, parrafo: pi })));
    return u;
  }
  const barajar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- estado ----------
  let codigo = leer(LS.codigo, '');
  let actual = null, items = [], iItem = 0, intento = 0, aciertosPrimer = 0;
  let lectura = null, inicioItem = 0;
  let ordenElegido = [];

  // ---------- navegación ----------
  const vistas = ['vInicio', 'vLista', 'vLectura', 'vPregunta', 'vResultado', 'vReto', 'vPin', 'vDocente'];
  function mostrar(id, titulo, atras) {
    detenerVoz();
    vistas.forEach((v) => { $(v).hidden = v !== id; });
    $('tituloBarra').textContent = titulo || 'Leo y Comprendo';
    $('btnAtras').hidden = !atras;
    $('btnAtras').onclick = atras || null;
    $('codigoBarra').textContent = (id === 'vInicio' || id === 'vPin' || id === 'vDocente') ? '' : codigo;
    window.scrollTo(0, 0);
  }

  // ---------- inicio ----------
  $('formCodigo').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const c = $('inCodigo').value.trim().toUpperCase();
    if (!/^[A-Z0-9]{2,8}$/.test(c)) { $('errCodigo').hidden = false; return; }
    $('errCodigo').hidden = true;
    codigo = c; guardar(LS.codigo, c);
    verLista();
  });
  $('btnSalir').addEventListener('click', () => { codigo = ''; borrar(LS.codigo); $('inCodigo').value = ''; mostrar('vInicio'); });

  // ---------- lista ----------
  const totalItems = (t) => t.preguntas.length + ((EXTRA[t.id] && EXTRA[t.id].actividades.length) || 0);
  function mejorPorTexto() {
    const r = leer(LS.resp, []).filter((x) => x.codigo === codigo && x.intento === 1);
    const s = {};
    r.forEach((x) => { const k = x.texto + '|' + x.sesion; s[k] = s[k] || { texto: x.texto, n: 0 }; if (x.correcta) s[k].n++; });
    const m = {};
    Object.values(s).forEach((v) => { m[v.texto] = Math.max(m[v.texto] || 0, v.n); });
    return m;
  }
  function estrellas(n, total) {
    // 5 estrellas proporcionales a los aciertos
    const e = Math.round(n / total * 5);
    let s = ''; for (let i = 0; i < 5; i++) s += i < e ? '★' : '<span class="vacia">★</span>';
    return s;
  }
  function verLista() {
    const mejor = mejorPorTexto();
    const ul = $('lista'); ul.innerHTML = '';
    textos.forEach((t, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.className = 'item';
      const hecho = t.id in mejor, tot = totalItems(t);
      b.innerHTML = '<span class="num">' + (i + 1) + '</span><span class="info"><span class="t"></span><span class="tipo"></span></span>' +
        '<span class="estrellas" aria-label="' + (hecho ? mejor[t.id] + ' de ' + tot : 'sin hacer') + '">' + (hecho ? estrellas(mejor[t.id], tot) : '') + '</span>';
      b.querySelector('.t').textContent = t.titulo;
      b.querySelector('.tipo').textContent = 'Texto ' + t.tipo.toLowerCase();
      b.addEventListener('click', () => abrirTexto(t));
      li.appendChild(b); ul.appendChild(li);
    });
    mostrar('vLista', 'Lecturas');
  }

  // ---------- dibujar el texto (oraciones + glosario) ----------
  function pintarTexto(cont, t, opt) {
    opt = opt || {};
    cont.innerHTML = '';
    const u = estructura(t);
    const glos = (EXTRA[t.id] && EXTRA[t.id].glosario) || [];
    const usadas = new Set();
    const h = document.createElement('h3'); h.textContent = t.titulo; h.dataset.u = 0; cont.appendChild(h);
    const tp = document.createElement('p'); tp.className = 'tipo-t'; tp.textContent = 'Texto ' + t.tipo.toLowerCase(); cont.appendChild(tp);
    let p = null, pAnt = -2;
    u.forEach((x, ui) => {
      if (ui === 0) return;
      if (x.parrafo !== pAnt) { p = document.createElement('p'); p.dataset.p = x.parrafo; cont.appendChild(p); pAnt = x.parrafo; }
      else p.appendChild(document.createTextNode(' '));
      const s = document.createElement('span');
      s.className = 'oracion'; s.dataset.u = ui;
      añadirConGlosas(s, x.texto, opt.glosario === false ? [] : glos, usadas);
      p.appendChild(s);
    });
    return cont;
  }
  function añadirConGlosas(nodo, texto, glos, usadas) {
    // marca la primera aparición de cada palabra del glosario
    let resto = texto;
    while (resto.length) {
      let mejor = null;
      glos.forEach((g) => {
        if (usadas.has(g.palabra)) return;
        const i = resto.toLowerCase().indexOf(g.palabra.toLowerCase());
        if (i >= 0 && (!mejor || i < mejor.i)) mejor = { i, g };
      });
      if (!mejor) { nodo.appendChild(document.createTextNode(resto)); break; }
      nodo.appendChild(document.createTextNode(resto.slice(0, mejor.i)));
      const b = document.createElement('button');
      b.className = 'glosa'; b.type = 'button';
      b.textContent = resto.substr(mejor.i, mejor.g.palabra.length);
      b.addEventListener('click', (ev) => { ev.stopPropagation(); abrirGlosa(mejor.g); });
      nodo.appendChild(b);
      usadas.add(mejor.g.palabra);
      resto = resto.slice(mejor.i + mejor.g.palabra.length);
    }
  }
  function oracionCon(cont, frag) {
    return Array.from(cont.querySelectorAll('.oracion')).find((s) => s.textContent.includes(frag))
      || Array.from(cont.querySelectorAll('.oracion')).find((s) => frag.includes(s.textContent.trim()));
  }
  function parrafoDe(t, frag) { const i = t.parrafos.findIndex((p) => p.includes(frag)); return i; }

  // ---------- glosario ----------
  let glosaActual = null;
  function abrirGlosa(g) {
    glosaActual = g;
    $('glosaPal').textContent = g.palabra.charAt(0).toUpperCase() + g.palabra.slice(1);
    $('glosaDef').textContent = g.def;
    $('glosa').hidden = false;
    registrarEvento('glosario', g.palabra);
  }
  $('glosaCerrar').addEventListener('click', () => { $('glosa').hidden = true; detenerVoz(); });
  $('glosaOir').addEventListener('click', () => { if (glosaActual) hablar(glosaActual.palabra + '. ' + glosaActual.def); });

  // ---------- lectura ----------
  function abrirTexto(t) {
    actual = t;
    lectura = { codigo, texto: t.id, sesion: Date.now().toString(36), inicio: new Date().toISOString(), fin: '', segundosLectura: 0, audios: 0, glosario: 0, completada: false };
    pintarTexto($('texto'), t);
    // ilustración del ambiente del texto (no muestra datos que se preguntan)
    const img = document.createElement('img');
    img.className = 'ilustracion'; img.alt = ''; img.src = 'img/textos/' + t.id + '.svg';
    img.width = 400; img.height = 220;
    $('texto').prepend(img);
    $('avisoVoz').hidden = true;
    mostrar('vLectura', t.titulo, verLista);
  }
  function registrarEvento(tipo) { if (lectura && tipo === 'glosario') lectura.glosario++; }
  $('btnIrPreguntas').addEventListener('click', () => {
    lectura.segundosLectura = Math.round((Date.now() - new Date(lectura.inicio).getTime()) / 1000);
    empezarItems();
  });

  // tamaño de letra
  let tam = leer(LS.tam, 20);
  const aplicarTam = () => document.documentElement.style.setProperty('--tam-texto', tam + 'px');
  aplicarTam();
  $('btnMas').addEventListener('click', () => { tam = Math.min(30, tam + 2); guardar(LS.tam, tam); aplicarTam(); });
  $('btnMenos').addEventListener('click', () => { tam = Math.max(16, tam - 2); guardar(LS.tam, tam); aplicarTam(); });

  // ---------- voz del celular (preguntas, glosario y respaldo) ----------
  function voz() {
    if (!('speechSynthesis' in window)) return null;
    const vs = speechSynthesis.getVoices();
    for (const l of ['es-CO', 'es-US', 'es-MX', 'es-419', 'es-ES']) { const v = vs.find((x) => x.lang && x.lang.replace('_', '-') === l); if (v) return v; }
    return vs.find((x) => x.lang && x.lang.toLowerCase().startsWith('es')) || null;
  }
  let hablando = false;
  function hablar(texto, alTerminar) {
    if (!('speechSynthesis' in window)) { $('avisoVoz').hidden = false; return false; }
    speechSynthesis.cancel(); reproductor.pause();
    const u = new SpeechSynthesisUtterance(texto);
    const v = voz(); if (v) u.voice = v;
    u.lang = v ? v.lang : 'es-CO'; u.rate = 0.9;
    u.onend = u.onerror = () => { hablando = false; if (alTerminar) alTerminar(); };
    hablando = true; speechSynthesis.speak(u);
    return true;
  }

  // ---------- audio grabado + lectura sincronizada ----------
  const reproductor = new Audio();
  reproductor.preload = 'none';
  let leyendoAnt = null;
  function limpiarLectura() { if (leyendoAnt) leyendoAnt.classList.remove('leyendo'); leyendoAnt = null; }
  function detenerVoz() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    reproductor.pause();
    hablando = false;
    limpiarLectura();
    $('btnAudio').textContent = '🔊 Escuchar';
  }
  reproductor.addEventListener('ended', detenerVoz);
  reproductor.addEventListener('timeupdate', () => {
    const tt = actual && TIEMPOS[actual.id];
    if (!tt || reproductor.paused) return;
    let i = 0; while (i + 1 < tt.length && reproductor.currentTime >= tt[i + 1]) i++;
    const el = $('texto').querySelector('[data-u="' + i + '"]');
    if (el !== leyendoAnt) {
      limpiarLectura();
      if (el) {
        el.classList.add('leyendo'); leyendoAnt = el;
        const r = el.getBoundingClientRect();
        if (r.top < 70 || r.bottom > window.innerHeight - 20) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
  $('btnAudio').addEventListener('click', () => {
    if (hablando) { detenerVoz(); return; }
    const t = actual;
    lectura.audios++;
    const src = 'audio/' + t.id + '.mp3';
    if (!reproductor.src.endsWith(src)) reproductor.src = src;
    reproductor.currentTime = 0;
    hablando = true;
    $('btnAudio').textContent = '⏹ Detener';
    reproductor.play().catch(() => {
      hablando = false;
      if (hablar(t.titulo + '. ' + t.parrafos.join(' '), () => { $('btnAudio').textContent = '🔊 Escuchar'; })) $('btnAudio').textContent = '⏹ Detener';
    });
  });

  // ---------- secuencia de ítems ----------
  function empezarItems() {
    const preg = actual.preguntas.map((q) => Object.assign({ modo: 'opcion' }, q, {
      ops: barajar(q.opciones.map((texto, i) => ({ texto, ok: i === q.correcta })))
    }));
    const act = ((EXTRA[actual.id] && EXTRA[actual.id].actividades) || []).map((a) => {
      const b = Object.assign({}, a);
      if (a.modo === 'completar') b.ops = barajar(a.opciones.map((texto, i) => ({ texto, ok: i === a.correcta })));
      if (a.modo === 'ordenar') { let m; do { m = barajar(a.pasos.map((texto, i) => ({ texto, pos: i }))); } while (m.every((x, i) => x.pos === i)); b.mezcla = m; }
      return b;
    });
    items = preg.concat(act);
    iItem = 0; aciertosPrimer = 0;
    verItem();
  }
  function reiniciarVistaItem() {
    ['frase', 'ordenar', 'botonesOrden', 'guiaTocar', 'textoTocar', 'retro', 'btnSiguiente'].forEach((id) => { $(id).hidden = true; });
    $('opciones').innerHTML = ''; $('opciones').hidden = false;
    $('verTexto').hidden = false; $('verTexto').open = false;
    pintarTexto($('textoMini'), actual);
  }
  function verItem() {
    const q = items[iItem];
    intento = 0; inicioItem = Date.now();
    reiniciarVistaItem();
    $('numPregunta').textContent = 'Actividad ' + (iItem + 1) + ' de ' + items.length;
    $('barraProg').style.width = (iItem / items.length * 100) + '%';
    $('enunciado').textContent = q.enunciado;
    if (q.modo === 'opcion' || q.modo === 'completar') pintarOpciones(q);
    if (q.modo === 'completar') {
      const f = $('frase'); f.hidden = false; f.innerHTML = '';
      const [a, b] = q.frase.split('____');
      f.append(a); const h = document.createElement('span'); h.className = 'hueco'; h.id = 'hueco'; h.textContent = '?'; f.append(h, b);
    }
    if (q.modo === 'tocar') {
      $('verTexto').hidden = true; $('guiaTocar').hidden = false;
      const c = $('textoTocar'); c.hidden = false;
      pintarTexto(c, actual, { glosario: false });
      c.querySelectorAll('.oracion').forEach((s) => s.addEventListener('click', () => responderTocar(s)));
    }
    if (q.modo === 'ordenar') { ordenElegido = []; $('opciones').hidden = true; pintarOrden(); $('ordenar').hidden = false; $('botonesOrden').hidden = false; }
    mostrar('vPregunta', actual.titulo, () => abrirTexto(actual));
  }
  function pintarOpciones(q) {
    const cont = $('opciones'); cont.innerHTML = '';
    q.ops.forEach((op, i) => {
      const b = document.createElement('button');
      b.className = 'op';
      b.innerHTML = '<span class="letra">' + 'ABCD'[i] + '.</span>';
      b.appendChild(document.createTextNode(op.texto));
      b.addEventListener('click', () => responderOpcion(b, op));
      cont.appendChild(b);
    });
  }
  $('btnLeerPregunta').addEventListener('click', () => {
    const q = items[iItem];
    let s = q.enunciado + ' ';
    if (q.modo === 'completar') s += q.frase.replace('____', 'espacio en blanco') + ' ';
    if (q.ops) s += q.ops.map((o, i) => 'ABCD'[i] + ': ' + o.texto + '.').join(' ');
    if (q.modo === 'ordenar') s += q.mezcla.map((x) => x.texto).join(' ');
    hablar(s);
  });

  function registrar(q, eleccion, ok) {
    const r = leer(LS.resp, []);
    r.push({ codigo, texto: actual.id, sesion: lectura.sesion, pregunta: q.id, tipo: q.tipo, modo: q.modo, intento, eleccion, correcta: ok, ayuda: Math.min(intento - 1, 3), segundos: Math.round((Date.now() - inicioItem) / 1000), fecha: new Date().toISOString() });
    guardar(LS.resp, r);
  }
  // Retroalimentación en tres niveles
  function retro(clase, html, frag) {
    const r = $('retro'); r.hidden = false; r.className = 'retro ' + clase; r.innerHTML = html;
    if (frag) { const s = document.createElement('span'); s.className = 'frag'; s.textContent = '«' + frag + '»'; r.appendChild(s); }
  }
  function nivelAyuda(q, frag) {
    // nivel 1: pista del párrafo; nivel 2: oración resaltada
    const pi = parrafoDe(actual, frag);
    const cont = q.modo === 'tocar' ? $('textoTocar') : $('textoMini');
    if (q.modo !== 'tocar') $('verTexto').open = true;
    cont.querySelectorAll('.parrafo-pista,.marcada').forEach((e) => e.classList.remove('parrafo-pista', 'marcada'));
    if (intento === 1) {
      retro('mal', '<strong>Todavía no.</strong> Pista: busca en el párrafo ' + (pi + 1) + '. Léelo otra vez e inténtalo de nuevo.');
      const p = cont.querySelector('p[data-p="' + pi + '"]'); if (p) { p.classList.add('parrafo-pista'); p.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    } else {
      retro('mal', '<strong>Casi.</strong> La respuesta está en la oración resaltada. Léela con cuidado.');
      const s = oracionCon(cont, frag); if (s) { s.classList.add('marcada'); s.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
  }
  function cerrarItem(ok) {
    if (ok && intento === 1) aciertosPrimer++;
    $('btnSiguiente').hidden = false;
    $('btnSiguiente').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function bloquear() { document.querySelectorAll('#opciones .op, #ordenar .paso').forEach((b) => { b.disabled = true; }); $('botonesOrden').hidden = true; }

  function responderOpcion(boton, op) {
    const q = items[iItem];
    intento++;
    registrar(q, op.texto, op.ok);
    const frag = q.evidencia;
    if (op.ok) {
      boton.classList.add('bien'); bloquear();
      if (q.modo === 'completar') $('hueco').textContent = op.texto;
      retro('bien', '<strong>¡Muy bien!</strong> ' + (intento === 1 ? 'Lo encontraste en el texto:' : 'Lo lograste. Así lo dice el texto:'), frag);
      cerrarItem(true);
    } else if (intento < 3 && q.ops.filter((o) => !o.ok).length > intento) {
      boton.classList.add('mal'); boton.disabled = true;
      nivelAyuda(q, frag);
    } else {
      boton.classList.add('mal');
      const bs = $('opciones').querySelectorAll('.op');
      q.ops.forEach((o, i) => { if (o.ok) bs[i].classList.add('bien'); });
      bloquear();
      const correcta = q.ops.find((o) => o.ok).texto;
      if (q.modo === 'completar') $('hueco').textContent = correcta;
      retro('mal', '<strong>La respuesta correcta es «' + correcta + '».</strong> Está marcada en verde. El texto lo dice así:', frag);
      cerrarItem(false);
    }
  }
  function responderTocar(span) {
    const q = items[iItem];
    if (!$('btnSiguiente').hidden) return;
    intento++;
    const ok = span.textContent.includes(q.objetivo) || q.objetivo.includes(span.textContent.trim());
    registrar(q, span.textContent.slice(0, 80), ok);
    $('textoTocar').querySelectorAll('.oracion.mal').forEach((e) => e.classList.remove('mal'));
    if (ok) {
      span.classList.add('bien');
      retro('bien', '<strong>¡Muy bien!</strong> Esa es la oración.');
      cerrarItem(true);
    } else if (intento < 3) {
      span.classList.add('mal');
      nivelAyuda(q, q.objetivo);
    } else {
      span.classList.add('mal');
      const s = oracionCon($('textoTocar'), q.objetivo); if (s) { s.classList.remove('marcada'); s.classList.add('bien'); s.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      retro('mal', '<strong>La oración correcta está marcada en verde.</strong> Léela para ver qué información da.');
      cerrarItem(false);
    }
  }
  // Ordenar
  function pintarOrden() {
    const q = items[iItem], c = $('ordenar'); c.innerHTML = '';
    q.mezcla.forEach((x, i) => {
      const b = document.createElement('button');
      b.className = 'paso';
      const k = ordenElegido.indexOf(i);
      if (k >= 0) b.classList.add('elegido');
      b.innerHTML = '<span class="n">' + (k >= 0 ? k + 1 : '') + '</span>';
      b.appendChild(document.createTextNode(x.texto));
      b.addEventListener('click', () => {
        if (ordenElegido.includes(i)) return;
        ordenElegido.push(i); pintarOrden();
      });
      c.appendChild(b);
    });
  }
  $('btnBorrarOrden').addEventListener('click', () => { ordenElegido = []; pintarOrden(); $('retro').hidden = true; });
  $('btnComprobar').addEventListener('click', () => {
    const q = items[iItem];
    if (ordenElegido.length < q.mezcla.length) { retro('mal', 'Toca todos los hechos, del primero al último, antes de comprobar.'); return; }
    intento++;
    const elegido = ordenElegido.map((i) => q.mezcla[i].pos);
    const ok = elegido.every((p, k) => p === k);
    registrar(q, elegido.map((p) => p + 1).join('-'), ok);
    const bs = $('ordenar').querySelectorAll('.paso');
    if (ok) {
      bs.forEach((b) => b.classList.add('bien')); bloquear();
      retro('bien', '<strong>¡Muy bien!</strong> El orden es correcto.');
      cerrarItem(true);
    } else if (intento < 3) {
      // marca en rojo los que están en un lugar equivocado y deja empezar de nuevo
      ordenElegido.forEach((i, k) => { if (q.mezcla[i].pos !== k) bs[i].classList.add('mal'); });
      if (intento === 1) retro('mal', '<strong>Todavía no.</strong> Los hechos en rojo están en un lugar equivocado. Vuelve a leer el texto desde el comienzo y toca «Empezar de nuevo».');
      else {
        const primero = q.pasos[0];
        retro('mal', '<strong>Casi.</strong> Pista: el primer hecho es «' + primero + '». Toca «Empezar de nuevo» e inténtalo otra vez.');
      }
      $('verTexto').open = true;
    } else {
      // muestra el orden correcto
      ordenElegido = q.mezcla.map((x, i) => ({ i, pos: x.pos })).sort((a, b) => a.pos - b.pos).map((x) => x.i);
      pintarOrden();
      $('ordenar').querySelectorAll('.paso').forEach((b) => b.classList.add('bien'));
      bloquear();
      retro('mal', '<strong>Este es el orden correcto.</strong> Léelo de arriba hacia abajo siguiendo los números.');
      cerrarItem(false);
    }
  });

  $('btnSiguiente').addEventListener('click', () => { iItem++; if (iItem < items.length) verItem(); else terminar(); });
  function terminar() {
    lectura.fin = new Date().toISOString(); lectura.completada = true;
    const l = leer(LS.lec, []); l.push(lectura); guardar(LS.lec, l);
    const n = aciertosPrimer, tot = items.length;
    $('resTitulo').textContent = n === tot ? '¡Excelente trabajo!' : n >= tot * 0.6 ? '¡Buen trabajo!' : '¡Sigue practicando!';
    $('resTexto').textContent = 'Resolviste ' + n + ' de ' + tot + ' actividades al primer intento.' + (n < tot * 0.6 ? ' Te recomendamos leer el texto otra vez, con el audio.' : '');
    $('resEstrellas').innerHTML = estrellas(n, tot);
    mostrar('vResultado', actual.titulo);
  }
  $('btnOtra').addEventListener('click', verLista);

  // ---------- reto opcional: crucigrama (no cuenta en el puntaje) ----------
  const CRU = window.CRUCIGRAMAS || {};
  let cru = null; // { def, letras: {r_c: letra}, sel: índice de palabra, pos, reto }
  const clave = (r, c) => r + '_' + c;
  const celdasDe = (p) => Array.from(p.palabra, (_, i) => p.dir === 'H' ? [p.fila, p.col + i] : [p.fila + i, p.col]);
  function abrirReto() {
    const def = CRU[actual.id]; if (!def) return;
    cru = { def, letras: {}, sel: 0, pos: 0, reto: { codigo, texto: actual.id, sesion: lectura.sesion, inicio: new Date().toISOString(), fin: '', palabras: def.palabras.length, correctas: 0, comprobaciones: 0, completo: false } };
    pintarTexto($('textoReto'), actual);
    const g = $('cruciGrid');
    g.style.gridTemplateColumns = 'repeat(' + def.columnas + ', minmax(0, ' + (def.filas > 7 ? 36 : 44) + 'px))';
    g.style.justifyContent = 'center';
    pintarTeclado(); pintarCruci(); pintarPistas();
    $('retoMsg').hidden = true;
    mostrar('vReto', 'Reto: ' + actual.titulo, () => mostrar('vResultado', actual.titulo));
  }
  function pintarCruci(marcas) {
    const d = cru.def, g = $('cruciGrid'); g.innerHTML = '';
    const usadas = {}, numeros = {};
    d.palabras.forEach((p, i) => { celdasDe(p).forEach(([r, c]) => { (usadas[clave(r, c)] = usadas[clave(r, c)] || []).push(i); }); numeros[clave(p.fila, p.col)] = p.num; });
    const act = celdasDe(d.palabras[cru.sel]).map(([r, c]) => clave(r, c));
    for (let r = 0; r < d.filas; r++) for (let c = 0; c < d.columnas; c++) {
      const k = clave(r, c), b = document.createElement('button');
      b.className = 'celda';
      if (!usadas[k]) { b.classList.add('vacia'); b.tabIndex = -1; g.appendChild(b); continue; }
      if (act.includes(k)) b.classList.add('activa');
      if (act[cru.pos] === k) b.classList.add('cursor');
      if (marcas && marcas[k]) b.classList.add(marcas[k]);
      b.innerHTML = (numeros[k] ? '<span class="nro">' + numeros[k] + '</span>' : '') + (cru.letras[k] || '');
      b.setAttribute('aria-label', 'Casilla ' + (r + 1) + ', ' + (c + 1));
      b.addEventListener('click', () => {
        const ps = usadas[k];
        // si la casilla es de dos palabras, un segundo toque cambia de palabra
        const i = ps.includes(cru.sel) && act[cru.pos] === k && ps.length > 1 ? ps.find((x) => x !== cru.sel) : (ps.includes(cru.sel) ? cru.sel : ps[0]);
        cru.sel = i; cru.pos = celdasDe(d.palabras[i]).findIndex(([rr, cc]) => clave(rr, cc) === k);
        pintarCruci(); pintarPistas();
      });
      g.appendChild(b);
    }
    const p = d.palabras[cru.sel];
    $('pistaActiva').textContent = p.num + (p.dir === 'H' ? ' horizontal' : ' vertical') + ' (' + p.palabra.length + ' letras): ' + p.pista;
  }
  function pintarPistas() {
    const d = cru.def, cont = $('listaPistas'); cont.innerHTML = '';
    [['H', 'Horizontales'], ['V', 'Verticales']].forEach(([dir, tit]) => {
      const ps = d.palabras.map((p, i) => ({ p, i })).filter((x) => x.p.dir === dir).sort((a, b) => a.p.num - b.p.num);
      if (!ps.length) return;
      const h = document.createElement('p'); h.className = 'etq'; h.textContent = tit; cont.appendChild(h);
      ps.forEach(({ p, i }) => {
        const b = document.createElement('button');
        b.textContent = p.num + '. ' + p.pista;
        if (i === cru.sel) b.classList.add('sel');
        if (celdasDe(p).every(([r, c]) => cru.letras[clave(r, c)] === p.palabra[celdasDe(p).findIndex(([rr, cc]) => rr === r && cc === c)])) b.classList.add('hecha');
        b.addEventListener('click', () => { cru.sel = i; cru.pos = 0; pintarCruci(); pintarPistas(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
        cont.appendChild(b);
      });
    });
  }
  function pintarTeclado() {
    const t = $('teclado'); t.innerHTML = '';
    'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('').forEach((l) => {
      const b = document.createElement('button'); b.className = 'tecla'; b.textContent = l;
      b.addEventListener('click', () => escribir(l)); t.appendChild(b);
    });
    const del = document.createElement('button'); del.className = 'tecla borrar'; del.textContent = '⌫'; del.setAttribute('aria-label', 'Borrar');
    del.addEventListener('click', () => escribir(null)); t.appendChild(del);
  }
  function escribir(l) {
    const p = cru.def.palabras[cru.sel], cs = celdasDe(p);
    if (l === null) {
      const k = clave(...cs[cru.pos]);
      if (cru.letras[k]) delete cru.letras[k]; else if (cru.pos > 0) { cru.pos--; delete cru.letras[clave(...cs[cru.pos])]; }
    } else {
      cru.letras[clave(...cs[cru.pos])] = l;
      if (cru.pos < cs.length - 1) cru.pos++;
    }
    $('retoMsg').hidden = true;
    pintarCruci(); pintarPistas();
  }
  $('btnLeerPista').addEventListener('click', () => { const p = cru.def.palabras[cru.sel]; hablar(p.pista); });
  $('btnRetoComprobar').addEventListener('click', () => {
    const d = cru.def, marcas = {};
    let ok = 0;
    cru.reto.comprobaciones++;
    d.palabras.forEach((p) => {
      const cs = celdasDe(p); const bien = cs.every(([r, c], i) => cru.letras[clave(r, c)] === p.palabra[i]);
      if (bien) ok++;
      cs.forEach(([r, c], i) => { const k = clave(r, c); if (!cru.letras[k]) return; if (marcas[k] !== 'ok') marcas[k] = cru.letras[k] === p.palabra[i] ? 'ok' : 'mal'; });
    });
    cru.reto.correctas = ok;
    const m = $('retoMsg'); m.hidden = false;
    if (ok === d.palabras.length) {
      cru.reto.completo = true;
      m.className = 'retro bien'; m.innerHTML = '<strong>¡Completaste el reto!</strong> Encontraste las ' + ok + ' palabras.';
      guardarReto();
    } else {
      m.className = 'retro mal'; m.innerHTML = 'Tienes <strong>' + ok + ' de ' + d.palabras.length + '</strong> palabras bien. Las letras en rojo no van ahí. Si no recuerdas una respuesta, abre «Ver el texto».';
    }
    pintarCruci(marcas); pintarPistas();
  });
  function guardarReto() {
    if (!cru || cru.reto.guardado) return;
    cru.reto.fin = new Date().toISOString(); cru.reto.guardado = true;
    const r = leer(LS.retos, []); r.push(Object.assign({}, cru.reto)); guardar(LS.retos, r);
  }
  $('btnRetoSalir').addEventListener('click', () => { if (cru && cru.reto.comprobaciones > 0) guardarReto(); verLista(); });
  $('btnReto').addEventListener('click', abrirReto);
  $('btnRepetir').addEventListener('click', () => abrirTexto(actual));

  // ---------- docente ----------
  $('btnDocente').addEventListener('click', () => {
    const tiene = !!leer(LS.pin, '');
    $('pinGuia').textContent = tiene ? 'Escribe tu PIN.' : 'Primera vez: crea un PIN de 4 a 6 números. Guárdalo; sin él no se puede entrar al panel.';
    $('inPin').value = ''; $('errPin').hidden = true;
    mostrar('vPin', 'Docente', () => mostrar('vInicio'));
  });
  async function hash(s) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lyc:' + s)); return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { return 'p:' + s; }
  }
  $('formPin').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const p = $('inPin').value.trim();
    if (!/^\d{4,6}$/.test(p)) { $('errPin').textContent = 'El PIN debe tener de 4 a 6 números.'; $('errPin').hidden = false; return; }
    const h = await hash(p), g = leer(LS.pin, '');
    if (!g) guardar(LS.pin, h);
    else if (g !== h) { $('errPin').textContent = 'PIN incorrecto.'; $('errPin').hidden = false; return; }
    verDocente();
  });
  const pct = (ok, n) => n ? Math.round(ok / n * 100) : null;
  const celdaPct = (ok, n) => { const v = pct(ok, n); return '<td' + (v !== null && v < 60 ? ' class="bajo"' : '') + '>' + (v === null ? '—' : v + ' %') + '</td>'; };
  function tabla(cab, filas) { return '<table><thead><tr>' + cab.map((c) => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + (filas.length ? filas.join('') : '<tr><td colspan="' + cab.length + '">Todavía no hay registros.</td></tr>') + '</tbody></table>'; }
  function verDocente() {
    const r = leer(LS.resp, []), l = leer(LS.lec, []);
    const cods = Array.from(new Set(r.map((x) => x.codigo).concat(l.map((x) => x.codigo)))).sort();
    const sel = $('selCodigo'), prev = sel.value;
    sel.innerHTML = '<option value="">Todos los códigos</option>' + cods.map((c) => '<option>' + c + '</option>').join('');
    if (cods.includes(prev)) sel.value = prev;
    pintarDocente();
    $('version').textContent = VERSION;
    mostrar('vDocente', 'Panel del docente');
  }
  $('selCodigo').addEventListener('change', pintarDocente);
  function pintarDocente() {
    const c = $('selCodigo').value;
    const r = leer(LS.resp, []).filter((x) => !c || x.codigo === c);
    const l = leer(LS.lec, []).filter((x) => (!c || x.codigo === c) && x.completada);
    const p1 = r.filter((x) => x.intento === 1);
    // por código
    const cods = Array.from(new Set(p1.map((x) => x.codigo).concat(l.map((x) => x.codigo)))).sort();
    $('resumen').innerHTML = tabla(['Código', 'Lecturas', 'Acierto 1.er intento', 'Lectura (min)', 'Audios', 'Palabras consultadas'], cods.map((k) => {
      const a = p1.filter((x) => x.codigo === k), lk = l.filter((x) => x.codigo === k);
      return '<tr><td>' + k + '</td><td>' + lk.length + '</td>' + celdaPct(a.filter((x) => x.correcta).length, a.length) +
        '<td>' + (lk.reduce((s, x) => s + x.segundosLectura, 0) / 60).toFixed(1) + '</td><td>' + lk.reduce((s, x) => s + x.audios, 0) + '</td><td>' + lk.reduce((s, x) => s + (x.glosario || 0), 0) + '</td></tr>';
    }));
    // por tipo
    const tipos = Array.from(new Set(p1.map((x) => x.tipo))).sort();
    $('porTipo').innerHTML = tabla(['Tipo', 'Respuestas', 'Acierto 1.er intento', 'Necesitó la ayuda máxima'], tipos.map((tp) => {
      const a = p1.filter((x) => x.tipo === tp);
      const ses = r.filter((x) => x.tipo === tp && x.intento >= 3).length;
      return '<tr><td>' + tp + '</td><td>' + a.length + '</td>' + celdaPct(a.filter((x) => x.correcta).length, a.length) + '<td>' + ses + '</td></tr>';
    }));
    // retos opcionales
    const rt = leer(LS.retos, []).filter((x) => !c || x.codigo === c);
    const cr = Array.from(new Set(rt.map((x) => x.codigo))).sort();
    $('porReto').innerHTML = tabla(['Código', 'Retos intentados', 'Completados', 'Palabras correctas'], cr.map((k) => {
      const a = rt.filter((x) => x.codigo === k);
      return '<tr><td>' + k + '</td><td>' + a.length + '</td><td>' + a.filter((x) => x.completo).length + '</td><td>' + a.reduce((s2, x) => s2 + x.correctas, 0) + ' de ' + a.reduce((s2, x) => s2 + x.palabras, 0) + '</td></tr>';
    }));
    // por texto
    $('porTexto').innerHTML = tabla(['Texto', 'Veces leído', 'Acierto 1.er intento'], textos.filter((t) => p1.some((x) => x.texto === t.id)).map((t) => {
      const a = p1.filter((x) => x.texto === t.id);
      return '<tr><td>' + t.titulo + '</td><td>' + l.filter((x) => x.texto === t.id).length + '</td>' + celdaPct(a.filter((x) => x.correcta).length, a.length) + '</tr>';
    }));
  }
  function csv(filas, cols) {
    const esc = (v) => { const s = v === undefined || v === null ? '' : String(v); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    return '﻿' + [cols.join(';')].concat(filas.map((f) => cols.map((c) => esc(f[c])).join(';'))).join('\r\n');
  }
  function descargar(nombre, contenido) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([contenido], { type: 'text/csv;charset=utf-8' }));
    a.download = nombre; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  const hoy = () => new Date().toISOString().slice(0, 10);
  $('btnCsvRes').addEventListener('click', () => descargar('leo-y-comprendo-respuestas-' + hoy() + '.csv',
    csv(leer(LS.resp, []), ['codigo', 'texto', 'sesion', 'pregunta', 'tipo', 'modo', 'intento', 'eleccion', 'correcta', 'ayuda', 'segundos', 'fecha'])));
  $('btnCsvLec').addEventListener('click', () => descargar('leo-y-comprendo-lecturas-' + hoy() + '.csv',
    csv(leer(LS.lec, []), ['codigo', 'texto', 'sesion', 'inicio', 'fin', 'segundosLectura', 'audios', 'glosario', 'completada'])));
  $('btnCsvReto').addEventListener('click', () => descargar('leo-y-comprendo-retos-' + hoy() + '.csv',
    csv(leer(LS.retos, []), ['codigo', 'texto', 'sesion', 'inicio', 'fin', 'palabras', 'correctas', 'comprobaciones', 'completo'])));
  $('btnBorrar').addEventListener('click', () => {
    $('confTexto').textContent = 'Se borrarán todas las respuestas y lecturas guardadas en este celular. Descarga los archivos CSV antes si los necesitas. ¿Continuar?';
    $('confirmar').hidden = false;
  });
  $('confNo').addEventListener('click', () => { $('confirmar').hidden = true; });
  $('confSi').addEventListener('click', () => { borrar(LS.resp); borrar(LS.lec); borrar(LS.retos); $('confirmar').hidden = true; verDocente(); });
  $('btnCerrarDoc').addEventListener('click', () => mostrar('vInicio'));

  // ---------- arranque ----------
  if (codigo) verLista(); else mostrar('vInicio');
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }
})();
