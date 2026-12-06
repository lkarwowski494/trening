// Generator póz rodziny thruster po stronie agenta (wersja 1.1, 26.10.2026): przysiad z wyciskaniem nad głowę (thruster hantle i kettlebell) oraz rwanie do rack i wyciskanie (clean and press).
// Pozy WYLICZONE z modelu: przysiad z FK (goleń pochylona do przodu o alfa, udo z kąta tau = zgięcie kolana − alfa), pięty na podłodze, tułów pochylony proporcjonalnie do głębokości; ciężar z rack nad głowę w drugiej połowie ruchu.
// Błąd katalogu sq.mis.heels (pięty odrywają się na dole) łamie tylko regułę „piety” (grupa piety); oly.mis (zaokrąglenie pleców przy rwaniu) — grupa plecy_tor.
import { jednokierunkowa } from './dyn.mjs';
import { v2, BODY, R, r1, lerp, ease, HIP, K, poza, PODLOGA, S, klatkaPiersiowa, bladZTrajektorii, bledyZOpisem, kostkaStopyY, kluczeRownoDroznie } from './dol.mjs';

export const RODZINA = 'thruster';
const US = Array.from({ length: 12 }, (_, k) => Math.round(k / 11 * 1000) / 1000); /* 12 klatek (maks. kontraktu) co 1/11: dół przysiadu w klatce 4, blokada nad głową w klatce 8 */
const US_BLAD = [0, 2, 3, 4, 5, 7, 9, 11].map((k) => US[k]); /* kontrakt: błąd ma najwyżej 8 klatek */
export const WYJATKI = {};
export const PRZYBLIZENIA = {
  'Clean and Press': 'przybliżenie domykające pętlę: po wyciśnięciu animacja wraca do startu na podłodze bez rysowania odłożenia sztangi (sposób powrotu między powtórzeniami — otwarte w źródłach; RH1d 06.12.2026)',
  'Thruster (hantle)': 'uproszczenie: chwyt neutralny (dłonie do siebie) przez cały ruch, także nad głową — przy barkach ustalone źródłami, stała orientacja nad głową bez źródła o obrocie (RH1d 06.12.2026, potwierdza RD)',
};
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ZS = 12;

/** Profil przysiadu s(u) i wyciskania g(u) w jednostkach klatki kluczowej (kf = 11·u): zejście 0 → 4 (dół przysiadu, u = 4/11), wstawanie 4 → 7, wyciskanie 4 → 8 (blokada nad głową, u = 8/11), potem 8 → 11 ciężar wraca na barki (rack) i pętla zamyka się w pozie startowej. */
const e2 = (x) => 0.7 * clamp01(x) + 0.3 * ease(x); /* łagodniejsze wygładzenie: szczytowa prędkość ≈ 1,15 średniej (limit prędkości punktu w kontrakcie) */
const sProf = (u) => { const kf = u * 11; return kf <= 4 ? e2(kf / 4) : kf < 7 ? 1 - e2((kf - 4) / 3) : 0; };
const gProf = (u) => { const kf = u * 11; return kf <= 4 ? 0 : kf <= 8 ? e2((kf - 4) / 4) : 1 - e2((kf - 8) / 3); };
const K_DOL = 128, AL_DOL = 30, P_DOL = 24; /* dół: zgięcie kolana 128°, goleń 30°, uda ok. 8° poniżej poziomu (karta: „co najmniej do równoległego ud”) */
const GORA_X = 2; const P_GORA = -6, P_GORA_CP = -4; /* chwyt nad środkiem stopy (x kostki = 0) i tułów lekko odchylony: ramię w zakresie barku (≤ 170°) */
const OMIJ_CP = 3; const OMIJ_TWARZ = 8; /* cm do przodu w środku drogi ciężaru (omija twarz, 0 w racku i na górze) */

/** Przysiad z FK: kostki w (0, ay, ±ZS), s = głębokość 0..1; ay > 7 gdy pięty uniesione (błąd). Zwraca { m, p, ax } . */
function przysiad(s, ay = 7) {
  const b = BODY(); const k = lerp(6, K_DOL, s), al = lerp(3, AL_DOL, s), tau = k - al; const ar = al * R, tr = tau * R;
  const hip = [b.shank * Math.sin(ar) - b.thigh * Math.sin(tr), ay + b.shank * Math.cos(ar) + b.thigh * Math.cos(tr)];
  return { m: hip, p: lerp(2, P_DOL, s), ay };
}

