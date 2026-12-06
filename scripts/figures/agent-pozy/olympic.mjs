// Generator póz rodziny olympic (zarzut, rwanie, podrzut i ich odmiany) po stronie agenta (wersja 1.1, 26.10.2026).
// Ruch dwufazowy z przechwytem: ciąg (podłoga/zawis/bloki → wyprost na palcach) → przechwyt (zarzut: sztanga na barkach; rwanie i podrzut: nad głową), u = 1 = pozycja po przechwycie (power: ćwierć przysiadu,
// pełny: głęboki przysiad, split: wykrok). Sztanga jest zakotwiczona w świecie, dopóki ręce są proste (chwyt w punkcie sztangi, pochylenie tułowia z zasięgu ramienia), a po wyprostie przechodzi do układu tułowia (przy barkach / nad głową).
// Kinematyka: kąty uda i kolana z FK (dyn.mjs: P), tułów z zasięgu ramion (pitchDoChwytu). Ruch szybki z natury: ćwiczenia z deklaracją „dynamiczne” w danych sensu.
import { kostkaNaPalcach, r1, BODY } from './model.mjs';
import { bledyCwiczenia } from '../v2-validate.mjs';
import { wczytajTeksty } from '../v2-jakosc.mjs';
import { katyNogi, P, mix, ruch, bladZRuchu, zbuduj, PODLOGA, bledyZOpisem, biodroZKostki, pitchDoChwytu, wyjatkiOpisu, jednokierunkowa } from './dyn.mjs';

export const RODZINA = 'olympic';
const OTW = 'ćwiczenie otwarte: brak wskazówek i źródła ruchu (data/zrodla/figury-sens.json → olympic.otwarte); poza wróci po opisie ruchu przez badacza';
export const WYJATKI = { 'Rack Delivery': OTW };
export const PRZYBLIZENIA = {
  'Clean and Jerk': 'zarzut do ćwierć przysiadu, wstanie, krótkie ugięcie i podrzut z wykrokiem w jednym przebiegu',
  'Muscle Snatch': 'ruch bez ponownego ugięcia nóg: sztanga z zawisu nad głowę na prostych nogach (przechwyt na palcach)',
  'Hang Clean': 'start ze sztangą na udach (zawis), pierwsza klatka bez opuszczania sztangi do kolan',
  'Hang Snatch': 'start ze sztangą na udach (zawis), pierwsza klatka bez opuszczania sztangi do kolan',
};
export const POMINIETE_BLEDY = {};
export const WYJATKI_OPISU = wyjatkiOpisu(RODZINA);
const yP = (pod) => kostkaNaPalcach(0, pod);
/** Palce stoją w miejscu, gdy pięta się unosi (poprawka 2, 04.11.2026; R6: palce w podporze nie suną się > 2 cm): kostka jedzie w przód o tyle, o ile palec cofałby się przy obrocie stopy (obrót wektora kostka → palce o podbicie). x kostki dla stopy płasko = 0. */
export const przesuniecieKostki = (pod) => { const f = pod * Math.PI / 180; const rel = (g) => BODY().toeFwd * Math.cos(g) + BODY().ankleH * Math.sin(g); return rel(0) - rel(f); };
/** Kostka (układ projektowy: bez korekty na unoszenie pięty) stopy stojącej na palcach przy podbiciu pod, wysokość nad stykiem dy (cm), x kostki płasko x0. Korektę palców dodaje kor() przy budowie klatki. */
const ROT = 10; /* rotacja stopy na zewnątrz (stopień, domyślna silnika) */
const stopa = (pod, dy = 0.4, x0 = 0) => [x0, yP(pod) + dy];
/** Poprawka szerokości kostki (z) na unoszenie pięty: oś stopy jest obrócona o ROT, więc przesunięcie wzdłuż stopy zmienia też z palców. */
const dzKostki = (pod) => przesuniecieKostki(pod) * Math.sin(ROT * Math.PI / 180);
const SPRZ = (...extra) => [PODLOGA(-130, 200), { rodzaj: 'sztanga', talerze: true, podazaZaChwytem: true, dlugosc: 220 }, ...extra];
const RACK = () => ({ rodzaj: 'slupek', x: -75, h: 215, hak: 140 });

/**
 * Punkt zwrotny. A kostka prawej nogi, al/k noga, pod podbicie; chwyt: bar [x, y] w świecie (w = 1: sztanga w świecie, ręce proste: pochylenie z zasięgu; w = 0: w układzie tułowia rel [w górę, do przodu]);
 * z rozstaw chwytu (połowa), pole łokcia, AL (lewa stopa, IK; wykrok), zs rozstaw kostek.
 */
