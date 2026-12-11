# Genera las ilustraciones infantiles (estilo crayón) de los textos 2 a 8.
# Regla: mostrar el ambiente del texto sin dibujar datos que se preguntan.
OUT = '/home/claude/leo-y-comprendo/img/textos/'
DEFS = '''<defs>
<filter id="tem" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="SEED" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="cra" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="SEED2" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="12" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.2 1.5" result="ga"/><feComposite in="d" in2="ga" operator="in"/></filter>
<pattern id="garabato" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 4.5 H9" stroke="#000" stroke-opacity=".12" stroke-width="3"/></pattern>
</defs>'''
K = '#2b2b2b'
def relleno(*shapes):  # formas con color de crayón
    return '<g filter="url(#cra)">' + ''.join(shapes) + '</g>'
def contorno(*shapes, w=3, c=K, extra=''):
    return f'<g filter="url(#tem)" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}>' + ''.join(shapes) + '</g>'
def cielo(color='#9fd3f5'):
    return relleno(f'<rect x="-10" y="-10" width="420" height="240" fill="{color}"/>', '<rect x="-10" y="-10" width="420" height="240" fill="url(#garabato)"/>')
def nube(x, y, s=1):
    d = f'M{x} {y}c{4*s} {-16*s} {30*s} {-16*s} {32*s} {-3*s} {8*s} {-10*s} {30*s} {-5*s} {27*s} {8*s} {14*s} 0 {14*s} {16*s} 0 {16*s}H{x+5*s}c{-14*s} 0 {-16*s} {-16*s} {-5*s} {-21*s}z'
    return relleno(f'<path d="{d}" fill="#fff"/>') + contorno(f'<path d="{d}"/>')
def sol(x, y):
    return relleno(f'<circle cx="{x}" cy="{y}" r="22" fill="#ffd23f"/>') + contorno(
        f'<circle cx="{x}" cy="{y}" r="22" stroke="#e08a00"/>',
        f'<path d="M{x} {y-30}v-8M{x} {y+30}v8M{x-30} {y}h-8M{x+30} {y}h8M{x-22} {y-22}l-6-6M{x+22} {y+22}l6 6M{x+22} {y-22}l6-6M{x-22} {y+22}l-6 6"/>', w=5, c='#f29e0c')
def arbol(x, y, r=22, col='#2e8b3d'):
    return relleno(f'<rect x="{x-5}" y="{y}" width="10" height="{r*1.6}" fill="#8b5a2b"/>', f'<circle cx="{x}" cy="{y-4}" r="{r}" fill="{col}"/>') + \
        contorno(f'<circle cx="{x}" cy="{y-4}" r="{r}"/>', f'<path d="M{x-5} {y+r-4}v{r*0.6+4}M{x+5} {y+r-4}v{r*0.6+4}"/>')
def casa(x, y, w, h, pared, techo, ventana=True):
    s = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{pared}"/>', f'<path d="M{x-6} {y+2} L{x+w/2} {y-22} L{x+w+6} {y+2}Z" fill="{techo}"/>']
    c = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}"/>', f'<path d="M{x-6} {y+2} L{x+w/2} {y-22} L{x+w+6} {y+2}Z"/>', f'<path d="M{x+w/2-5} {y+h}v-14h10v14"/>']
    if ventana: c.append(f'<rect x="{x+w-13}" y="{y+8}" width="8" height="8"/>')
    return relleno(*s) + contorno(*c)
def svg(n, alt, cuerpo, seed):
    d = DEFS.replace('SEED2', str(seed + 4)).replace('SEED', str(seed))
    open(OUT + n + '.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" role="img" aria-label="{alt}">{d}{cuerpo}</svg>')

