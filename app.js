/* Leo y Comprendo — lógica de la aplicación.
   Sin conexión, sin datos personales: cada registro se asocia solo a un código. */
(function () {
  'use strict';
  const VERSION = '1.1.0';
  const LS = { codigo: 'lyc_codigo', resp: 'lyc_respuestas', lec: 'lyc_lecturas', pin: 'lyc_pin', tam: 'lyc_tam' };
  const $ = (id) => document.getElementById(id);
  const textos = window.CONTENIDO;

  // ---------- almacenamiento seguro ----------
  const mem = {};
  function leer(k, def) {
    try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); }
    catch (e) { return k in mem ? mem[k] : def; }
  }
  function guardar(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; }
  }
  function borrar(k) { try { localStorage.removeItem(k); } catch (e) { delete mem[k]; } }

  // ---------- estado ----------
  let codigo = leer(LS.codigo, '');
  let actual = null;       // texto en curso
  let orden = [];          // preguntas con opciones barajadas
  let iPreg = 0, intento = 0, aciertosPrimer = 0;
  let lectura = null;      // registro de la sesión de lectura
  let inicioPregunta = 0;
  let historial = [];

  // ---------- navegación ----------
  const vistas = ['vInicio', 'vLista', 'vLectura', 'vPregunta', 'vResultado', 'vPin', 'vDocente'];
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
  function mejorPorTexto() {
    const r = leer(LS.resp, []).filter((x) => x.codigo === codigo && x.intento === 1);
    const porSesion = {};
    r.forEach((x) => {
      const k = x.texto + '|' + x.sesion;
      porSesion[k] = porSesion[k] || { texto: x.texto, n: 0 };
      if (x.correcta) porSesion[k].n++;
    });
    const mejor = {};
    Object.values(porSesion).forEach((s) => { mejor[s.texto] = Math.max(mejor[s.texto] || 0, s.n); });
    return mejor;
  }
  function estrellas(n, total) {
    let s = '';
    for (let i = 0; i < total; i++) s += i < n ? '★' : '<span class="vacia">★</span>';
    return s;
  }
  function verLista() {
    const mejor = mejorPorTexto();
    const ul = $('lista'); ul.innerHTML = '';
    textos.forEach((t, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.className = 'item';
      const hecho = t.id in mejor;
      b.innerHTML = '<span class="num">' + (i + 1) + '</span><span class="info"><span class="t"></span><span class="tipo"></span></span>' +
        '<span class="estrellas" aria-label="' + (hecho ? mejor[t.id] + ' de 5' : 'sin hacer') + '">' + (hecho ? estrellas(mejor[t.id], 5) : '') + '</span>';
      b.querySelector('.t').textContent = t.titulo;
      b.querySelector('.tipo').textContent = 'Texto ' + t.tipo.toLowerCase();
      b.addEventListener('click', () => abrirTexto(t));
      li.appendChild(b); ul.appendChild(li);
    });
    mostrar('vLista', 'Lecturas');
  }

  // ---------- lectura ----------
  function pintarTexto(cont, t, evidencia) {
    cont.innerHTML = '';
    const h = document.createElement('h3'); h.textContent = t.titulo; cont.appendChild(h);
    const tp = document.createElement('p'); tp.className = 'tipo-t'; tp.textContent = 'Texto ' + t.tipo.toLowerCase(); cont.appendChild(tp);
    let marcado = null;
    t.parrafos.forEach((par) => {
      const p = document.createElement('p');
      const i = evidencia ? par.indexOf(evidencia) : -1;
      if (i >= 0) {
        p.appendChild(document.createTextNode(par.slice(0, i)));
        const m = document.createElement('mark'); m.textContent = evidencia; p.appendChild(m); marcado = m;
        p.appendChild(document.createTextNode(par.slice(i + evidencia.length)));
      } else p.textContent = par;
      cont.appendChild(p);
    });
    return marcado;
  }
  function abrirTexto(t) {
    actual = t;
    lectura = { codigo, texto: t.id, sesion: Date.now().toString(36), inicio: new Date().toISOString(), fin: '', segundosLectura: 0, audios: 0, completada: false };
    pintarTexto($('texto'), t, null);
    $('avisoVoz').hidden = true;
    mostrar('vLectura', t.titulo, verLista);
  }
  $('btnIrPreguntas').addEventListener('click', () => {
    lectura.segundosLectura = Math.round((Date.now() - new Date(lectura.inicio).getTime()) / 1000);
    empezarPreguntas();
  });

  // tamaño de letra
  let tam = leer(LS.tam, 20);
  function aplicarTam() { document.documentElement.style.setProperty('--tam-texto', tam + 'px'); }
  aplicarTam();
  $('btnMas').addEventListener('click', () => { tam = Math.min(30, tam + 2); guardar(LS.tam, tam); aplicarTam(); });
  $('btnMenos').addEventListener('click', () => { tam = Math.max(16, tam - 2); guardar(LS.tam, tam); aplicarTam(); });

  // ---------- voz del celular ----------
  function voz() {
    if (!('speechSynthesis' in window)) return null;
    const vs = speechSynthesis.getVoices();
    const pref = ['es-CO', 'es-US', 'es-MX', 'es-419', 'es-ES'];
    for (const l of pref) { const v = vs.find((x) => x.lang && x.lang.replace('_', '-') === l); if (v) return v; }
    return vs.find((x) => x.lang && x.lang.toLowerCase().startsWith('es')) || null;
  }
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
  let hablando = false;
  function hablar(texto, alTerminar) {
    if (!('speechSynthesis' in window)) { $('avisoVoz').hidden = false; return false; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    const v = voz(); if (v) u.voice = v;
    u.lang = v ? v.lang : 'es-CO';
    u.rate = 0.9;
    u.onend = u.onerror = () => { hablando = false; if (alTerminar) alTerminar(); };
    hablando = true;
    speechSynthesis.speak(u);
    return true;
  }
  // audio grabado de cada texto (audio/T1.mp3 …); si falla, se usa la voz del celular
  const reproductor = new Audio();
  reproductor.preload = 'none';
  function detenerVoz() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    reproductor.pause();
    hablando = false;
    $('btnAudio').textContent = '🔊 Escuchar';
  }
  reproductor.addEventListener('ended', detenerVoz);
  function vozCelular(t) {
    if (hablar(t.titulo + '. ' + t.parrafos.join(' '), () => { $('btnAudio').textContent = '🔊 Escuchar'; })) {
      $('btnAudio').textContent = '⏹ Detener';
    }
  }
  $('btnAudio').addEventListener('click', () => {
    if (hablando) { detenerVoz(); return; }
    const t = actual;
    lectura.audios++;
    const src = 'audio/' + t.id + '.mp3';
    if (!reproductor.src.endsWith(src)) reproductor.src = src;
    reproductor.currentTime = 0;
    hablando = true;
    $('btnAudio').textContent = '⏹ Detener';
    reproductor.play().catch(() => { hablando = false; vozCelular(t); });
  });

  // ---------- preguntas ----------
  function barajar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function empezarPreguntas() {
    orden = actual.preguntas.map((q) => {
      const ops = barajar(q.opciones.map((texto, i) => ({ texto, ok: i === q.correcta })));
      return Object.assign({}, q, { ops });
    });
    iPreg = 0; aciertosPrimer = 0;
    pintarTexto($('textoMini'), actual, null);
    verPregunta();
  }
  function verPregunta() {
    const q = orden[iPreg];
    intento = 0; inicioPregunta = Date.now();
    $('numPregunta').textContent = 'Pregunta ' + (iPreg + 1) + ' de ' + orden.length;
    $('barraProg').style.width = (iPreg / orden.length * 100) + '%';
    $('enunciado').textContent = q.enunciado;
    $('retro').hidden = true; $('btnSiguiente').hidden = true;
    $('verTexto').open = false;
    pintarTexto($('textoMini'), actual, null);
    const cont = $('opciones'); cont.innerHTML = '';
    q.ops.forEach((op, i) => {
      const b = document.createElement('button');
      b.className = 'op';
      b.innerHTML = '<span class="letra">' + 'ABCD'[i] + '.</span>';
      b.appendChild(document.createTextNode(op.texto));
      b.addEventListener('click', () => responder(b, op, i));
      cont.appendChild(b);
    });
    mostrar('vPregunta', actual.titulo, () => abrirTexto(actual));
  }
  $('btnLeerPregunta').addEventListener('click', () => {
    const q = orden[iPreg];
    hablar(q.enunciado + ' ' + q.ops.map((o, i) => 'ABCD'[i] + ': ' + o.texto + '.').join(' '));
  });
  function registrar(q, op, ok) {
    const r = leer(LS.resp, []);
    r.push({ codigo, texto: actual.id, sesion: lectura.sesion, pregunta: q.id, tipo: q.tipo, intento, eleccion: op.texto, correcta: ok, segundos: Math.round((Date.now() - inicioPregunta) / 1000), fecha: new Date().toISOString() });
    guardar(LS.resp, r);
  }
  function responder(boton, op, idx) {
    const q = orden[iPreg];
    intento++;
    registrar(q, op, op.ok);
    const retro = $('retro');
    retro.hidden = false;
    if (op.ok) {
      if (intento === 1) aciertosPrimer++;
      boton.classList.add('bien');
      bloquear();
      retro.className = 'retro bien';
      retro.innerHTML = '<strong>¡Muy bien!</strong> La respuesta está en el texto:';
      agregarFragmento(retro, q.evidencia);
      $('btnSiguiente').hidden = false;
    } else if (intento === 1) {
      boton.classList.add('mal'); boton.disabled = true;
      retro.className = 'retro mal';
      retro.innerHTML = '<strong>Todavía no.</strong> Vuelve a leer la parte resaltada del texto e inténtalo otra vez.';
      $('verTexto').open = true;
      const m = pintarTexto($('textoMini'), actual, q.evidencia);
      if (m) m.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      boton.classList.add('mal');
      const botones = $('opciones').querySelectorAll('.op');
      q.ops.forEach((o, i) => { if (o.ok) botones[i].classList.add('bien'); });
      bloquear();
      retro.className = 'retro mal';
      retro.innerHTML = '<strong>La respuesta correcta está marcada en verde.</strong> Mira dónde aparece en el texto:';
      agregarFragmento(retro, q.evidencia);
      $('btnSiguiente').hidden = false;
    }
  }
  function agregarFragmento(cont, ev) { const s = document.createElement('span'); s.className = 'frag'; s.textContent = '«' + ev + '»'; cont.appendChild(s); }
  function bloquear() { $('opciones').querySelectorAll('.op').forEach((b) => { b.disabled = true; }); }
  $('btnSiguiente').addEventListener('click', () => {
    iPreg++;
    if (iPreg < orden.length) verPregunta(); else terminar();
  });
  function terminar() {
    lectura.fin = new Date().toISOString(); lectura.completada = true;
    const l = leer(LS.lec, []); l.push(lectura); guardar(LS.lec, l);
    $('barraProg').style.width = '100%';
    const n = aciertosPrimer, tot = orden.length;
    $('resTitulo').textContent = n === tot ? '¡Excelente trabajo!' : n >= 3 ? '¡Buen trabajo!' : '¡Sigue practicando!';
    $('resTexto').textContent = 'Acertaste ' + n + ' de ' + tot + ' preguntas al primer intento.';
    $('resEstrellas').innerHTML = estrellas(n, tot);
    mostrar('vResultado', actual.titulo);
  }
  $('btnOtra').addEventListener('click', verLista);
  $('btnRepetir').addEventListener('click', () => abrirTexto(actual));

  // ---------- docente ----------
  $('btnDocente').addEventListener('click', () => {
    const tiene = !!leer(LS.pin, '');
    $('pinGuia').textContent = tiene ? 'Escribe tu PIN.' : 'Primera vez: crea un PIN de 4 a 6 números. Guárdalo; sin él no se puede entrar al panel.';
    $('inPin').value = ''; $('errPin').hidden = true;
    mostrar('vPin', 'Docente', () => mostrar('vInicio'));
  });
  async function hash(s) {
    try {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lyc:' + s));
      return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
    } catch (e) { return 'p:' + s; }
  }
  $('formPin').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const p = $('inPin').value.trim();
    if (!/^\d{4,6}$/.test(p)) { $('errPin').textContent = 'El PIN debe tener de 4 a 6 números.'; $('errPin').hidden = false; return; }
    const h = await hash(p);
    const guardado = leer(LS.pin, '');
    if (!guardado) guardar(LS.pin, h);
    else if (guardado !== h) { $('errPin').textContent = 'PIN incorrecto.'; $('errPin').hidden = false; return; }
    verDocente();
  });
  function verDocente() {
    const r = leer(LS.resp, []), l = leer(LS.lec, []);
    const cods = Array.from(new Set(r.map((x) => x.codigo).concat(l.map((x) => x.codigo)))).sort();
    let html = '<table><thead><tr><th>Código</th><th>Lecturas terminadas</th><th>Aciertos al 1.er intento</th><th>Tiempo de lectura (min)</th><th>Usos del audio</th></tr></thead><tbody>';
    if (!cods.length) html += '<tr><td colspan="5">Todavía no hay registros en este celular.</td></tr>';
    cods.forEach((c) => {
      const lc = l.filter((x) => x.codigo === c && x.completada);
      const p1 = r.filter((x) => x.codigo === c && x.intento === 1);
      const ok = p1.filter((x) => x.correcta).length;
      const min = lc.reduce((a, x) => a + x.segundosLectura, 0) / 60;
      const au = lc.reduce((a, x) => a + x.audios, 0);
      html += '<tr><td>' + c + '</td><td>' + lc.length + '</td><td>' + ok + ' de ' + p1.length + (p1.length ? ' (' + Math.round(ok / p1.length * 100) + ' %)' : '') + '</td><td>' + min.toFixed(1) + '</td><td>' + au + '</td></tr>';
    });
    html += '</tbody></table>';
    $('resumen').innerHTML = html;
    $('version').textContent = VERSION;
    mostrar('vDocente', 'Panel del docente');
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
    csv(leer(LS.resp, []), ['codigo', 'texto', 'sesion', 'pregunta', 'tipo', 'intento', 'eleccion', 'correcta', 'segundos', 'fecha'])));
  $('btnCsvLec').addEventListener('click', () => descargar('leo-y-comprendo-lecturas-' + hoy() + '.csv',
    csv(leer(LS.lec, []), ['codigo', 'texto', 'sesion', 'inicio', 'fin', 'segundosLectura', 'audios', 'completada'])));
  $('btnBorrar').addEventListener('click', () => {
    $('confTexto').textContent = 'Se borrarán todas las respuestas y lecturas guardadas en este celular. Descarga los archivos CSV antes si los necesitas. ¿Continuar?';
    $('confirmar').hidden = false;
  });
  $('confNo').addEventListener('click', () => { $('confirmar').hidden = true; });
  $('confSi').addEventListener('click', () => { borrar(LS.resp); borrar(LS.lec); $('confirmar').hidden = true; verDocente(); });
  $('btnCerrarDoc').addEventListener('click', () => mostrar('vInicio'));

  // ---------- arranque ----------
  if (codigo) verLista(); else mostrar('vInicio');
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }
})();
