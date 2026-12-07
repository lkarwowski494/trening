// Generator póz rodziny core_standing po stronie agenta (wersja 1.1, 26.10.2026): brzuch i skos w staniu, siedzeniu i na piłce — skłony boczne, skręty, wiatrak, Pallof, wyciąg po skosie (woodchop, judo flip), landmine.
// Pozy WYLICZONE z modelu: układ klatki piersiowej z silnika (trunkAxes: skłon boczny, skręt, obrót), chwyty rąk wyrażone w tym układzie (ciężar podąża za klatką), miednica i nogi nieruchome (nogi z hipY).
// Błędów katalogu rodzina nie ma (mis.jerk to tempo, bez animacji): bledy: [].
import { v2, BODY, R, r1, lerp, lerp3, ease, HIP, K, poza, PODLOGA, hipY, klatkaPiersiowa, kolano2D, dNogi, rPlan } from './dol.mjs';
import { dChwytu, BODY as BODY_, chwytPlecy } from './model.mjs';

export const RODZINA = 'core_standing';
const US = [0, 0.25, 0.5, 0.75, 1];
const US9 = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1]; /* wiatrak i bent press: dłuższy ruch ręki, więcej klatek (łuk, nie cięciwa) */
const US17 = Array.from({ length: 12 }, (_, i) => Math.round(i / 11 * 1000) / 1000); /* Bent Press (12 klatek = maksimum kontraktu): ruch miednicy po łuku, więcej klatek (ciągłość ≤ 6 cm na 1/48 ruchu) */
const a01 = ease;
export const WYJATKI = {
  'Seated Barbell Twist': 'sztanga w modelu leży zawsze wzdłuż osi z (dłonie na jej osi, ±0,6 cm), a skręt tułowia ze sztangą na plecach obraca sztangę wokół osi pionowej — sprzęt „sztanga” nie ma obrotu w poziomie, więc chwyt zeszłby z osi sztangi',
};
export const PRZYBLIZENIA = {};
const D = 63.4;
const nrm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
const sub = (a, b) => a.map((x, i) => x - b[i]);

/** Stanie: kostki (0, 7, ±zs), miednica nad nimi (hipY, zgięcie kolan k). Zwraca { m, R, L } do K. */
function stanie(zs = 12, k = 4, rot = 10) {
  const aL = [0, 7, -zs]; const y = hipY(aL, 0, -HIP(), k); const m = [0, y];
  return { m, R: { a: [0, 7, zs], pod: 0, rot, pole: [0.15, 0.2, 0.1] }, L: { a: aL, pod: 0, rot, pole: [0.15, 0.2, -0.1] } };
}
/** Chwyt z odległością: ręka od barku S do punktu g (z dowolnym kierunkiem) skrócona do długości ramienia D, jeśli trzeba. */
const nieDalej = (S, g, d = D) => { const v = sub(g, S); const l = Math.hypot(...v); if (l <= d) return g; return S.map((x, i) => x + v[i] * d / l); };
const rekaWisi = (S, z, d = D) => { const dz = z - S[2]; const ly = Math.sqrt(Math.max(1, d * d - dz * dz)); return [S[0], S[1] - ly, z]; };
const biodro = (st, sg) => ({ g: [st.m[0] + 2, st.m[1] + 2, sg * (HIP() + 11)], pole: [0, -0.3, sg] });
const sprzetBaza = () => [PODLOGA(-130, 150)];
/** Sztanga na plecach (KO-182, 03.12.2026): rozstaw dłoni i biegun łokcia z szablonu wspólnego (chwytPlecy = rig przysiadu przy tułowiu pionowym), biegun obrócony
 *  z klatką piersiową (skręt, skłon boczny) — dawniej kopia ±32 cm i biegun w świecie [−0,7, −1, 0,5] (łokieć przed klatką). */
const plecy = (c, sg) => { const b = chwytPlecy(0, sg); const P = b.pole; return { z: b.z, pole: [0, 1, 2].map((i) => c.front[i] * P[0] + c.up[i] * P[1] + c.right[i] * P[2]) }; };

/** Pozy z funkcji klatek: fr(u) → klatka kontraktu. */
const zloz = (cw, sprzet, fr, us = US) => poza(RODZINA, cw, sprzet, us.map(fr), []);