# T2 Puente del Humilladero: un puente que sale del cuadro por los dos lados (no se pueden contar los arcos),
# sin textura de ladrillo (se pregunta el material) y sin personas.
pte = 'M-20 118 H420 V140 H-20Z'
# primer plano: solo se ven 3 arcos grandes y el puente sigue fuera del cuadro (no se pueden contar)
arcos = ''.join(f'<path d="M{x} 200 v-20 a40 40 0 0 1 80 0 v20Z" fill="#9fd3f5"/>' for x in (-60, 60, 180, 300))
svg('T2', 'Dibujo infantil a crayón de un puente antiguo de arcos con casas blancas de Popayán al fondo',
    cielo() + sol(352, 36) + nube(30, 44) + nube(200, 30, .8) +
    relleno('<path d="M-10 120 C60 90 140 88 220 110 C290 92 350 90 410 108 L410 130 L-10 130Z" fill="#5cc06a"/>') +
    casa(40, 92, 34, 26, '#ffffff', '#e63946') + casa(96, 86, 30, 32, '#ffffff', '#c2185b') +
    relleno('<rect x="250" y="66" width="22" height="52" fill="#fff"/>', '<path d="M246 68 L261 46 L276 68Z" fill="#e63946"/>') +
    contorno('<rect x="250" y="66" width="22" height="52"/>', '<path d="M246 68 L261 46 L276 68Z"/>', '<path d="M261 80v10"/>') +
    casa(296, 92, 36, 26, '#ffffff', '#e63946') +
    relleno(f'<path d="{pte}" fill="#d9825b"/>', '<rect x="-20" y="140" width="440" height="60" fill="#d9825b"/>', arcos) +
    contorno(f'<path d="{pte}"/>', '<path d="M-20 200 H420"/>') +
    contorno(*[f'<path d="M{x} 200 v-20 a40 40 0 0 1 80 0 v20"/>' for x in (-60, 60, 180, 300)]) +
    relleno('<path d="M-10 200 H410 V230 H-10Z" fill="#3fa34d"/>', '<path d="M-10 200 H410 V230 H-10Z" fill="url(#garabato)"/>') +
    '', 21)

# T3 Morro de Tulcán: el cerro con su sendero; sin ciudad (se preguntan techos y torre), sin cometas ni personas.
svg('T3', 'Dibujo infantil a crayón de un cerro verde con forma de pirámide y un sendero que sube',
    cielo() + sol(60, 40) + nube(280, 40) + nube(150, 26, .7) +
    relleno('<path d="M-10 150 C60 130 120 140 200 150 C280 136 340 132 410 146 L410 230 L-10 230Z" fill="#5cc06a"/>') +
    relleno('<path d="M110 160 L200 70 L290 160Z" fill="#3fa34d"/>', '<path d="M110 160 L200 70 L290 160Z" fill="url(#garabato)"/>') +
    contorno('<path d="M110 160 L200 70 L290 160"/>') +
    contorno('<path d="M150 160 L240 138 L170 118 L222 98 L196 76"/>', c='#c99a5b', w=6) +
    contorno('<path d="M140 130h120M166 104h68"/>', c='#2e7d32', w=2.5) +
    relleno('<path d="M-10 160 H410 V230 H-10Z" fill="#3fa34d"/>', '<path d="M-10 160 H410 V230 H-10Z" fill="url(#garabato)"/>') +
    arbol(50, 150, 20) + arbol(350, 150, 24) + arbol(312, 160, 16, '#4caf50') +
    contorno('<path d="M70 200l6-10 6 10M300 196l6-10 6 10M190 206l6-10 6 10"/>', c='#2e7d32', w=3), 31)

# T4 Semana Santa: fachada blanca de iglesia y calle empedrada de día; sin velas, flores ni noche (se preguntan).
piedras = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="5"/>' for y in (188, 202, 216) for x in range(10 + (y % 20), 400, 26))
svg('T4', 'Dibujo infantil a crayón de una iglesia blanca y una calle empedrada del centro de Popayán',
    cielo() + nube(40, 40) + nube(300, 30, .8) +
    casa(14, 118, 60, 56, '#ffffff', '#c4553b') + casa(326, 118, 62, 56, '#ffffff', '#c4553b') +
    relleno('<rect x="130" y="70" width="140" height="104" fill="#ffffff"/>', '<path d="M124 72 L200 30 L276 72Z" fill="#ffffff"/>',
            '<rect x="150" y="34" width="20" height="40" fill="#fff"/>', '<rect x="230" y="34" width="20" height="40" fill="#fff"/>',
            '<path d="M180 174 v-34 a20 20 0 0 1 40 0 v34Z" fill="#8b5a2b"/>') +
    contorno('<rect x="130" y="70" width="140" height="104"/>', '<path d="M124 72 L200 30 L276 72Z"/>', '<path d="M180 174 v-34 a20 20 0 0 1 40 0 v34"/>',
             '<rect x="150" y="34" width="20" height="40"/>', '<rect x="230" y="34" width="20" height="40"/>', '<circle cx="200" cy="56" r="8"/>',
             '<path d="M200 18v14M193 24h14"/>', '<path d="M144 100 v18 h16 v-18 a8 8 0 0 0 -16 0Z"/>', '<path d="M240 100 v18 h16 v-18 a8 8 0 0 0 -16 0Z"/>') +
    contorno('<path d="M86 136 h30 v10 h-30Z M290 136 h30 v10 h-30Z"/>', c='#5d4037', w=3) +
    relleno('<path d="M-10 174 H410 V230 H-10Z" fill="#c9b79c"/>') + contorno(piedras, c='#7a6a55', w=2), 41)