function wp(o) {
  const A = o.A ?? [0, 7]; const ra = { g: o.bar ?? [0, 0], rel: o.rel ?? [0, 0], w: o.w ?? 1, z: o.z ?? 25, pole: o.pole ?? [0, -1, 0.25], reach: o.reach ?? 63.2, ...(o.plecy ? { plecy: true } : {}) };
  const hip = biodroZKostki(A, -90 - o.al + o.k, o.k); const pitch = o.pitch ?? pitchDoChwytu(hip, ra, 0);
  const w = { A, al: o.al, k: o.k, pod: o.pod ?? 0, pitch, ra, ...(o.shrug !== undefined ? { shrug: o.shrug } : {}), kz: o.kz ?? 0.12, zR: (o.zs ?? 14) + dzKostki(o.pod ?? 0), zL: (o.zs ?? 14) + dzKostki(o.podL ?? (o.AL ? -60 : (o.pod ?? 0))), head: o.head ?? pitch * 0.4 };
  w.AL = o.AL ?? [A[0], A[1]]; w.podL = o.podL ?? (o.AL ? -60 : (o.pod ?? 0)); /* lewa stopa zawsze opisana (ciągłość: brak klucza w jednym punkcie zwrotnym = skok) */
  w.zbR = o.zs ?? 14; w.zbL = o.zs ?? 14; if (o.kontakt === false) w.kontakt = false; return przelicz(w);
}
/** Poprawka 2 (R6): między punktami zwrotnymi parametry stóp są mieszane liniowo, a droga palców zależy od podbicia nieliniowo; dlatego zapamiętujemy kostkę w układzie projektowym (px: x, dy: wysokość nad stykiem)
 * i przy budowie klatki: miednica zostaje tam, gdzie ją zaprojektowano (biodro z kostki projektowej), a kostka (cel nogi) jedzie w przód o przesuniecieKostki(pod), czyli palce stoją w miejscu, gdy pięta się unosi
 * (nogi dostają nowe kąty z IK; szerokość kostki: dzKostki). Klatki z `kontakt: false` (kostka już ułożona ręcznie) są bez zmian. */
function przelicz(w) { if (w.kontakt === false) return w; w.pxR = w.A[0]; w.dyR = w.A[1] - yP(w.pod); w.pxL = w.AL[0]; w.dyL = w.AL[1] - yP(w.podL); return w; }
function kor(p) {
  if (p.pxR === undefined) return p; const c = Math.cos(ROT * Math.PI / 180);
  const hip = biodroZKostki([p.pxR, yP(p.pod) + p.dyR], -90 - p.al + p.k, p.k); const Ar = [p.pxR + przesuniecieKostki(p.pod) * c, yP(p.pod) + p.dyR];
  const { t, k } = katyNogi(hip, Ar);
  return { ...p, A: Ar, k, al: -90 + k - t, AL: [p.pxL + przesuniecieKostki(p.podL) * c, yP(p.podL) + p.dyL], zR: p.zbR + dzKostki(p.pod), zL: p.zbL + dzKostki(p.podL) };
}
const PODEXT = -48; /* podbicie pięty przy wyproście na palcach, rwania (stopień) */
const PODEXT_ZARZUT = -40; /* zarzuty: mniejsze podbicie, bo przesunięcie kostki (palce stoją, R6) nie może pochylić nogi tak, by biodro prostowało się > 10° po zgięciu łokci (reguła rece_proste_do_wyprostu); pomiar 04.11.2026: -40…-44 daje 24/24, -36 i mniej pada */
const BAR0 = 22.5;
/** Biegun łokcia w ciągu (KO-182, 03.12.2026, „1B”; karta olympic.legsFirst: „ręce zostają proste”): ręka z zasięgiem 63,2 cm ma ok. 18° zgięcia, więc biegun wyznacza, w którą
 *  stronę „wygina się” łokieć. Dawny [0; −1; 0,25] leżał prawie wzdłuż ramienia i przyśrodkowo od skośnej linii bark–dłoń (rwanie: dłonie 40 cm od osi) → łokieć wygięty do środka,
 *  przedramię ku tyłowi ramienia (kontrola anatomii: 16–19° w złą stronę w 11 ćwiczeniach). Biegun w tył i na zewnątrz — łokcie skierowane na boki, jak przy prostych rękach w nachwycie. */
const POLE_CIAG = [-0.3, -1, 1];
const SHRUG_STANIE = { al: 3, k: 12, x: 13 }; const SHRUG_UGIECIE = { al: 8, k: 26, x: 12 }; const SHRUG_Y = [78, 73];
const SHRUG = 5; /* uniesienie barków (cm) w wzruszeniu: w granicach kontraktu (−3…+6) */ /* środek sztangi na podłodze (promień talerza) */

/**
 * Zarzut / rwanie / ciąg / wzruszenie. o: { cw, start: 'podloga' | 'zawis' | 'bloki', koniec: 'rack' | 'nad' | 'wyprost' | 'wzrus', glebokosc: 'power' | 'pelny' | 'split', z (chwyt) , blad }.
 * Ciąg: pierwszy ciąg (sztanga przy kolanach) → drugi ciąg (wyprost na palcach, ramiona proste) → [przechwyt pod sztangą].
 */