/* ================= skłony boczne ================= */
/** Skłon boczny w staniu z hantlem w prawej ręce (zwisa pionowo), skłon w prawo (w stronę ciężaru). */
function sklonHantel(cw, o = {}) {
  const { lean1 = 28, kettlebell = false } = o; const st = stanie(14);
  const fr = (u) => { const lean = lean1 * a01(u); const c = klatkaPiersiowa(st.m, 0, { lean }); const sR = c.sh(1);
    const g = rekaWisi(sR, 27); return K({ u, m: st.m, p: 0, head: 0, lean, R: st.R, L: st.L, hr: { g, pole: [0, 0, 1] }, hl: biodro(st, -1) }); };
  return zloz(cw, [...sprzetBaza(), kettlebell ? { rodzaj: 'kettlebell', trzyma: 'R', dzwon: 'dol' } : { rodzaj: 'hantel', trzyma: 'R' }], fr);
}
/** Skłon boczny ze sztangą na barkach (chwyt szeroko), skłon w prawo. */
function sklonSztanga(cw) {
  const st = stanie(14);
  const fr = (u) => { const lean = 28 * a01(u); const c = klatkaPiersiowa(st.m, 0, { lean }); const y0 = c.pt(-3, -12.8, 0)[1]; const g = (sg) => { const b = plecy(c, sg); const q = c.pt(-3, -12.8, b.z); return { g: [q[0], y0, q[2]], pole: b.pole }; }; /* sztanga pozostaje pozioma (chwyt ±0,6 cm od osi), tułów się pochyla */
    return K({ u, m: st.m, p: 0, head: 0, lean, R: st.R, L: st.L, hr: g(1), hl: g(-1) }); };
  return zloz(cw, [...sprzetBaza(), { rodzaj: 'sztanga', talerze: true, podazaZaChwytem: true, dlugosc: 220 }], fr);
}
/** Skłon boczny jednorącz przy wysokim wyciągu: prawa ręka trzyma uchwyt nad głową (ramię wzdłuż osi tułowia), skłon w lewo (od kolumny). */
function sklonWyciag(cw) {
  const st = stanie(14);
  const fr = (u) => { const lean = -26 * a01(u); const c = klatkaPiersiowa(st.m, 0, { lean }); const g = nieDalej(c.sh(1), c.pt(61, 16, 19)); return K({ u, m: st.m, p: 0, head: 0, lean, R: st.R, L: st.L, hr: { g, pole: [0.1, 0.3, 1] }, hl: biodro(st, -1) }); };
  return zloz(cw, [...sprzetBaza(), { rodzaj: 'wyciag', x: 0, y: 210, z: 52, chwyt: 'uchwyt', trzyma: 'R' }], fr);
}

/** Siad na piłce gimnastycznej (promień 32,5): miednica na szczycie, stopy na podłodze. */
function siadPilka() {
  const m = [0, 64.5]; const ak = (sg) => ({ a: [40, 7, sg * 28], pod: 0, rot: 10, pole: [0.8, 0.3, sg * 0.7] }); /* piłka 55 cm (promień 27,5), kolana szeroko po bokach */
  return { m, R: ak(1), L: ak(-1), sprzet: [{ rodzaj: 'pilka_gimnastyczna', x: 0, promien: 27.5 }] };
}
/** Skłon boczny na piłce z hantlem w prawej ręce, skłon w prawo. */
function sklonPilka(cw) {
  const st = siadPilka();
  const fr = (u) => { const lean = 26 * a01(u); const c = klatkaPiersiowa(st.m, 0, { lean }); const g = rekaWisi(c.sh(1), 31);
    return K({ u, m: st.m, p: 0, head: 0, lean, R: st.R, L: st.L, hr: { g, pole: [0, 0, 1] }, hl: { g: [st.m[0] + 2, st.m[1] + 4, -(HIP() + 11)], pole: [0, -0.3, -1] } }); };
  return zloz(cw, [PODLOGA(-80, 120), ...st.sprzet, { rodzaj: 'hantel', trzyma: 'R' }], fr);
}
/** Cable crunch na półkuli balansowej ze skłonem bocznym: siad na półkuli (promień 30), dłonie przy głowie z linkami od niskich bloczków za plecami; zgięcie do przodu i skłon w prawo. */
/** Bosu Ball Cable Crunch With Side Bends (KO-192 RH2c, 06.12.2026; docs/koordynacja/ko-182/pytania-rh2.md pkt 7): LEŻENIE tyłem na kopule — lędźwie na kopule, pośladki tuż nad podłogą,
 * stopy na podłodze, dwa dolne wyciągi za głową; spięcie: tułów unosi się wzdłuż linek (kręgosłup z wygięcia nad kopułą do lekkiego zaokrąglenia), a skłon boczny (lean) jak dotąd — faza skłonów
 * [OTWARTE]. Dawniej siad pionowo na kopule (miednica 41 cm) — bez źródła. Miednica tuż przy kopule (odległość od środka ≥ promień + promień miednicy), odcinek lędźwiowy styczny do kopuły.
 * o: { mx, my, p0, p1, b0, b1, lean1, ax }. */