function thrusterRamka(u, { kb, heels = false }) {
  const s = sProf(u), g = gProf(u); const pod = heels ? lerp(0, -20, s) : 0; const ay = heels ? lerp(7, kostkaStopyY(0, -20), s) : 7; const q = przysiad(s, ay);
  const p = q.p + (P_GORA - 2) * g; const c = klatkaPiersiowa(q.m, p); const sR = c.sh(1), sL = c.sh(-1);
  const rack = (sg) => c.pt(0, kb ? 30 : 22, sg * 16); const gora = (sg, sh) => [GORA_X, sh[1] + Math.sqrt(63.7 ** 2 - (GORA_X - sh[0]) ** 2), sg * 19];
  const mix = (sg, sh) => { const a = rack(sg), z = gora(sg, sh); return a.map((x, i) => lerp(x, z[i], g) + (i === 0 ? OMIJ_TWARZ * 4 * g * (1 - g) : 0)); };
  const el = (sg) => ({ pole: [0.5, -0.7, sg * 0.45], ...(kb ? {} : { obrot: 0 }) }); /* RH1d (06.12.2026, KO-190; badacz): hantle — chwyt neutralny (dłonie do siebie) przez cały ruch; obrót do nachwytu nad głową bez źródła usunięty (uproszczenie: stała orientacja) */
  const nog = (sg) => ({ a: [0, ay, sg * ZS], pod, rot: 12, pole: [1, 0.1, sg * 0.25] });
  return K({ u, m: q.m, p, head: p * 0.4, R: nog(1), L: nog(-1), hr: { g: mix(1, sR), ...el(1) }, hl: { g: mix(-1, sL), ...el(-1) } });
}
function thruster(cw, { kb }) {
  const ok = (u) => thrusterRamka(u, { kb }), zle = (u) => thrusterRamka(u, { kb, heels: true });
  const bl = bladZTrajektorii({ cue: 'sq.mis.heels', znacznik: 'heels', us: US_BLAD, ok, zle });
  const sprzet = kb ? [{ rodzaj: 'kettlebell', trzyma: 'R', dzwon: 'tyl' }, { rodzaj: 'kettlebell', trzyma: 'L', dzwon: 'tyl' }] : [{ rodzaj: 'hantel' }];
  return poza(RODZINA, cw, [PODLOGA(-110, 110), ...sprzet], US.map(ok), bledyZOpisem(cw, [bl], PRZYBLIZENIA));
}

/* ---------- clean and press: z podłogi do rack i nad głowę ---------- */
/** Klucze przebiegu (u, zgięcie kolana k, kąt goleni alfa, pochylenie tułowia p): start z podłogi → gryf przy kolanach → wyprost → rack (ćwierć przysiadu) → stoję, wyciskanie.
 *  RH1d (06.12.2026, KO-190 c.d.; badacz: start z podłogi — 3 źródła szczebla 4): pierwsza klatka — talerze na ziemi (gryf 22,5 cm), gryf nad śródstopiem przy goleni, biodra nieco wyżej niż kolana, plecy proste
 *  (kolano 100°, goleń 16°, tułów 51° od pionu: wybór z siatki geometrii, biodra 4 cm nad kolanami, gryf ok. 11 cm przed kostką — nad przednią częścią śródstopia, nie nad środkiem stopy (+6,5): bliżej goleń modelu wchodzi w gryf albo biodra idą wysoko nad kolana; przybliżenie do oceny RD). Dawniej start z zawisu przy kolanach. Test: tests/figury-ko182-rh1d.test.ts. */