# T5 Silvia: plaza de un pueblo en la montaña con neblina y toldos de mercado vacíos; sin personas (se pregunta su ropa).
toldos = ''.join(f'<path d="M{x} 150 l14 -16 h40 l14 16Z" fill="{c}"/>' for x, c in ((40, '#ffb84d'), (150, '#7fc8f8'), (262, '#f7a1c4')))
svg('T5', 'Dibujo infantil a crayón de la plaza de un pueblo de montaña con toldos de mercado y neblina',
    cielo('#bfe3f7') +
    relleno('<path d="M-10 120 L60 40 L130 110 L210 30 L300 110 L360 60 L410 100 L410 150 L-10 150Z" fill="#4c9a5a"/>') +
    contorno('<path d="M-10 120 L60 40 L130 110 L210 30 L300 110 L360 60 L410 100"/>') +
    contorno('<path d="M20 96c30-8 60 8 90 0M220 80c30-8 60 8 90 0M120 64c20-6 40 6 60 0"/>', c='#ffffff', w=8) +
    relleno('<rect x="170" y="84" width="60" height="66" fill="#ffffff"/>', '<path d="M164 86 L200 60 L236 86Z" fill="#e63946"/>') +
    contorno('<rect x="170" y="84" width="60" height="66"/>', '<path d="M164 86 L200 60 L236 86Z"/>', '<path d="M192 150 v-18 a8 8 0 0 1 16 0 v18"/>', '<path d="M200 46v14M194 52h12"/>') +
    relleno('<path d="M-10 150 H410 V230 H-10Z" fill="#c9b79c"/>') +
    relleno(toldos, *[f'<rect x="{x+6}" y="150" width="56" height="20" fill="#a1887f"/>' for x in (40, 150, 262)]) +
    contorno(*[f'<path d="M{x} 150 l14 -16 h40 l14 16Z"/>' for x in (40, 150, 262)], *[f'<rect x="{x+6}" y="150" width="56" height="20"/><path d="M{x+8} 170v22M{x+60} 170v22"/>' for x in (40, 150, 262)]), 51)

# T6 Puracé: volcán con nieve, páramo con frailejones y laguna; sin humo, sin aves y sin ríos que contar.
frailejon = lambda x, y: relleno(f'<rect x="{x-3}" y="{y}" width="6" height="22" fill="#8d6e63"/>', f'<circle cx="{x}" cy="{y}" r="9" fill="#a5d6a7"/>') + contorno(f'<circle cx="{x}" cy="{y}" r="9"/>', f'<path d="M{x} {y+9}v14"/>')
svg('T6', 'Dibujo infantil a crayón de un volcán con nieve en la cima, un páramo con frailejones y una laguna',
    cielo() + nube(30, 40) + nube(300, 36, .9) +
    relleno('<path d="M90 150 L180 52 L220 52 L310 150Z" fill="#8d7b6a"/>', '<path d="M180 52 L220 52 L238 72 L222 66 L208 76 L194 64 L176 74 L162 72Z" fill="#ffffff"/>') +
    contorno('<path d="M90 150 L180 52 L220 52 L310 150"/>', '<path d="M162 72 L176 74 L194 64 L208 76 L222 66 L238 72"/>') +
    relleno('<path d="M-10 150 C60 120 140 130 200 146 C270 126 340 124 410 140 L410 230 L-10 230Z" fill="#8bc34a"/>', '<path d="M-10 150 C60 120 140 130 200 146 C270 126 340 124 410 140 L410 230 L-10 230Z" fill="url(#garabato)"/>') +
    relleno('<ellipse cx="290" cy="190" rx="60" ry="16" fill="#4fc3f7"/>') + contorno('<ellipse cx="290" cy="190" rx="60" ry="16"/>') +
    frailejon(40, 160) + frailejon(80, 176) + frailejon(130, 166) + frailejon(190, 184) + frailejon(372, 160), 61)