function ciag(o) {
  const z = o.z ?? 25; const sn = o.chwyt === 'szeroki'; const xb = 22; const zz = sn ? 40 : z;
  const bar = (y, x = xb) => [x, y]; const W = [];
  const PE = sn ? PODEXT : PODEXT_ZARZUT;
  const ext = (extra = {}) => wp({ k: 8, al: 8, pod: PE, A: stopa(PE, o.extDy ?? 0.1, 1), bar: bar((sn ? 96 : 91) - 2.1, 18.5), z: zz, ...extra }); /* wspięcie: palce na podłodze (recenzja p4a i r2: lewitacja; poprawka 3: 0,4 cm zamiast 2,5) */
  /* R1 W2: pierwszy ciąg — barki nad albo tuż przed gryfem (karta rwania: „barki nad sztangą”), stały kąt pleców (start ≈ 51°, przy kolanach ≈ 45°), gryf przy nogach (≈ 1,5 cm od kolana); pozycje dobrane skanem (kostka → biodro → pochylenie z zasięgu ramienia) */
  const kolana = wp({ al: 13, k: 51, bar: bar(52, 18.3), z: zz });
  if (o.koniec === 'wzrus') { /* wzruszenie (źródła: tułów zasadniczo pionowy, ruch w kolanach, gryf bardzo wysoko na udach): stanie → krótkie ugięcie kolan → wyprost → barki w górę */
    W.push(wp({ al: SHRUG_STANIE.al, k: SHRUG_STANIE.k, bar: bar(SHRUG_Y[0] + (sn ? 4 : 0), SHRUG_STANIE.x), z: zz }));
    W.push(wp({ al: SHRUG_UGIECIE.al, k: SHRUG_UGIECIE.k, bar: bar(SHRUG_Y[1] + (sn ? 4 : 0), SHRUG_UGIECIE.x), z: zz }));
  } else {
  if (o.start === 'podloga') W.push(wp({ al: 22, k: 100, bar: bar(BAR0, 14), z: zz }));
  if (o.start === 'podloga') W.push(wp({ al: 10, k: 64, bar: bar(36, 16), z: zz })); /* kolana cofają się z drogi gryfu (gryf mija kolano o ≥ 7,6 cm = promień kolana + gryfu) */
  if (o.start === 'podloga') W.push(kolana);
  W.push(wp({ al: 5, k: 28, bar: bar(o.start === 'podloga' ? 68 : 62, 7), z: zz })); /* sztanga na wysokości uda; w zawisie punkt wyjścia (tuż nad kolanem) */
  if (o.start === 'zawis') W.unshift(wp({ al: 4, k: 16, bar: bar(sn ? 76 : 72, 12), z: zz })); /* zawis: stanie ze sztangą na udach */
  if (o.start === 'bloki') W.unshift(kolana); /* bloki: sztanga na wysokości kolan */
  }
  const e = ext(); W.push(e);
  if (o.koniec === 'wyprost' || o.koniec === 'wzrus') { /* ciąg i wzruszenie kończą się pełnym wyprostem na palcach i uniesionymi barkami przy prostych rękach (sztanga ok. 5 cm wyżej, bez zginania łokci) */
    W.push(ext({ pitch: e.pitch, shrug: SHRUG, A: stopa(PE, 0.1, 1), bar: bar((sn ? 96 : 91) - 2.1, 18.5) })); /* wzruszenie na końcu: palce na podłodze (≤ 1 cm) */
    for (const w of W) w.shrug = w.shrug ?? 0; /* pole uniesienieBarkow w każdej klatce (brak pola = wartość z najbliższej klatki, nie zero) */
  }
  const iE = W.indexOf(e);
  for (const [i, w] of W.entries()) if (i < iE && w.ra.pole[1] === -1) w.ra.pole = POLE_CIAG; /* KO-182: ciąg (ręce proste) — łokieć w tył i na zewnątrz; klatka wyprostu bez zmian (obrót pod sztangę) */
  /* RH1c (06.12.2026): klatki PO wyproście (wzruszenie barków w ciągu i wzruszeniu) mają biegun łokcia klatki wyprostu — zmiana bieguna między wyprostem a wzruszeniem
   * (f1d5d97f) dokładała drogę łokcia w ostatnim odcinku, przesuwała klatkę wyprostu wcześniej (u 0,83 / 0,73) i uniesienie barków zaczynało się przed u = 0,9 (test olympic poprawka 2). */
  return W;
}

/** Przechwyt na barkach (zarzut): sztanga w układzie tułowia tuż przy barkach, łokcie do przodu; głębokość: power (ćwierć przysiadu), pelny (głęboki), split (wykrok). */
/* R1 W1: gryf na przodzie barków (karta: „przyjmij ją na przód barków”): ok. 4,5 cm nad stawem barkowym i 10,4 cm przed osią tułowia = powierzchnia klatki (promień kapsuły tułowia 9,5 + promień gryfu 1,6), czyli bez odstępu od ciała; wcześniej 15,4 cm nad barkiem = przy ustach */
const RACK_REL = [7.6, 10.3];
/* Łokieć w rigu leży na okręgu wokół osi bark–chwyt (dla ręki 31 + 33 cm i chwytu 17,5 cm od barku ok. 30 cm od tej osi): pole w bok = łokieć na wysokości barku (reguła odbior_na_barkach: ≤ 15 cm pod barkiem), poza głową; w widoku z boku łokieć nakłada się na bark. */
const RACK_POLE = [0.75, -0.3, -0.2]; /* zarzut: łokcie wysoko i w przód (poprawka 3, decyzja koordynatora 04.11.2026 pkt 2) */
const RACK_POLE_PODRZUT = [0.45, -0.35, 0.8]; /* podrzut: łokcie niżej i bardziej na boki niż w zarzucie (pkt 3) */
const SPLIT = (A0 = 30, k = 85, al = 25) => { const hip = biodroZKostki([A0, 7], -90 - al + k, k); return { A: [A0, 7], al, k, AL: [hip[0] - 28, yP(-60) + 0.5], podL: -62 }; };
function lapRack(gl, o = {}) {
  const d = { power: { al: 22, k: 78, pitch: 16, A: [0, 7] }, pelny: { al: 34, k: 125, pitch: 20, A: [0, 7] }, split: { ...SPLIT(), pitch: 10 } }[gl];
  return wp({ ...d, w: 0, rel: RACK_REL, bar: [26, 120], z: 31.5, pole: RACK_POLE, zs: 16, ...o });
}
/** Ręce w pionie nad głową (decyzja koordynatora 04.11.2026 pkt 4, wyjątek OVERHEAD_SHOULDER_EXCEPTION): wektor chwytu w układzie tułowia [w górę, do przodu] o tej samej długości, ale obrócony tak, by ramię było ~2° przed pionem
 * świata (tułów pochylony o pitch°, więc chwyt leży za linią tułowia). */