function bosuCrunch(cw, o = {}) {
  const { mx = 40, my = 13, p0 = -58, p1 = -30, b0 = -40, b1 = 10, lean1 = 24, ax = 58 } = o;
  const m = [mx, my]; const ak = (sg) => ({ a: [mx + ax, 7, sg * 16], pod: 0, rot: 10, pole: [0.3, 1, sg * 0.1] });
  const fr = (u) => { const a = a01(u); const p = lerp(p0, p1, a), bend = lerp(b0, b1, a), lean = lean1 * a; const c = klatkaPiersiowa(m, p, { lean, bend });
    const g = (sg) => ({ g: c.pt(21, -6, sg * 16), pole: [0, 0, sg] }); return K({ u, m, p, bend, head: p * 0.6 + bend * 0.5, lean, R: ak(1), L: ak(-1), hr: g(1), hl: g(-1) }); }; /* głowa za zgięciem kręgosłupa (R2, RJ KO-182, 06.12.2026): zaokrąglenie przy spięciu = broda bliżej klatki */
  return zloz(cw, [PODLOGA(-110, 120), { rodzaj: 'bosu', x: 0, z: 0 }, { rodzaj: 'wyciag', dwa: true, x: -85, y: 25, z: 55, chwyt: 'uchwyt' }], fr);
}

/* ================= skręty ================= */
/** Skręt w obie strony: twist od −t do +t. ramiona: funkcja (c, u) → { hr, hl } w układzie klatki. */
function skret(cw, { m, nogi, p = 0, bend = 0, t = 36, rece, sprzet, head, us = US }) {
  const fr = (u) => { const tw = lerp(-t, t, a01(u)); const c = klatkaPiersiowa(m, p, { twist: tw, bend }); const g = rece(c, u);
    return K({ u, m, p, bend, head: head ?? p * 0.5, twist: tw, R: nogi.R, L: nogi.L, hr: g.hr, hl: g.hl }); };
  return zloz(cw, sprzet, fr, us);
}
const rekiPrzed = (a, b, rozst = 3, pole = [0.2, -0.6, 0]) => (c) => ({ hr: { g: c.pt(a, b, rozst), pole: [pole[0], pole[1], 1] }, hl: { g: c.pt(a, b, -rozst), pole: [pole[0], pole[1], -1] } });

function russianTwist(cw) {
  const m = [0, 9.5]; const p = -45; const ak = (sg) => ({ a: [34, 7, sg * 12], pod: 0, rot: 10, pole: [0.2, 1, sg * 0.1] });
  return skret(cw, { m, nogi: { R: ak(1), L: ak(-1) }, p, t: 38, rece: rekiPrzed(-10, 30), sprzet: [PODLOGA(-110, 110)] });
}
function skretSztanga(cw) {
  const top = 46; const m = [0, top + 11.8]; const ak = (sg) => ({ a: [40, 7, sg * 10], pod: 0, rot: 10, pole: [1, 0.4, sg * 0.05] });
  const fr = (u) => { const tw = lerp(-36, 36, a01(u)); const c = klatkaPiersiowa(m, 0, { twist: tw }); const g = (sg) => { const b = plecy(c, sg); return { g: c.pt(-3, -12.8, b.z), pole: b.pole }; }; /* gryf 3 cm pod linią barków, jak w lunge i calf_raise */
    return K({ u, m, p: 0, head: 0, twist: tw, R: ak(1), L: ak(-1), hr: g(1), hl: g(-1) }); };
  return zloz(cw, [PODLOGA(-120, 140), { rodzaj: 'skrzynia', x0: -30, x1: 8, top }, { rodzaj: 'sztanga', talerze: true, podazaZaChwytem: true, dlugosc: 220 }], fr);
}
function skretPilkaLekarska(cw) {
  const st = stanie(16, 8);
  return skret(cw, { m: st.m, nogi: { R: st.R, L: st.L }, t: 40, rece: (c) => ({ hr: { g: c.pt(-10, 24, 11), pole: [-0.2, -1, 0.6] }, hl: { g: c.pt(-10, 24, -11), pole: [-0.2, -1, -0.6] } }), sprzet: [PODLOGA(-110, 110), { rodzaj: 'pilka_lekarska' }] });
}
/** Cable Russian Twists (r1 W3, 10.11.2026; karta: „oprzyj górę pleców na piłce gimnastycznej, unieś biodra w linię z tułowiem, uchwyt na prostych rękach nad klatką, obróć tułów w bok, nie uginając rąk”):
 * leżenie na piłce 55 cm górą pleców (tułów poziomo, biodra o ok. 2° wyżej niż barki), kolana ~95°, stopy płasko; ręce proste pionowo nad klatką (długość ramienia z dłonią · fRamienia), skręt klatki ±36° wokół osi tułowia. */