# T7 Empanadas: cocina con estufa y olla; sin empanadas, ingredientes ni personas (se preguntan forma, ingredientes y quién).
svg('T7', 'Dibujo infantil a crayón de una cocina con una estufa, una olla y una ventana',
    relleno('<rect x="-10" y="-10" width="420" height="240" fill="#ffe0b2"/>', '<rect x="-10" y="-10" width="420" height="240" fill="url(#garabato)"/>') +
    relleno('<rect x="40" y="30" width="90" height="70" fill="#9fd3f5"/>') + contorno('<rect x="40" y="30" width="90" height="70"/>', '<path d="M85 30v70M40 65h90"/>') +
    sol(110, 50) +
    relleno('<rect x="-10" y="150" width="420" height="80" fill="#a1887f"/>') + contorno('<path d="M-10 150 H410"/>') +
    relleno('<rect x="200" y="100" width="150" height="80" fill="#eceff1"/>') +
    contorno('<rect x="200" y="100" width="150" height="80"/>', '<path d="M200 118 H350"/>', '<circle cx="230" cy="150" r="6"/><circle cx="260" cy="150" r="6"/><circle cx="290" cy="150" r="6"/><circle cx="320" cy="150" r="6"/>') +
    relleno('<path d="M236 70 h60 v30 h-60Z" fill="#78909c"/>') + contorno('<path d="M236 70 h60 v30 h-60Z"/>', '<path d="M230 70 h72"/>', '<path d="M260 64 h12"/>') +
    contorno('<path d="M250 58c-6-8 6-12 0-20M270 56c-6-8 6-12 0-20M286 58c-6-8 6-12 0-20"/>', c='#90a4ae', w=3) +
    relleno('<rect x="30" y="120" width="120" height="30" fill="#ef5350"/>') + contorno('<rect x="30" y="120" width="120" height="30"/>') +
    contorno('<path d="M36 126h108M36 136h108M36 146h108M50 120v30M80 120v30M110 120v30"/>', c='#ffffff', w=2), 71)

# T8 río Cauca: río serpenteando entre montañas; sin cultivos, represas, basura, peces ni mar (se preguntan usos y recorrido).
svg('T8', 'Dibujo infantil a crayón de un río que serpentea entre montañas verdes',
    cielo() + sol(350, 38) + nube(40, 40) + nube(200, 26, .7) +
    relleno('<path d="M-10 110 L70 40 L150 100 L230 34 L320 104 L410 60 L410 140 L-10 140Z" fill="#4c9a5a"/>') +
    contorno('<path d="M-10 110 L70 40 L150 100 L230 34 L320 104 L410 60"/>') +
    relleno('<path d="M-10 120 H410 V230 H-10Z" fill="#5cc06a"/>', '<path d="M-10 120 H410 V230 H-10Z" fill="url(#garabato)"/>') +
    relleno('<path d="M200 118 C170 140 260 150 230 170 C200 190 90 186 120 230 L190 230 C170 196 280 196 290 170 C300 146 220 138 214 118Z" fill="#4fc3f7"/>') +
    contorno('<path d="M200 118 C170 140 260 150 230 170 C200 190 90 186 120 230"/>', '<path d="M214 118 C220 138 300 146 290 170 C280 196 170 196 190 230"/>') +
    contorno('<path d="M210 140c6 2 10 0 14 2M180 196c8 2 14 0 20 2M226 176c6 2 10 0 14 2"/>', c='#ffffff', w=2.5) +
    arbol(60, 160, 22) + arbol(330, 170, 24) + arbol(370, 140, 16, '#4caf50') + arbol(30, 200, 14, '#4caf50'), 81)
print('ok')