const NAD_PRZED_PIONEM = 2;
const nadGlowa = (pitch, rel, przed = NAD_PRZED_PIONEM) => { const n = Math.hypot(rel[0], rel[1]); const a = (pitch - przed) * Math.PI / 180; return [n * Math.cos(a), -n * Math.sin(a)]; };
/** Przechwyt nad głową (rwanie, podrzut): ręce proste nad głową tuż przed linią tułowia (łokcie ≤ 20°, bark < 170°). */
function lapNad(gl, z, o = {}) {
  const d = { power: { al: 22, k: 78, pitch: 22, A: [0, 7] }, pelny: { al: 38, k: 130, pitch: 24, A: [0, 7] }, split: { ...SPLIT(), pitch: 4 } }[gl];
  const wide = z > 30; return wp({ ...d, w: 0, rel: nadGlowa(d.pitch, wide ? [59.2, 6.5] : [62.9, 7], gl === 'split' || (gl === 'power' && wide) ? 3 : NAD_PRZED_PIONEM), bar: [0, 150], z, pole: [0, -1, 0.3], zs: gl === 'pelny' ? 22 : 16, ...o });
}
/** Wejście pod sztangę (zarzut), recenzja p4a: po wyproście kolana od razu się uginają (stopy krótko odrywają się i lądują szerzej), a sztanga tylko dojeżdża do barków — nie wznosi się w staniu na palcach. */
function podSztanga(W, kon, rel1 = [12, 17]) { /* kon = przechwyt; rel1 = chwyt w pierwszym kroku wejścia pod sztangę */
  W.push(wp({ al: 14, k: 26, pod: -22, A: stopa(-22, 0.8, 1), w: 0.9, bar: [14, 102], rel: rel1, pitch: 4, z: 24, pole: [0.2, -0.9, 0.3], zs: 17 }));
  W.push(wp({ al: 22, k: 44, pod: 0, A: [0, 7], w: 0.95, bar: [11.6, 108], rel: [11, 12.2], pitch: 3, z: 25, pole: [0.7, -0.3, 0.9], zs: kon.zbR })); /* R6: rozstaw stóp po lądowaniu = rozstaw w przyjęciu (stopy stoją, nie suną się na boki) */
  W.push(kon);
}
/** Wejście pod sztangę (rwanie), recenzja p4a: ręce szeroko, łokcie na boki, ciało schodzi pod sztangę, która dojeżdża nad głowę dopiero w przyjęciu. */
function podSztangeNad(W, kon, z) {
  W.push(wp({ al: 14, k: 26, pod: -22, A: stopa(-22, 0.8, 1), w: 0.9, bar: [15, 106], rel: [20, 22], pitch: 4, z, pole: [0.2, -0.3, 1], zs: 17 }));
  W.push(wp({ al: 22, k: 44, pod: 0, A: [0, 7], w: 0.5, bar: [14, 130], rel: [36, 16], pitch: 4, z, pole: [0, -0.3, 1], zs: kon.zbR }));
  W.push(kon);
}
/** Wejście pod sztangę w „muscle snatch” (bez ponownego ugięcia nóg; bez zmian od 1.1). */
function podSztangeNadMuscle(W, kon, z) {
  W.push(wp({ al: 4, k: 14, pod: -30, A: stopa(-30, 0.1, 0.5), w: 0.5, bar: [15, 125], rel: [26, 22], pitch: 4, z, pole: [0.2, -0.3, 1], zs: 16 }));
  W.push(wp({ al: 13, k: 42, pod: 0, A: [0, 7], w: 0.15, bar: [14, 150], rel: [48, 16], pitch: 4, z, pole: [0, -0.3, 1], zs: kon.zbR }));
  W.push(kon);
}
const gotowe = (cw, sprz, W, n = 12) => {
  const tk = wczytajTeksty(); for (const c of bledyCwiczenia(cw)) POMINIETE_BLEDY[cw] = (POMINIETE_BLEDY[cw] ? POMINIETE_BLEDY[cw] + '; ' : '') + (tk[c] ? `błąd „${c}” (rząd błędu do wygenerowania — grupa błędu nieokreślona w danych sensu dla tego ćwiczenia)` : `błąd „${c}” bez opisu w lib/cues/text/pl.json — nie rysowany (reguła jakości etykieta_bledu); generator narysuje go po wdrożeniu tekstu`);
  const wagi = W.slice(1).map((w, i) => (W[i].ra.w === 1 && w.ra.w === 1 ? 2 : 1)); /* odcinki z prostymi rękami (sztanga w świecie): więcej klatek, bo kąt łokcia nieliniowo zależy od interpolacji */
  /* uniesienie barków (poza@2): barki jadą w górę, więc chwyt zakotwiczony w świecie unosi się o tyle samo (ręce zostają proste, sztanga wisi na rękach) */
  const buduj = (p0) => { const p = kor(p0); if (p.shrug === undefined) return P(p); if (!p.shrug) { const k0 = P(p); for (const s of ['R', 'L']) k0.rece[s].uniesienieBarkow = 0; return k0; } const ra = { ...p.ra, g: [p.ra.g[0], p.ra.g[1] + p.shrug], w: Math.min(p.ra.w, 0.998) }; /* w < 0,999: pochylenie tułowia z parametru, nie z zasięgu (P) */ const k = P({ ...p, ra, rl: ra }); for (const s of ['R', 'L']) k.rece[s].uniesienieBarkow = r1(p.shrug); return k; };
  const r = ruch(W, buduj, { rodzina: RODZINA, cw, sprzet: sprz, wagiOdcinkow: wagi, n });
  if (process.env.DBG_OLY) console.error(cw, 'szczyt', r.szczyt.toFixed(1), 'droga', r.suma.toFixed(0), 'klatek', r.klatki.length);
  return zbuduj({ rodzina: RODZINA, cwiczenie: cw, sprzet: sprz, klatki: r.klatki, bledy: [] });
};
/** Bloki: dwie skrzynie pod talerzami (z = ±68, środek talerzy), blat = dół talerza sztangi startującej na kolanach (środek 52 cm, promień talerza 22,5 cm). */
const BLOKI = () => ({ rodzaj: 'skrzynia', x0: -4, x1: 42, top: 29.5, z: 68, dwa: true });
const sprzetDla = (start) => SPRZ(...(start === 'bloki' ? [BLOKI()] : []));
/** Wykrok w zarzucie i rwaniu (recenzja p4a): krótki lot (przednia stopa do przodu, tylna do tyłu, nisko nad podłogą), lądowanie w nożycach i dopiero potem przyjęcie sztangi. */
const wLocieZ = (W, gl, nad) => {
  if (gl !== 'split') return;
  const P2 = nad ? { ax: 4, ay: 10, bx: 29, lx: 34, ly: 122, lk: 62 } : { ax: 10, ay: 12, bx: 23, lx: 38, ly: 114, lk: 68 }; /* parametry dobrane przeszukaniem siatki pod walidator (geometria, zakres łokcia) */
  const w = W[W.length - 2]; w.A = [P2.ax, yP(-10) + LOT_PRZOD]; w.pod = -10; w.AL = [-9, yP(-45) + 3]; w.podL = -45; przelicz(w); if (w.ra.w > 0.5) { w.ra.g = [P2.bx, w.ra.g[1]]; w.ra.pole = [0.7, -0.3, 1.1]; }
  const kon = W[W.length - 1]; const l = wp({ ...SPLIT(30, P2.lk, 22), pitch: 4, w: 0.7, bar: [P2.lx, P2.ly], rel: nad ? [36, 20] : [14.5, 12.5], z: kon.ra.z, pole: nad ? kon.ra.pole : [0.7, -0.3, 0.9], zs: 16 }); /* lądowanie: stopy na podłodze, sztanga dojeżdża */
  /* R6: przednia stopa leci nad podłogą (palce ≥ LOT_PRZOD cm) i dopiero na końcu dotyka podłogi: klatka pośrednia w połowie drogi, by ostatni odcinek ślizgu (y ≤ 0,3 cm) był krótki */
  const m = mix(w, l, 0.5); m.A = [m.A[0], yP(m.pod) + LOT_PRZOD * 0.8]; przelicz(m);
  W.splice(W.length - 1, 0, m, l);
};
const LOT_PRZOD = 3; /* wysokość palców przedniej stopy w locie nad podłogą (cm) */
function zarzut(cw, o) { const W = ciag({ ...o, koniec: 'rack' }); podSztanga(W, lapRack(o.glebokosc, o.lap)); wLocieZ(W, o.glebokosc, false); return gotowe(cw, sprzetDla(o.start), W); }
function rwanie(cw, o) { const W = ciag({ ...o, chwyt: 'szeroki', koniec: 'rack' }); podSztangeNad(W, lapNad(o.glebokosc, 40), 40); wLocieZ(W, o.glebokosc, true); return gotowe(cw, sprzetDla(o.start), W); }
function ciagi(cw, o) { return gotowe(cw, SPRZ(), ciag({ ...o, start: 'podloga', koniec: 'wyprost' })); }
function wzruszenie(cw, o) { const W = ciag({ ...o, start: 'zawis', koniec: 'wzrus' }); return gotowe(cw, SPRZ(), W); }