function cableRussianTwist(cw, { th = -14, K = 80, fRamienia = 1.007 } = {}) {
  const T = BODY().trunk; const rb = 27.5; const xb = -T + 15; const Sx = [xb + (rb + 9.5) * -Math.sin(th * R) - 15 * Math.cos(th * R), rb + (rb + 9.5) * Math.cos(th * R) - 15 * Math.sin(th * R)];
  const m = [Sx[0] + T * Math.cos(th * R), Sx[1] + T * Math.sin(th * R)]; const zA = 12; const rr = rPlan(dNogi(K), HIP() - zA); const xa = r1(m[0] + Math.sqrt(Math.max(1, rr * rr - (m[1] - 7) ** 2)));
  const ak = (sg) => ({ a: [xa, 7, sg * zA], pod: 0, rot: 10, pole: [0.1, 1, sg * 0.08] }); const sh = BODY().shHalf;
  const rece = (c) => { const a = -6; const bb = Math.sqrt((fRamienia * D) ** 2 - a * a - (sh - 3) ** 2); return { hr: { g: c.pt(a, bb, 3), pole: [0.2, 0, 1] }, hl: { g: c.pt(a, bb, -3), pole: [0.2, 0, -1] } }; };
  return skret(cw, { m, nogi: { R: ak(1), L: ak(-1) }, p: -(90 + th), head: -86, t: 36, us: US9, rece, sprzet: [PODLOGA(-130, xa + 60), { rodzaj: 'pilka_gimnastyczna', x: r1(xb), promien: rb }, { rodzaj: 'wyciag', x: -20, y: 160, z: 100, chwyt: 'uchwyt', trzyma: 'obie' }] });
}

/* ================= Pallof ================= */
function pallof(cw, { rot = false }) {
  const st = stanie(16, 10); const m = st.m;
  const fr = (u) => { const a = a01(u); const tw = rot ? -30 * a : 0; const c = klatkaPiersiowa(m, 0, { twist: tw }); const b = lerp(16, 57.7, a); const lok = (sg) => ({ g: c.pt(-22, b, sg * 3), pole: [0, -1, sg * 0.5] });
    return K({ u, m, p: 0, head: 0, twist: rot ? tw : undefined, R: st.R, L: st.L, hr: lok(1), hl: lok(-1) }); };
  return zloz(cw, [PODLOGA(-100, 140), { rodzaj: 'wyciag', x: 36, y: 118, z: 75, chwyt: 'uchwyt', trzyma: 'obie' }], fr);
}

