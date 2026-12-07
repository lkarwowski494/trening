// Generator póz rodziny forearm po stronie agenta (26.10.2026): przedramiona i chwyt — uginanie nadgarstków (sztanga, hantle, wyciąg; przedramiona na udach), wyprost nadgarstków, pronacja i supinacja przedramienia, odwrotne uginanie z talerzem.
// Nadgarstek: zgiecieNadgarstka (poza@2) zmienia się w zakresie ≥ 50° przy przedramieniu nieruchomo na udzie (łokieć nie rusza się względem barku). Błąd wr.mis.lift: przedramię odrywa się od uda (ramię unosi się razem z łokciem).
// Obrót przedramienia (pronacja/supinacja): obrotPrzedramienia ±60° przy łokciu wspartym o udo.
import { v2, BODY, R, r1, lerp, Y_STOJ, SPRZET, poza, nogiStoj, noga3, bark, ramieFK, ramieU, buduj, naLawce, wyc, wolna, kier } from './gora.mjs';
import { K, sonda, BOK, poza as pozaD } from './mob.mjs';

export const RODZINA = 'forearm';
const POL = (s) => (s === 'R' ? 1 : -1);
const U5 = [0, 0.25, 0.5, 0.75, 1];
const LAW = { rodzaj: 'lawka', x: 0, top: 43, kat: 0, dlugosc: 75, siedzisko: 38 };

/** Siedzenie na ławce (miednica x = px), tułów pochylony tak, by łokieć leżał na udzie przy zgięciu łokcia flex (reguła forearm: ≤ 120°) i przedramię szło poziomo do przodu. Zwraca { m, p, nogi, E (łokieć 3D strony R), sh (bark) }. */
function siedz(px = 12, flex = 117, ey = 61.6, sz = 16) {
  const y = 43 + 9.5 + 0.3; const m = [px, y]; const kol = (s) => [px + 38, 7, POL(s) * 16];
  const d = Math.sqrt(31 * 31 - 9) ; /* ramię w płaszczyźnie strzałkowej (bark 19, łokieć 16: różnica z = 3) */
  const ys = ey + d * Math.sin(flex * R); const p = Math.acos((ys - y) / 50) / R; const sh = bark(m, p, 1); const E = [sh[0] + d * Math.cos(flex * R), ey, sz];
  return { m, p, nogi: { R: noga3(kol('R'), [1, 0.3, 0.1]), L: noga3(kol('L'), [1, 0.3, -0.1]) }, E, sh };
}
/** Uginanie nadgarstków: przedramię poziomo na udzie. o: { nadg: [początek, koniec], obrot, sprzet, jedna, zr (|z| chwytu), blad }. Łokieć = punkt na udzie; przedramię wzdłuż +x. */
function nadgarstek(cw, o) {
  const T = siedz(12, FLEX_NADG); const sh = T.sh; const E = (s) => [T.E[0], T.E[1], s * T.E[2]];
  const fr = (u, zle) => {
    const lift = zle ? lerp(0, o.zle ?? 22, u) : 0; /* błąd: przedramię (z łokciem) unosi się od uda o `lift` stopni w barku */
    const rece = {}; const nad = o.nadg ? lerp(o.nadg[0], o.nadg[1], u) : undefined;
    for (const sd of ['R', 'L']) {
      const sg = POL(sd); const pracuje = !o.jedna || o.jedna === sd; const Sd = [sh[0], sh[1], sg * sh[2]];
      const d1 = norm3([E(sg)[0] - Sd[0], E(sg)[1] - Sd[1], E(sg)[2] - Sd[2]]); const d1r = rotY(d1, lift, sg);
      const Eq = [Sd[0] + 31 * d1r[0], Sd[1] + 31 * d1r[1], Sd[2] + 31 * d1r[2]]; const d2 = rotY(PRZEDR_NADG, lift, sg);
      const nn = (pracuje && nad !== undefined ? nad : 0) * R; const upv = rotY([0, 1, 0], lift, sg); const znak = (o.obrot ?? 0) >= 0 ? 1 : -1; /* dłoń zgina się ku stronie dłoni: nachwytem (obrót < 0) w dół, podchwytem w górę */
      const dh = [Math.cos(nn) * d2[0] + Math.sin(nn) * znak * upv[0], Math.cos(nn) * d2[1] + Math.sin(nn) * znak * upv[1], Math.cos(nn) * d2[2] + Math.sin(nn) * znak * upv[2]];
      const g = [Eq[0] + 26 * d2[0] + 7 * dh[0], Eq[1] + 26 * d2[1] + 7 * dh[1], Eq[2] + 26 * d2[2] + 7 * dh[2]];
      rece[sd] = { g, pole: POLE_NADG(sg), obrot: o.obrot, nadg: pracuje ? nad : 0 };
    }
    return poza({ u, tulow: { m: T.m, p: T.p, glowa: T.p * 0.6 }, nogi: T.nogi, rece });
  };
  const sprz = o.sprzet.map((g) => (o.jedna && g.rodzaj === 'hantel' ? { ...g, trzyma: o.jedna } : g));
  return buduj({ rodzina: RODZINA, cw, sprzet: [SPRZET.podloga(-80, 150), LAW, ...sprz], fr, us: U5, blad: o.blad ? { cue: 'wr.mis.lift', postawa: false, znacznik: 'bar' } : undefined });
}
/* KO-188 RH2 (06.12.2026): biegun łokcia w tył (ku biodru) i lekko w dół — łokieć leży na udzie w punkcie E. Było [0, −1, ±0,2]: biegun prawie wzdłuż osi bark–nadgarstek,
   więc IK wyrzucał łokieć na zewnątrz uda (z ≈ 31 cm), a przedramię wisiało 4–12 cm nad udem wbrew karcie wr.forearms (tests/figury-anatomia-rh2.test.ts). */