/** Podrzut / dip: ze stojaka (sztanga na barkach), krótkie ugięcie nóg, wyprost na palcach i przechwyt nad głową (power: ćwierć przysiadu, split: wykrok, squat: głęboki przysiad). */
const RACK_STOJ = (o = {}) => wp({ al: 3, k: 12, pitch: 2, w: 0, rel: RACK_REL, bar: [0, 0], z: 31.5, pole: RACK_POLE_PODRZUT, zs: 14, ...o });
/** R1 W3: kąt goleni al, przy którym biodro stoi w x0 (kostka A, zgięcie kolana k) — ugięcie i wybicie pionowo w dół i w górę (kolana jadą w przód, miednica i gryf nie cofają się); x biodra rośnie z al, bisekcja. */
function alPion(k, A, x0) { let lo = -10, hi = 50; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (biodroZKostki(A, -90 - m + k, k)[0] < x0) lo = m; else hi = m; } return (lo + hi) / 2; }
const X0 = biodroZKostki([0, 7], -90 - 3 + 12, 12)[0]; /* biodro w staniu ze sztangą na barkach: pion odniesienia ugięcia i wybicia */
const DIP = (k = 40) => RACK_STOJ({ al: alPion(k, [0, 7], X0), k, pitch: 2 });
/** Koniec wybicia: wyprost na palcach w styku z podłogą (≤ 1 cm; R1 Ś2), biodro w pionie nad miejscem startu (alPion), sztanga ok. 30 cm nad barkami nad klatką (gryf nie jedzie w przód). */
const WYBICIE = (o = {}) => { const A = o.A ?? stopa(-30, 0.6, 1); return RACK_STOJ({ k: 8, al: alPion(8, A, X0), pod: -30, A, pitch: 2, rel: [28, RACK_REL[1] + 2], ...o }); };
/** Lot po wybiciu jako OSOBNA klatka (R1 Ś2): stopy kilka cm nad podłogą między wyprostem na palcach a lądowaniem; reszta parametrów w połowie drogi wyprost → przechwyt. */
function lotPodrzutu(W, gl) {
  const l = mix(W[W.length - 2], W[W.length - 1], 0.5); const h = yP(-8) + LOT_CM; l.A = [l.A[0], h]; l.pod = -8; l.AL = [l.AL[0], gl === 'split' ? yP(-45) + LOT_CM : h]; l.podL = gl === 'split' ? -45 : -8; przelicz(l);
  W.splice(W.length - 1, 0, l);
}
const LOT_CM = 3; /* wysokość stóp w locie nad podłogą: „krótko, nisko, kilka cm” */
function podrzut(cw, gl) {
  const W = [RACK_STOJ(), DIP(40), WYBICIE(gl === 'pelny' ? { rel: [25.5, RACK_REL[1] + 2] } : {}), lapNad(gl, 25)]; /* przysiad: sztanga po wybiciu tylko dojeżdża do wysokości przyjęcia (recenzja p4a) */
  lotPodrzutu(W, gl); return gotowe(cw, SPRZ(RACK()), W);
}
/** Jerk Balance (karta własna z fali W1, 03.11.2026): start ze sztangą na barkach w skróconym wykroku (krótszym niż przy odbiorze), proste ugięcie i wyprost, wyrzut sztangi nad głowę,
 *  przednia stopa wsuwa się do przodu w pełny wykrok i sztanga zostaje przyjęta nad głową (u = 1 = przechwyt jak w Split Jerk). Stopy: prawa przód (A), lewa tył (AL). */