/* ================= skręt jednostronny: woodchop, judo flip, landmine ================= */
function woodchop(cw, { odGory = true, y = 190 }) {
  const st = stanie(18, 8);
  const fr = (u) => { const a = a01(u); const tw = odGory ? lerp(28, -30, a) : lerp(-28, 30, a); const p = lerp(0, odGory ? 18 : -2, a); const c = klatkaPiersiowa(st.m, p, { twist: tw });
    const aa = odGory ? lerp(8, -42, a) : lerp(-40, 14, a); const g = (sg) => ({ g: c.pt(aa, 36, sg * 3), pole: [0, -0.6, sg * 0.5] }); void sg0;
    return K({ u, m: st.m, p, head: p * 0.5, twist: tw, R: st.R, L: st.L, hr: g(1), hl: g(-1) }); };
  return zloz(cw, [PODLOGA(-100, 140), { rodzaj: 'wyciag', x: odGory ? 42 : 110, y, z: odGory ? 90 : -70, chwyt: 'lina', trzyma: 'obie' }], fr);
}
const sg0 = 0;
/** Landmine Rotation (r1 W4, 10.11.2026): gryf sztywny o długości L przymocowany do osi P, dłonie na jego końcu (koniec gryfu = środek chwytów; krótki odcinek „sztanga” 20 cm przy chwycie, jak w Landmine Press (overhead_press), to wpis wymagany przez katalog). Klatka skręca się wokół osi pionowej, więc dłonie (B cm przed klatką)
 * zataczają łuk: w bok (z = B·sin) i do tyłu (x = B·cos), a ponieważ koniec gryfu leży na sferze o promieniu L wokół P, wysokość wynika z długości gryfu (y = P.y + sqrt(L² − Δx² − z²)) — na bokach koniec jest niżej niż na środku. */
function landmine(cw) {
  const st = stanie(18, 8); const x0 = 30; const L = 200; const P = [x0 + 176, 5, 0]; const B = 36;
  const fr = (u) => { const tw = lerp(-32, 32, a01(u)); const c = klatkaPiersiowa(st.m, 0, { twist: tw }); const xh = x0 + B * (Math.cos(tw * R) - 1); const zh = B * Math.sin(tw * R) + c.sc[2];
    const y = P[1] + Math.sqrt(L * L - (xh - P[0]) ** 2 - zh * zh); const g = (sg) => ({ g: [xh, y, zh + sg * 3], pole: [0, -0.6, sg * 0.5] }); return K({ u, m: st.m, p: 0, head: 0, twist: tw, R: st.R, L: st.L, hr: g(1), hl: g(-1) }); };
  return zloz(cw, [PODLOGA(-100, 240), { rodzaj: 'landmine', x: P[0], y: P[1], z: 0, dlugosc: L }, { rodzaj: 'sztanga', podazaZaChwytem: true, talerze: false, dlugosc: 20 }], fr); /* wpis „sztanga” wymusza katalog (requires landmine + barbell); 20 cm jak w zrecenzowanym Landmine Press, dłonie razem na jej osi z */
}

/* ================= wiatrak i bent press ================= */
/** Nogi do wiatraka: stopy szeroko (zs), palce na zewnątrz (rot), prawe biodro wypchnięte w stronę ciężaru (zo, przesunięcie boczne miednicy); kostki w świecie (stoją w miejscu), wysokość miednicy z lewej, dalszej nogi. */
function nogiWiatrak(zs, zo, rot, hx = 0) {
  const aL = [0, 7, -zs]; const y = hipY(aL, hx, zo - HIP(), 8); const m = [hx, y];
  return { m, R: { a: [0, 7, zs], pod: 0, rot, pole: [0.15, 0.2, 0.1] }, L: { a: aL, pod: 0, rot, pole: [0.15, 0.2, -0.1] } };
}
/** Wiatrak (poprawki po recenzji 27.10.2026): biodro wypchnięte w stronę ciężaru, zgięcie w biodrach (pochylenie tułowia) z przechyłem ku nodze przeciwnej i SKRĘTEM KLATKI ku ciężarowi (skretTulowia; w prawdziwym ruchu klatka
 * zwraca się ku ręce z ciężarem, więc ramię nad głową leży w płaszczyźnie czołowej klatki, a nie w jej strzałkowej — bez skrętu zgięcie barku wychodziło do ok. 240° i potrzebny był wyjątek zakresu),
 * ręka z ciężarem prosta pionowo nad barkiem, DOLNA ręka prosta (łokieć ≤ 15°), skierowana ku wewnętrznej stronie przedniej nogi (dłoń zjeżdża po goleni, nisko nad podłogą).
 * `podwojny`: drugi kettlebell w dolnej ręce (dzwon w dół). */