const POLE_NADG = (sg) => [-1, -0.3, -sg * 0.1];
/* przedramię wzdłuż uda (udo opada ku kolanu ok. 7°), nie poziomo — inaczej nadgarstek wisi ok. 4 cm nad kolanem */
const PRZEDR_NADG = [Math.cos(-7 * R), Math.sin(-7 * R), 0];
/* zgięcie łokcia 108° (było 117°): łokieć i nadgarstek dalej do przodu, hantel przy zgiętym nadgarstku mija kolano (bez przenikania hantla w udo) */
const FLEX_NADG = 108;
const norm3 = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
/** Obrót wektora wokół osi z (w płaszczyźnie strzałkowej) o `deg` stopni „w górę” (przód → góra). */
const rotY = (v, deg, sg) => { const d = deg * R; void sg; return [v[0] * Math.cos(d) - v[1] * Math.sin(d), v[0] * Math.sin(d) + v[1] * Math.cos(d), v[2]]; };

/** Pronacja / supinacja LEŻĄC NA BOKU NA ŁAWCE (KO-188 RH2b, 06.12.2026; badacz, pytania-rh2 pkt 5): leżenie na lewym boku jak w pozach leżących na boku (mob.mjs BOK:
 *  obrót tułowia −75°, nie −90° — ograniczenie rysunku), na płaskiej ławce zamiast podłogi (ExRx: „bench or mat”, Fitness Volt: ławka); ćwiczy ręka górna R: ramię wzdłuż tułowia,
 *  łokieć ok. 90°, przedramię oparte na boku talii / biodrze i skierowane w przód ciała (ExRx — jedno źródło), ruch tylko obrotem przedramienia (kciuk w górę ↔ w dół; pronacja —
 *  ustalone, supinacja — jedno źródło). Dolna ręka pod głową, nogi lekko ugięte wzdłuż ławki. Było: siad na ławce z łokciem na udzie (bez źródła; tests/figury-anatomia-rh2b.test.ts). */