const START = [0, 100, 16, 51]; const T0 = 0.15; const OMIJ_KOLANA = 5; /* cm do przodu w środku ciągu z podłogi: gryf mija kolana (3–4 cm: goleń albo udo wchodziły w gryf o 0,4–1,3 cm; 5 cm zalicza, reguła ciezar_blisko na krawędzi — do oceny RD) */ /* odcinek ciągu z podłogi do kolan */
const KLUCZE = [START, ...[[0, 50, 8, 40], [0.2, 14, 3, 12], [0.32, 10, 3, 4], [0.46, 40, 12, 8], [0.62, 8, 2, 2], [1, 8, 2, 2]].map(([u, ...r]) => [Math.round((T0 + (1 - T0) * u) * 1000) / 1000, ...r])];
const uP = (u0) => T0 + (1 - T0) * u0; /* dawne u (start z zawisu) → u po dodaniu ciągu z podłogi */
const klucz = (u) => { for (let i = 1; i < KLUCZE.length; i++) if (u <= KLUCZE[i][0]) { const a = KLUCZE[i - 1], b = KLUCZE[i]; const t = (u - a[0]) / (b[0] - a[0]); return [1, 2, 3].map((j) => lerp(a[j], b[j], e2(t))); } return KLUCZE[KLUCZE.length - 1].slice(1); };
function cleanRamka(u, { bend = 0 }) {
  const b = BODY(); const [k, al, p0] = klucz(u); const w2 = clamp01((u - uP(0.4)) / (1 - uP(0.4))); const p = p0 + (P_GORA_CP - 2) * w2 + bend * 0.25; const tau = k - al; const ar = al * R, tr = tau * R; const hip = [b.shank * Math.sin(ar) - b.thigh * Math.sin(tr), 7 + b.shank * Math.cos(ar) + b.thigh * Math.cos(tr)];
  const c = klatkaPiersiowa(hip, p, { bend }); const sR = c.sh(1), sL = c.sh(-1);
  const w1 = clamp01((u - uP(0.2)) / (uP(0.46) - uP(0.2))); const tP = clamp01(u / T0); const dx = lerp(3, 7, e2(tP)) + OMIJ_KOLANA * Math.sin(Math.PI * tP); /* barki nad gryfem na starcie (dłoń 2 cm przed barkiem), w zawisie 7 cm */
  const reka = (sg, sh) => { const z0 = sg * 22; const dzz = 22 - 19; const vis = [sh[0] + dx, sh[1] - Math.sqrt(60 ** 2 - dx * dx - dzz * dzz), z0]; const rack = c.pt(-4, 18, sg * 16); const gora = [GORA_X, sh[1] + Math.sqrt(62.9 ** 2 - (GORA_X - sh[0]) ** 2), sg * 19];
    const g1 = vis.map((x, i) => lerp(x, rack[i], w1)); return g1.map((x, i) => lerp(x, gora[i], w2) + (i === 0 ? OMIJ_CP * 4 * w2 * (1 - w2) : 0)); };
  const poleL = (sg) => [0, -0.3, sg]; /* łokcie na zewnątrz i lekko w dół w całym ruchu (stały biegun: łokieć nie przeskakuje) */
  const nog = (sg) => ({ a: [0, 7, sg * ZS], pod: 0, rot: 12, pole: [1, 0.1, sg * 0.25] });
  return K({ u, m: hip, p, bend, head: p * 0.4, R: nog(1), L: nog(-1), hr: { g: reka(1, sR), pole: poleL(1) }, hl: { g: reka(-1, sL), pole: poleL(-1) } });
}
function cleanPress(cw) {
  const ok = (u) => cleanRamka(u, {}), zle = (u) => cleanRamka(u, { bend: 30 * Math.sin(Math.PI * clamp01(u / uP(0.55))) });
  const sprzet = [PODLOGA(-110, 110), { rodzaj: 'sztanga', talerze: true, podazaZaChwytem: true, dlugosc: 220 }];
  const us = kluczeRownoDroznie(RODZINA, cw, sprzet, ok, 12); const usBlad = [0, 2, 3, 4, 5, 7, 9, 11].map((k) => us[k]);
  const bl = bladZTrajektorii({ cue: 'oly.mis', znacznik: 'back', us: usBlad, ok, zle });
  return poza(RODZINA, cw, sprzet, us.map(ok), bledyZOpisem(cw, [bl], PRZYBLIZENIA));
}

export function generuj() {
  /* 10.11.2026: całe powtórzenie w jednym przebiegu 0 → 1 (przysiad i wyciskanie, potem ciężar wraca na barki), bez cofania ruchu po tej samej drodze — wahadło opuszczałoby ciężar z góry równolegle z przysiadem */
  return {
    'Thruster (hantle)': () => jednokierunkowa(thruster('Thruster (hantle)', { kb: false })),
    'Kettlebell Thruster': () => jednokierunkowa(thruster('Kettlebell Thruster', { kb: true })),
    'Clean and Press': () => jednokierunkowa(cleanPress('Clean and Press')),
  };
}
