import asyncio, os, json, re, edge_tts
proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
U = json.load(open('units_tts.json'))
VOZ = {t: ('es-CO-SalomeNeural' if int(t[1:]) % 2 == 1 else 'es-CO-GonzaloNeural') for t in U}
tok = lambda s: re.findall(r"[\wáéíóúüñÁÉÍÓÚÜÑ]+", s)
async def gen(t):
    units = U[t]
    text = '\n\n'.join(units)
    c = edge_tts.Communicate(text, VOZ[t], rate='-8%', boundary='WordBoundary', proxy=proxy)
    audio = bytearray(); words = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary': words.append((ch['offset'] / 1e7, ch['text']))
    open(f'out/{t}.mp3', 'wb').write(audio)
    # inicio de cada oración = tiempo de su primera palabra
    starts, wi = [], 0
    for u in units:
        n = len(tok(u))
        starts.append(round(max(0, words[wi][0] - 0.05), 2) if wi < len(words) else None)
        # avanzar contando palabras (la voz puede unir o separar tokens; se ajusta por texto)
        cnt = 0
        while wi < len(words) and cnt < n:
            cnt += max(1, len(tok(words[wi][1]))); wi += 1
    return t, starts, len(words), sum(len(tok(u)) for u in units)
async def main():
    os.makedirs('out', exist_ok=True); res = {}
    for t in U:
        t, s, nw, nt = await gen(t); res[t] = s
        print(t, VOZ[t], 'palabras voz/texto', nw, nt, s)
    json.dump(res, open('tiempos_edge.json', 'w'))
asyncio.run(main())