const LEZ = { top: 43, x: 15, dlugosc: 115, siedzisko: 40, biodro: 20, gam: -14, beta: 14 };
function obrot(cw, o) {
  const b = BODY(); const ext = { roll: BOK.ROLL, lean: BOK.LEAN }; const m = [0, LEZ.top + BOK.PYB, 0]; const T = sonda(m, -90, { ext }); const Sr = T.sh.R; const L2 = b.farm + b.hand;
  const g = LEZ.gam * R; const E = [Sr[0] + b.uarm * Math.cos(g), Sr[1] + b.uarm * Math.sin(g), Sr[2]]; const be = LEZ.beta * R;
  const H = [E[0], E[1] + L2 * Math.sin(be), E[2] - L2 * Math.cos(be)]; const mid = Sr.map((v, i) => (v + H[i]) / 2); const pl = E.map((v, i) => v - mid[i]); const pn = Math.hypot(...pl);
  const reka = { g: H.map(r1), pole: pl.map((v) => r1((v / pn) * 100) / 100) };
  const dolna = { g: [r1(T.sh.L[0] - 22), r1(LEZ.top + 4.5), r1(T.sh.L[2])], pole: [0, 0.04, -1] };
  const hL = T.hip.L, hR = T.hip.R; const yL = LEZ.top + 7.2; const dx = Math.sqrt(Math.max(1, (b.thigh + b.shank - 6) ** 2 - (hL[1] - yL) ** 2));
  const nogi = { L: { a: [r1(hL[0] + dx), r1(yL), r1(hL[2])], pod: 0, rot: 60, pole: [0.2, 0, -1] }, R: { a: [r1(hL[0] + dx), r1(yL + 14), r1(hR[2])], pod: 0, rot: -60, pole: [0.2, 0, -1] } }; /* górna noga leży na dolnej: kostka 14 cm wyżej — styk ud i goleni ok. 0,6 cm, bez przenikania (dawniej +10: przenikanie 1 cm; RJ KO-182, 06.12.2026) */
  const fr = (u) => { const k = K({ u, m, p: -90, head: -90, roll: ext.roll, lean: ext.lean, R: nogi.R, L: nogi.L, hr: { ...reka, obrot: lerp(o.obrot[0], o.obrot[1], u) }, hl: dolna }); k.przechylGlowy = BOK.HEAD_TILT; return k; };
  return pozaD(RODZINA, cw, [SPRZET.podloga(-130, 130), { rodzaj: 'lawka', x: LEZ.x, top: LEZ.top, kat: 0, dlugosc: LEZ.dlugosc, siedzisko: LEZ.siedzisko }, { ...SPRZET.hantle(), trzyma: 'R' }], U5.map(fr), []);
}

export const WYJATKI = {
  'Wrist Roller': 'OTWARTE — nawijanie liny nadgarstkami (zestaw „open”; figury-sens.json → forearm.otwarte): brak przeczytanego źródła ruchu; ćwiczenie trafiło do forearm 27.10.2026 po poprawce reguły rodzin (wcześniej błędnie foam_roll); wyjątek bez animacji (decyzja właściciela 27.10.2026)',
  'Plate Pinch': 'OTWARTE — brak źródła ruchu (zestaw „open”; ćwiczenie izometryczne, istota — chwyt szczypcowy — nie jest stopniem swobody poza@2; figury-sens.json → forearm.otwarte); wstrzymane do czasu źródła',
};
export const PRZYBLIZENIA = {
  'Behind-the-Back Barbell Wrist Curl': 'przybliżenie: stojąc, sztanga za plecami, przedramię nie jest podparte (uginanie samego nadgarstka)',
};