function jerkBalance(cw) {
  const h0 = biodroZKostki([22, 7], -90 - 4 + 14, 14); const xr = h0[0] - 16; const AL = [xr, yP(-62) + 0.5]; /* R1 W4: tylna stopa stoi w miejscu na palcach przez cały ruch, rusza się tylko przednia */
  const kr = (A0, k, al, o = {}) => wp({ A: [A0, 7], al, k, AL, podL: -62, pitch: 2, w: 0, rel: RACK_REL, bar: [0, 0], z: 31.5, pole: RACK_POLE, zs: 16, kontakt: false, ...o });
  const x0 = biodroZKostki([22, 7], -90 - 3 + 12, 12)[0];
  const pion = (k, A) => alPion(k, A, x0);
  const A1 = [26.5, yP(-30) + 0.9]; /* kostka +4,5 cm: przy wspięciu palce zostają w miejscu (pięta unosi się, kostka jedzie w przód), więc przednia stopa nie cofa się */
  const W = [kr(22, 14, 4), kr(22, 38, pion(38, [22, 7])), kr(22, 8, pion(8, A1), { A: A1, pod: -30, rel: [30, RACK_REL[1] + 4] })];
  W.push(lapNad('split', 25, { AL, podL: -62, A: [32.5, 7], kontakt: false })); /* pełne nożyce: przednia stopa ≥ 10 cm dalej niż na starcie */
  const l = mix(W[W.length - 2], W[W.length - 1], 0.5); l.A = [l.A[0], yP(-8) + 1.5]; l.pod = -8; l.AL = AL; l.podL = -62; przelicz(l); W.splice(W.length - 1, 0, l); /* przednia stopa tylko się wsuwa w przód (ślizg nisko nad podłogą) */
  return gotowe(cw, SPRZ(RACK()), W);
}
function dipSquat(cw) { return gotowe(cw, SPRZ(RACK()), [RACK_STOJ(), DIP(32), DIP(52)]); }
function snatchBalance(cw) {
  /* R1 Ś3: start z gryfem na górze pleców w styku (kapsuła tułowia 9,5 + gryf 1,6 → 11,1 cm za osią; wcześniej 14 cm i 2,9 cm szpary), ciało stoi prosto nad stopami; gryf jedzie prawie pionowo nad środek stopy (rozrzut poziomy ≤ 10 cm) */
  const sprz = SPRZ(RACK()); const z = 40; const kz = 0.9;
  const x0 = biodroZKostki([0, 7], -90 - 8 + 8, 8)[0];
  const tyl = (o = {}) => wp({ al: 8, k: 8, pitch: 2, w: 0, rel: [2, -11.5], bar: [0, 0], z, plecy: true, zs: 18, kz, ...o }); /* KO-182: biegun łokcia sztangi na plecach z rigu przysiadu */ /* R6: rozstaw stóp stały (18 cm) przez cały ruch */
  /* RK (KO-196, 06.12.2026, Ś1 RD2 podniesione do WYSOKIEGO): karta olympic.sbMove — krótkie ugięcie, wybicie nóg (gryf zeskakuje z pleców kilka cm w górę), szybkie wejście pod gryf
   * do przysiadu: ciało schodzi pod sztangę, a ręce prostują się w tej samej fazie, w której schodzi miednica (gryf prawie w miejscu). Wcześniej gryf szedł 37 cm w górę przy stałym kolanie
   * 142° i łokciu 104° (u 0,40–0,65), a dopiero potem przysiad — rysunek wyciskania zza karku i przysiadu nad głową (błąd karty olympic.mis.slowDrop). */
  const A1 = stopa(SB_POD, -0.1, 1); /* palce przy podłodze (najniższy punkt stopy 0…0,22 cm, próg R6b 0,3 cm): Snatch Balance bez lotu */
  const W = [tyl({ al: alPion(SB_KW, [0, 7], x0), k: SB_KW }), tyl({ al: alPion(40, [0, 7], x0), k: 40, pitch: 3 }),
    tyl({ al: alPion(SB_KW, A1, x0), k: SB_KW, pod: SB_POD, A: A1, pitch: 3, rel: SB_WYBICIE, bar: SB_BAR[0], plecy: false, pole: SB_POLE_PLECY }), /* wybicie: nogi proste na palcach, gryf zeskakuje z pleców */
    wp({ al: alPion(SB_ZEJSCIE[0].k, [0, 7], SB_ZEJSCIE[0].mx), k: SB_ZEJSCIE[0].k, pitch: SB_ZEJSCIE[0].pitch, w: 0.99, bar: SB_BAR[1], rel: SB_ZEJSCIE[0].rel, z, pole: SB_ZEJSCIE[0].pole, zs: 18, kz }), /* zejście pod gryf: miednica w dół, łokcie się prostują */
    wp({ al: alPion(SB_ZEJSCIE[1].k, [0, 7], SB_ZEJSCIE[1].mx), k: SB_ZEJSCIE[1].k, pitch: SB_ZEJSCIE[1].pitch, w: 0.99, bar: SB_BAR[2], rel: SB_ZEJSCIE[1].rel, z, pole: SB_ZEJSCIE[1].pole, zs: 18, kz }),
    lapNad('pelny', z, { zs: 18, kz })];
  return gotowe(cw, sprz, W);
}
const SB_POLE_PLECY = [-0.65, -0.97, 0.6]; /* biegun łokcia, jaki rig daje sztandze na plecach (klatki startu): wybicie zaczyna od niego liczbowo, bez przeskoku przy zmianie trybu */
const SB_POD = -15; const SB_KW = 14; /* kolano po wybiciu (°): noga prawie prosta, ale nie w granicy IK — przy 8° kolano „przeskakuje” na starcie zejścia */ const SB_WYBICIE = [2.5, -11]; /* gryf w układzie tułowia po wybiciu [w górę, do przodu] (cm) */
const SB_ZEJSCIE = [{ mx: -3, k: 70, pitch: 16, rel: [24, -8], pole: [-0.45, -1, 0.7] }, { mx: -8, k: 100, pitch: 16, rel: [39, -4], pole: [-0.15, -1, 0.5] }]; /* mx: x miednicy (zejście prawie pionowo, kolana w przód) */
const SB_BAR = [[-2.5, 148], [-1, 147], [2.5, 145.5]]; /* gryf w świecie: po wybiciu i w punktach zejścia (cm); przechwyt 143 cm */ /* punkty zejścia: gryf w świecie ok. 150 → 147 → 143 cm */
function muscleSnatch(cw) {
  const W = ciag({ start: 'zawis', chwyt: 'szeroki', koniec: 'rack', stopyWisza: true }); const kon = wp({ al: 3, k: 12, pitch: 3, w: 0, rel: nadGlowa(3, [59.2, 6.5]), bar: [0, 150], z: 40, pole: [0, -1, 0.3], zs: 14 });
  podSztangeNadMuscle(W, kon, 40); W[W.length - 2].k = 12; W[W.length - 2].al = 3; W[W.length - 3].k = 10;
  return gotowe(cw, SPRZ(), W);
}
function cleanJerk(cw) {
  /* KO-182 (03.12.2026, „1B”): zarzut jak Power Clean, z pełnym wejściem pod sztangę — podciągnięcie „łokcie wysoko i na boki” (biegun [0,2; −0,9; 0,3] → [0,7; −0,3; 0,9]), potem
   * łokcie obracają się do przodu pod gryf. Wcześniej (limit 12 klatek) krok podciągnięcia był usunięty i biegun łokcia przechodził wprost z „w dół” do „przód i do środka”
   * przez prawie prostą rękę → łokieć do 105° w złą stronę (RW2) i ramię przez gryf. Ruch z deklaracją „dynamiczne” ma limit klatek CONTRACT.frames.maxDynamic (20). */
  const W = ciag({ start: 'podloga', koniec: 'rack', extDy: 0.9 }); /* poprawka 3: wspięcie 0,9 cm nad stykiem (interpolacja pięty przy 0,4 cm podcinała palce pod podłogę) */ podSztanga(W, lapRack('power'));
  const zs16 = (w) => { w.zbR = 16; w.zbL = 16; return w; }; /* R6: rozstaw stóp jak w przyjęciu zarzutu (16 cm) — stopy stoją, nie suną się na boki */
  /* po zarzucie: wstanie ze sztangą na barkach (recenzja p4a: podrzut nie rusza wprost z przysiadu); łokcie schodzą do ustawienia podrzutu już przy wstawaniu (jak w Power Jerk:
   * RACK_POLE_PODRZUT) — razem z ruchem miednicy, nie osobno w ugięciu, żeby droga najszybszego punktu zmieściła się w limicie ciągłości (16 cm na 1/48 ruchu) */
  W.push(zs16(RACK_STOJ({ al: 4, k: 12, pitch: 2 })));
  W.push(zs16(DIP(38)), zs16(WYBICIE()), lapNad('split', 25)); lotPodrzutu(W, 'split');
  return gotowe(cw, SPRZ(), W, CJ_KLATKI);
}
const CJ_KLATKI = 20; /* = CONTRACT.frames.maxDynamic; przy 16–18 klatkach skok 18–19 cm na 1/48 ruchu (pomiar 03.12.2026) */