function wiatrak(cw, { lean1 = -34, pitch1 = 64, zo1 = 7, twist1 = 40, podwojny = false, zs = 20, dolna = [22, 40, -10], hx1 = -18 }) {
  const st = nogiWiatrak(zs, zo1, 30);
  const mA = (a) => { const hx = hx1 * a; return [hx, hipY([0, 7, -zs], hx, zo1 - HIP(), 8)]; }; /* biodro cofnięte w tył (środek ciężkości z kettlebellem nad stopami) */
  const fr = (u) => { const a = a01(u); const lean = lean1 * a, p = pitch1 * a, tw = twist1 * a; const zo = zo1 * a; const m = mA(a); const c = klatkaPiersiowa([m[0], m[1]], p, { lean, twist: tw }); const sR = c.sh(1), sL = c.sh(-1);
    const dx = lerp(18, 11, a) + 14 * Math.sin(Math.PI * a); const gR = [sR[0] + dx, sR[1] + Math.sqrt(63.9 ** 2 - dx * dx), sR[2] + zo]; /* ramię nad głową lekko do przodu */
    /* dolna ręka: kierunek od wiszącego przy boku do celu przy wewnętrznej stronie nogi, długość = prosta ręka (łokieć ≈ 6°) */
    const c1 = klatkaPiersiowa(mA(1), pitch1, { lean: lean1, twist: twist1 }); const sL1 = c1.sh(-1); const cel = sub(dolna, [sL1[0], sL1[1], sL1[2] + zo1]);
    const dir = nrm(lerp3(nrm([0, -1, -0.3]), nrm(cel), a).map((x, i) => (i === 2 ? x - 0.12 * Math.sin(Math.PI * a) : x))); /* lekki łuk na zewnątrz w środku ruchu: dzwon omija udo */ const dl = dChwytu(6); const hl = [sL[0] + dir[0] * dl, sL[1] + dir[1] * dl, sL[2] + zo + dir[2] * dl];
    return K({ u, m, p, head: p * 0.4, lean, twist: tw, boczne: zo, R: st.R, L: st.L, hr: { g: gR, pole: [0.2, 0, 1] }, hl: { g: hl, pole: [0, 0, -1] } }); };
  const sprzet = [PODLOGA(-110, 120), { rodzaj: 'kettlebell', trzyma: 'R', dzwon: 'tyl' }];
  if (podwojny) sprzet.push({ rodzaj: 'kettlebell', trzyma: 'L', dzwon: 'dol' });
  return zloz(cw, sprzet, fr, US9);
}
/** Bent Press (poprawki po recenzjach 27.10.2026, runda 3): ciężar STOI nad stopami, a ciało schodzi POD niego — chwyt przesuwa się w poziomie najwyżej o kilka cm (konwencja ≤ 15 cm, reguła ciezar_stoi_poziomo), wysokość rośnie o ok. 11 cm
 * (≤ 15 cm wobec opadania barków ≥ 25 cm), przedramię stoi pionowo pod ciężarem w całym ruchu (reguła przedramie_pod_ciezarem), a ręka prostuje się, bo tułów się oddala, nie dlatego, że pcha.
 * Ciało jest WYLICZONE z toru ciężaru: łokieć leży pionowo pod nadgarstkiem (E = chwyt − pion · długość przedramienia z dłonią), a miednica jest cofnięta w tył (hx) tak, żeby bark leżał o długość ramienia od łokcia —
 * biodro wypchnięte w tył i w bok (zo) pod ciężar, środek ciężkości z ciężarem nad stopami (reguła srodek_ciezkosci_podparcie). Skręt klatki i skłon boczny ku ciężarowi do granic kontraktu (±40°, ±35°).
 * Dolna ręka prosta ku wewnętrznej stronie nogi (jak w wiatraku). */