export function generuj() {
  const G = {};
  const NA = [-45, 52]; const NR = [45, -48]; /* zgięcie dłoniowe: z lekkiego wyprostu do zgięcia; odwrotnie: wyprost nadgarstka */
  G['Barbell Wrist Curl'] = () => nadgarstek('Barbell Wrist Curl', { nadg: NA, obrot: 78, sprzet: [SPRZET.sztanga()], blad: true });
  G['Barbell Reverse Wrist Curl'] = () => nadgarstek('Barbell Reverse Wrist Curl', { nadg: NR, obrot: -78, sprzet: [SPRZET.sztanga()], blad: true });
  G['Wrist Curl (hantle)'] = () => nadgarstek('Wrist Curl (hantle)', { nadg: NA, obrot: 78, sprzet: [SPRZET.hantle()], blad: true });
  G['Reverse Wrist Curl (hantle)'] = () => nadgarstek('Reverse Wrist Curl (hantle)', { nadg: NR, obrot: -78, sprzet: [SPRZET.hantle()], blad: true });
  G['One-Arm Dumbbell Wrist Curl'] = () => nadgarstek('One-Arm Dumbbell Wrist Curl', { nadg: NA, obrot: 78, jedna: 'R', sprzet: [SPRZET.hantle()], blad: true });
  G['One-Arm Dumbbell Reverse Wrist Curl'] = () => nadgarstek('One-Arm Dumbbell Reverse Wrist Curl', { nadg: NR, obrot: -78, jedna: 'R', sprzet: [SPRZET.hantle()], blad: true });
  G['Cable Wrist Curl'] = () => nadgarstek('Cable Wrist Curl', { nadg: NA, obrot: 78, sprzet: [wyc({ chwyt: 'drazek', x: 110, y: 20 })], blad: true });
  /* sztanga za plecami, stojąc: samo uginanie nadgarstków */
  G['Behind-the-Back Barbell Wrist Curl'] = () => { const S = bark([0, Y_STOJ], 0, 1); const fr = (u) => { const rece = {}; for (const sd of ['R', 'L']) { const sg = POL(sd); const t1 = -28 * R, t2 = -6 * R; const d1 = [Math.sin(t1), -Math.cos(t1), 0], d2 = [Math.sin(t2), -Math.cos(t2), 0];
      /* W2 (10.11.2026): nadgarstek W stały — ramię i przedramię nieruchome (źródło: ręce proste, barki nieruchome), rusza się tylko dłoń; kierunek dłoni liczony tak jak w silniku (strona zamykania łokcia z bieguna, obrót −78°), żeby łokieć wyliczony z chwytu nie dryfował */
      const E = [S[0] + 31 * d1[0], S[1] + 31 * d1[1], sg * 19]; const W = [E[0] + 26 * d2[0], E[1] + 26 * d2[1], E[2]]; const nadg = lerp(-30, 50, u); const n = nadg * R; const pole = [-1, 0.2, 0];
      const pd = pole[0] * d2[0] + pole[1] * d2[1]; const cz = [-(pole[0] - d2[0] * pd), -(pole[1] - d2[1] * pd), 0]; const cl = Math.hypot(...cz); const sup = cz.map((x) => x / cl);
      const ka = -sg * (90 + 78) * R; const kr = [d2[1] * sup[2] - d2[2] * sup[1], d2[2] * sup[0] - d2[0] * sup[2], d2[0] * sup[1] - d2[1] * sup[0]]; const kd = (d2[0] * sup[0] + d2[1] * sup[1] + d2[2] * sup[2]) * (1 - Math.cos(ka));
      const palm = [0, 1, 2].map((i) => sup[i] * Math.cos(ka) + kr[i] * Math.sin(ka) + d2[i] * kd); /* strona dłoni: tył (nachwyt) */
      const dh = [0, 1, 2].map((i) => Math.cos(n) * d2[i] + Math.sin(n) * palm[i]);
      rece[sd] = { g: [W[0] + 7 * dh[0], W[1] + 7 * dh[1], W[2] + 7 * dh[2]], pole, obrot: -78, nadg }; }
      return poza({ u, tulow: { m: [0, Y_STOJ], p: 0 }, nogi: nogiStoj(0, 14), rece }); };
    return buduj({ rodzina: RODZINA, cw: 'Behind-the-Back Barbell Wrist Curl', sprzet: [SPRZET.podloga(-80, 120), SPRZET.sztanga()], fr, us: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1] }); };
  /* odwrotne uginanie z talerzem: jak uginanie ramion nachwytem, dłonie na obręczy talerza */
  G['Reverse Plate Curls'] = () => { const o = { f1: [2, 5], f2: [24, 128], a1: 6, zr: 21, obrot: [-70, -70], zle: [10, 36] };
    const fr = (u, zle) => { const a = ramieU(o, u, zle); return poza({ u, tulow: { m: [0, Y_STOJ], p: 0 }, nogi: nogiStoj(0, 14), rece: { R: a, L: a } }); };
    return buduj({ rodzina: RODZINA, cw: 'Reverse Plate Curls', sprzet: [SPRZET.podloga(-80, 120), { rodzaj: 'talerz' }], fr, us: U5, blad: { cue: 'curl.mis.elbows' } }); };
  G['Dumbbell Lying Pronation'] = () => obrot('Dumbbell Lying Pronation', { obrot: [70, -70], jedna: 'R', sprzet: [SPRZET.hantle()] });
  G['Dumbbell Lying Supination'] = () => obrot('Dumbbell Lying Supination', { obrot: [-70, 70], jedna: 'R', sprzet: [SPRZET.hantle()] });
  return G;
}
export const WYJATKI_OPISU = { 'wr.mis.lift': 'wskazówka „przedramię odrywa się od uda” ma wpis w cue-sets.json bez tekstu w lib/cues/text/*.json; błąd nie jest rysowany do czasu tekstu (badacz pisze, tłumacz przekłada)' };