export function generuj() {
  const G = {};
  G['Power Clean'] = () => zarzut('Power Clean', { start: 'podloga', glebokosc: 'power' });
  G['Clean'] = () => zarzut('Clean', { start: 'podloga', glebokosc: 'pelny' });
  G['Split Clean'] = () => zarzut('Split Clean', { start: 'podloga', glebokosc: 'split' });
  G['Hang Clean'] = () => zarzut('Hang Clean', { start: 'zawis', glebokosc: 'pelny' });
  G['Block Clean'] = () => zarzut('Block Clean', { start: 'bloki', glebokosc: 'pelny' });
  /* RH1c (06.12.2026): przyjęcie w płytkim przysiadzie (karta olympic.powerMove: nie niżej niż do równoległego ud) z kolanem 74° zamiast 78°. Przy 78° zakres kolana (75,0°)
   * wyprzedzał zakres biodra (74,2°) o 0,8° i rysunek mierzył kolano zamiast biodra (test figures-v2-olympic-petla). Uwaga dla RD: na górze ciągu biodro zostaje zgięte ok. 8°
   * (kolano ok. 2°), a karta olympic.triple mówi „pełny wyprost” — zmiana wspólnej klatki wyprostu łamie regułę rece_proste_do_wyprostu w kilku ćwiczeniach rodziny (próba RH1c: al 5 i 3 — 8 i 17 z 24 pozy nieważne). */
  G['Block Power Clean'] = () => zarzut('Block Power Clean', { start: 'bloki', glebokosc: 'power', lap: { k: 74 } });
  G['Barbell Snatch'] = () => rwanie('Barbell Snatch', { start: 'podloga', glebokosc: 'pelny' });
  G['Power Snatch'] = () => rwanie('Power Snatch', { start: 'podloga', glebokosc: 'power' });
  G['Split Snatch'] = () => rwanie('Split Snatch', { start: 'podloga', glebokosc: 'split' });
  G['Hang Snatch'] = () => rwanie('Hang Snatch', { start: 'zawis', glebokosc: 'pelny' });
  G['Block Snatch'] = () => rwanie('Block Snatch', { start: 'bloki', glebokosc: 'pelny' });
  G['Block Power Snatch'] = () => rwanie('Block Power Snatch', { start: 'bloki', glebokosc: 'power' });
  G['Clean Pull'] = () => ciagi('Clean Pull', {});
  G['Snatch Pull'] = () => ciagi('Snatch Pull', { chwyt: 'szeroki' });
  G['Clean Shrug'] = () => wzruszenie('Clean Shrug', {});
  G['Snatch Shrug'] = () => wzruszenie('Snatch Shrug', { chwyt: 'szeroki' });
  G['Power Jerk'] = () => podrzut('Power Jerk', 'power');
  G['Split Jerk'] = () => podrzut('Split Jerk', 'split');
  G['Squat Jerk'] = () => podrzut('Squat Jerk', 'pelny');
  G['Jerk Dip Squat'] = () => dipSquat('Jerk Dip Squat');
  G['Jerk Balance'] = () => jerkBalance('Jerk Balance');
  G['Snatch Balance'] = () => snatchBalance('Snatch Balance');
  G['Muscle Snatch'] = () => muscleSnatch('Muscle Snatch');
  G['Clean and Jerk'] = () => cleanJerk('Clean and Jerk');
  /* 05.11.2026 (olympic r6/r7, decyzja właściciela „naprawić teraz”): ruchy z lotem i wyrzutem w jednej pętli 0 → 1, bez powrotu (wzór plyo, sled_throw); wahadła zostają: ciągi, wzruszenia, Jerk Dip Squat */
  const WAHADLA = ['Clean Pull', 'Snatch Pull', 'Clean Shrug', 'Snatch Shrug', 'Jerk Dip Squat'];
  for (const k of Object.keys(G)) if (!WAHADLA.includes(k)) { const f = G[k]; G[k] = () => jednokierunkowa(f()); }
  return G;
}