export function bentPress(cw, opcje = {}) {
  /* KO-192 RH2c (06.12.2026; docs/koordynacja/ko-182/pytania-rh2.md pkt 6): na dole ręka zablokowana, ramię pionowo nad barkiem. Dawniej koniec toru ciężaru (dG) był stały i łokieć
     zostawał zgięty 23°. Teraz dwa przebiegi: (1) rozwiązanie z dG wstępnym daje miednicę w a = 1, (2) koniec toru ciężaru = bark w a = 1 + pion · (ramię + przedramię z dłonią),
     więc łokieć leży pionowo nad barkiem, a ręka jest prosta; ciężar dalej prawie stoi (reguły ciezar_stoi_poziomo, przedramie_pod_ciezarem). */
  if (opcje.dG) return bentPressTor(cw, opcje);
  const wst = bentPressTor(cw, { ...opcje, dG: [6, 14, -6], tylkoKoniec: true }); const bd = BODY_();
  const n = (opcje.nachyl ?? 0) * Math.PI / 180; const L = bd.uarm + bd.farm + bd.hand; const kier = [Math.sin(n), Math.cos(n), 0]; /* ręka pochylona o nachyl° ku przodowi (+x) — zakres zgięcia barku */
  return bentPressTor(cw, { ...opcje, dG: [0, 1, 2].map((i) => r1(wst.S1[i] + kier[i] * L - wst.g0[i])) });
}
function bentPressTor(cw, { lean1 = -35, pitch1 = 64, twist1 = 40, zo1 = 18, k1 = 70, zs = 16, rack = [6, 18, 10], dolna = [22, 40, -10], dG = [6, 14, -6], zb = 3, sx = 12, k0 = 22, nachyl = 0, bx = 0, tylkoKoniec = false }) {
  const pF = (a) => { const n = nachyl * a * Math.PI / 180; return [Math.sin(n), Math.cos(n), 0]; }; /* kierunek przedramienia (łokieć → chwyt): pion w a = 0, pochylony o nachyl° w a = 1 */
  const aL = [0, 7, -zs]; const nogi = { R: { a: [-sx, 7, zs], pod: 0, rot: 20, pole: [0.15, 0.2, 0.1] }, L: { a: aL, pod: 0, rot: 20, pole: [0.15, 0.2, -0.1] } }; /* stanie w rozkroku: noga po stronie ciężaru cofnięta o sx, żeby wielokąt podparcia sięgał pod cofniętą miednicę */ const bd = BODY_(); const l2 = bd.farm + bd.hand;
  const c0 = klatkaPiersiowa([0, hipY(aL, 0, -HIP(), k0)], 0, {}); const g0 = c0.pt(...rack); /* hantel przy barku */
  const gAt = (a) => [g0[0] + dG[0] * a + bx * Math.sin(Math.PI * a), g0[1] + dG[1] * a, g0[2] + dG[2] * a + zb * Math.sin(Math.PI * a)]; /* bx: łuk toru ciężaru ku przodowi w środku ruchu (środek ciężkości nad stopami) */
  /* miednica x (hx), dla której bark prawy leży o długość ramienia od łokcia, który stoi pionowo pod chwytem; pierwsze (najbliższe kostek) przecięcie od przodu */
  const yMied = (hx, zo, kk) => Math.min(hipY(aL, hx, zo - HIP(), kk), hipY(nogi.R.a, hx, zo + HIP(), kk)); /* miednica niżej z dwóch nóg (obie sięgają) */
  const korzenie = (a, p, lean, tw, G) => {
    const rel = klatkaPiersiowa([0, 0], p, { lean, twist: tw }).sh(1); const zo = zo1 * a; const kk = lerp(k0, k1, a); const F = pF(a); const E = [G[0] - F[0] * l2, G[1] - F[1] * l2, G[2]];
    const f = (hx) => Math.hypot(hx + rel[0] - E[0], yMied(hx, zo, kk) + rel[1] - E[1], zo + rel[2] - E[2]) - bd.uarm; const out = [];
    for (let x = 30; x > -70; x -= 0.25) { if (f(x) * f(x - 0.25) <= 0) { let lo = x - 0.25, hi = x; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid; } out.push((lo + hi) / 2); } }
    return out;
  };
  /* tablica miednicy x po a (krok 1/128), gałąź rozwiązania ciągła: z a = 0 pierwsze przecięcie od przodu, dalej korzeń najbliższy poprzedniemu */
  const N = 128; const hxTab = []; for (let i = 0; i <= N; i++) { const a = i / N; const r = korzenie(a, pitch1 * a, lean1 * a, twist1 * a, gAt(a)); if (!r.length) throw new Error(`bentPress: brak miednicy dla a = ${a}`); hxTab.push(i === 0 ? r[0] : r.reduce((q, x) => (Math.abs(x - hxTab[i - 1]) < Math.abs(q - hxTab[i - 1]) ? x : q))); }
  const hxDla = (a) => { const t = a * N, i = Math.min(N - 1, Math.floor(t)); return lerp(hxTab[i], hxTab[i + 1], t - i); };
  if (tylkoKoniec) { const m = [hxDla(1), yMied(hxDla(1), zo1, k1)]; const sR = klatkaPiersiowa(m, pitch1, { lean: lean1, twist: twist1 }).sh(1); return { S1: [sR[0], sR[1], sR[2] + zo1], g0 }; }
  const m1 = [hxDla(1), yMied(hxDla(1), zo1, k1)]; const sL1 = klatkaPiersiowa(m1, pitch1, { lean: lean1, twist: twist1 }).sh(-1); const cel = sub(dolna, [sL1[0], sL1[1], sL1[2] + zo1]); /* kierunek wolnej ręki w u = 1: ku wewnętrznej stronie nogi */
  const fr = (u) => { const a = a01(u); const lean = lean1 * a, p = pitch1 * a, tw = twist1 * a, zo = zo1 * a; const G = gAt(a); const hx = hxDla(a); const m = [hx, yMied(hx, zo, lerp(k0, k1, a))];
    const c = klatkaPiersiowa(m, p, { lean, twist: tw }); const sR = c.sh(1), sL = c.sh(-1); const S = [sR[0], sR[1], sR[2] + zo];
    const F = pF(a); const E = [G[0] - F[0] * l2, G[1] - F[1] * l2, G[2]]; const n = nrm(sub(G, S)); const v = sub(E, S); const t = v[0] * n[0] + v[1] * n[1] + v[2] * n[2]; const pole = nrm(sub(E, S.map((x, i) => x + n[i] * t))); /* łokieć pod chwytem: biegun = odsunięcie łokcia od osi bark–chwyt */
    const dir = nrm(lerp3(nrm([0, -1, -0.3]), nrm(cel), a).map((x, i) => (i === 2 ? x - 0.12 * Math.sin(Math.PI * a) : x))); const dl = dChwytu(6); const hl = [sL[0] + dir[0] * dl, sL[1] + dir[1] * dl, sL[2] + zo + dir[2] * dl];
    return K({ u, m, p, head: p * 0.4, lean, twist: tw, boczne: zo, R: nogi.R, L: nogi.L, hr: { g: G, pole }, hl: { g: hl, pole: [0, 0, -1] } }); };
  return zloz(cw, [PODLOGA(-110, 120), { rodzaj: 'hantel', trzyma: 'R' }], fr, US17); /* hantel, nie kettlebell: dzwon „tyl” w pozycji rack przenika tułów (6,5 cm) i ramię (2,4 cm) — generator nie ma pozycji rack z dzwonem w bok */
}

export function generuj() {
  return {
    'Barbell Side Bend': () => sklonSztanga('Barbell Side Bend'),
    'Side Bend (hantel)': () => sklonHantel('Side Bend (hantel)'),
    'One-Arm High-Pulley Cable Side Bends': () => sklonWyciag('One-Arm High-Pulley Cable Side Bends'),
    'Weighted Ball Side Bend': () => sklonPilka('Weighted Ball Side Bend'),
    'Bosu Ball Cable Crunch With Side Bends': () => bosuCrunch('Bosu Ball Cable Crunch With Side Bends', { mx: 43, my: 11, p0: -48, b0: -15, p1: -32, b1: 25 }),
    'Russian Twist': () => russianTwist('Russian Twist'),
    'Medicine Ball Full Twist': () => skretPilkaLekarska('Medicine Ball Full Twist'),
    'Cable Russian Twists': () => cableRussianTwist('Cable Russian Twists'),
    'Pallof Press': () => pallof('Pallof Press', { rot: false }),
    'Pallof Press With Rotation': () => pallof('Pallof Press With Rotation', { rot: true }),
    'Cable Woodchop': () => woodchop('Cable Woodchop', { odGory: true, y: 190 }),
    'Cable Judo Flip': () => woodchop('Cable Judo Flip', { odGory: false, y: 55 }),
    'Landmine Rotation': () => landmine('Landmine Rotation'),
    'Kettlebell Windmill': () => wiatrak('Kettlebell Windmill', {}),
    'Double Kettlebell Windmill': () => wiatrak('Double Kettlebell Windmill', { podwojny: true }),
    'Bent Press': () => bentPress('Bent Press', { pitch1: 58, twist1: 40, k1: 72, sx: 12, nachyl: 12, bx: 6, rack: [10, 18, 10] }),
  };
}
