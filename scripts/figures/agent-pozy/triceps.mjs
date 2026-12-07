// Generator póz rodziny triceps po stronie agenta (26.10.2026): prostowanie ramion — nad głową (stojąc), leżąc na ławce (płaska, skośna, ujemna), ściąganie z wyciągu, odwodzenie w tył, maszyna.
// Ramię nad głową / nad barkiem stoi w miejscu (reguła ramie_nieruchome), rusza się przedramię: u = 0 zgięcie ≥ 70°, u = 1 wyprost ≤ 25° (lokiec_prostuje_sie). Błędów rysowanych brak (jedyny błąd katalogu to szarpanie = tempo, nie poza).
import { v2, BODY, R, r1, lerp, Y_STOJ, SPRZET, poza, nogiStoj, naLawce, modlitewnik, buduj, bark, ramieFK, ramieU as ramie, wolna, noga3, wyc } from './gora.mjs';

export const RODZINA = 'triceps';
const U5 = [0, 0.25, 0.5, 0.75, 1];
const POL = (s) => (s === 'R' ? 1 : -1);
const SIDES = ['R', 'L'];
/** Klęk przed ławką (KO-188 RH2b, 06.12.2026): miednica nad kolanami, pochylenie tułowia, kierunek ramienia (od pionu w dół, 90 = poziomo w przód), zawias ławki. */
const KLEK = { my: 50, p: 84, f1: 84, lawkaX: 120 };
const LAW = (kat, o = {}) => ({ rodzaj: 'lawka', x: 0, top: o.top ?? 43, kat, dlugosc: 75, ...(o.walki ? { walki: true } : {}) });

/** Wspólny budowniczy: tulow, nogi, rece(u) → { R, L } (spec ręki), sprzet. */
function wlasna(cw, o) {
  const fr = (u) => poza({ u, tulow: o.tulow, nogi: o.nogi, rece: o.rece(u) });
  return buduj({ rodzina: RODZINA, cw, sprzet: [SPRZET.podloga(-130, 130), ...o.sprzet], fr, us: o.us ?? U5 });
}
const jedna = (o, s) => (spec) => ({ R: s === 'R' ? spec : (o.wolna ?? wolna()), L: s === 'L' ? spec : (o.wolna ?? wolna()) });
const WOLNA_LEZAC = { f1: 80, a1: 6, f2: 84, zG: 24, obrot: 0 };
const obie = (spec) => ({ R: spec, L: spec });
const sprzJedna = (sprzet, s) => sprzet.map((g) => (s && (g.rodzaj === 'hantel' || g.rodzaj === 'wyciag' || g.rodzaj === 'kettlebell') ? { ...g, trzyma: s } : g));

/** Stojąc, ramiona nad głową: ramię pionowo (f1), przedramię z zagięcia za głową (f2 start) do wyprostu. o: { sprzet, zr, jedna, a1, f2s, f2k }. */
function nadGlowa(cw, o) {
  const f1 = o.f1 ?? 168; const sp = ramie({ f1: [f1, f1], a1: o.a1 ?? 0, f2: [f1 + (o.zgiecie ?? 125), f1 + (o.wyprost ?? 8)], zr: o.zr ?? 10, obrot: o.obrot }, 0, false);
  void sp;
  return wlasna(cw, { sprzet: sprzJedna(o.sprzet, o.jedna), tulow: o.tulow ?? { m: [0, Y_STOJ], p: o.p ?? 0 }, nogi: o.nogi ?? nogiStoj(0, 14),
    rece: (u) => { const a = ramie({ f1: [f1, f1], a1: o.a1 ?? 0, f2: [f1 + (o.zgiecie ?? 125), f1 + (o.wyprost ?? 8)], zr: o.zr ?? 10, obrot: o.obrot, polDom: [-1, 0.2, 0] }, u, false); return o.jedna ? jedna(o, o.jedna)(a) : obie(a); } });
}

/** Leżąc na ławce (kat): ramię prawie pionowo, przedramię z zagięcia nad czołem do wyprostu. */
function lezac(cw, o) {
  const topL = o.top ?? ((o.kat ?? 0) < 0 ? 60 : 43); const B = naLawce(o.kat ?? 0, topL, { zr: 22 }); let nogi = B.nogi;
  if ((o.kat ?? 0) < 0) { const dx = 44; const nn = (s) => noga3([B.m[0] + dx, 66, POL(s) * 24], [0.15, 1, POL(s) * 0.1], { pod: 0, rot: 8 }); nogi = { R: nn('R'), L: nn('L') }; }
  const f1 = o.f1 ?? 190;
  return wlasna(cw, { sprzet: [LAW(o.kat ?? 0, { top: topL, walki: (o.kat ?? 0) < 0 }), ...sprzJedna(o.sprzet, o.jedna)], tulow: { m: B.m, p: B.p, glowa: B.glowa }, nogi,
    rece: (u) => { const a = ramie({ f1: [f1, f1], a1: o.a1 ?? 0, f2: [f1 + (o.zgiecie ?? 110), f1 + (o.wyprost ?? 8)], zr: o.zr ?? 10, obrot: o.obrot, polDom: [-1, 0.2, 0] }, u, false); return o.jedna ? jedna({ wolna: WOLNA_LEZAC }, o.jedna)(a) : obie(a); } });
}

/** Ściąganie z wyciągu górnego: ramiona wzdłuż tułowia, przedramię od poziomu w dół. */
function pushdown(cw, o) {
  const f1 = 9; /* K7 (04.11.2026): przy 3° uchwyt wnikał w udo do 1,5 cm; ramię lekko przed tułowiem (łokieć przy boku), uchwyt kończy przed udem */
  return wlasna(cw, { sprzet: sprzJedna(o.sprzet, o.jedna), tulow: { m: [0, Y_STOJ], p: 6, glowa: 3 }, nogi: nogiStoj(0, 14),
    rece: (u) => { const a = ramie({ f1: [f1, f1], a1: 3, f2: [f1 + (o.zgiecie ?? 98), f1 + 5], zr: o.zr ?? 12, obrot: o.obrot }, u, false); return o.jedna ? jedna(o, o.jedna)(a) : obie(a); } });
}

/** Odwodzenie w tył (kickback): tułów pochylony, ramię równolegle do tułowia, przedramię z zawisu do wyprostu w tył. */
function kickback(cw, o) {
  const p = 68; const m = [-20, 76]; const n = (s) => noga3([0, 7, POL(s) * 17], [1, 0.1, POL(s) * 0.05]);
  const f1 = -p;
  return wlasna(cw, { sprzet: sprzJedna(o.sprzet, o.jedna), tulow: { m, p, glowa: p * 0.45 }, nogi: { R: n('R'), L: n('L') },
    rece: (u) => { const a = ramie({ f1: [f1, f1], a1: 7, f2: [f1 + 92, f1 + 6], zr: 28 }, u, false); return o.jedna ? jedna(o, o.jedna)(a) : obie(a); } });
}

export const WYJATKI = {
  'Body-Up': 'OTWARTE — brak źródła ruchu (brak wskazówek, zestaw „open”; data/zrodla/figury-sens.json → triceps.otwarte); ćwiczenie wstrzymane do czasu źródła',
  'Bodyweight Triceps Extension': 'OTWARTE — brak źródła ruchu (zestaw „open”; figury-sens.json → triceps.otwarte); ćwiczenie wstrzymane do czasu źródła',
  'Sled Overhead Triceps Extension': 'OTWARTE — brak źródła ruchu (zestaw „open”; figury-sens.json → triceps.otwarte) i sanie (sprzęt) — wstrzymane do czasu źródła',
};
export const PRZYBLIZENIA = {};

export function generuj() {
  const G = {};
  /* --- stojąc, nad głową --- */
  G['Overhead Triceps Extension (EZ)'] = () => nadGlowa('Overhead Triceps Extension (EZ)', { sprzet: [SPRZET.gryfLamany()], zr: 10 });
  G['Standing Overhead Barbell Triceps Extension'] = () => nadGlowa('Standing Overhead Barbell Triceps Extension', { sprzet: [SPRZET.sztanga()], zr: 11 });
  G['Overhead Triceps Extension (hantel)'] = () => nadGlowa('Overhead Triceps Extension (hantel)', { sprzet: [{ rodzaj: 'hantel', pionowo: true }], zr: 4, a1: -6, obrot: 0 });
  G['Kettlebell Overhead Triceps Extension'] = () => nadGlowa('Kettlebell Overhead Triceps Extension', { sprzet: [{ rodzaj: 'kettlebell', dzwon: 'tyl' }], zr: 4, a1: -6 });
  G['Dumbbell One-Arm Triceps Extension'] = () => nadGlowa('Dumbbell One-Arm Triceps Extension', { sprzet: [SPRZET.hantle()], zr: 12, jedna: 'R', obrot: 0 });
  G['Band Overhead Triceps Extension'] = () => nadGlowa('Band Overhead Triceps Extension', { sprzet: [{ rodzaj: 'guma', mocowanie: 'stopy' }], zr: 12 });
  /* KO-188 RH2b (06.12.2026; badacz, pytania-rh2 pkt 4 — ExRx, jedno źródło: „Kneel before bench, bend over and place elbows on edge of bench”; free-exercise-db zgodnie): klęk na
     PODŁODZE przed ławką, tyłem do wyciągu, tułów pochylony prawie poziomo, ramiona leżą na ławce (łokcie przy jej bliższym końcu), ruch tylko w łokciu — z zagięcia (dłonie nad
     głową) do wyprostu w przód wzdłuż ławki. Było: klęk na ławce, ramiona pionowo nad głową (recenzja R1 04.11.2026, Ś-2 — bez źródła). Ławka płaska wzdłuż osi ruchu
     (ustawienie ławki — uproszczenie, źródła go nie podają); wysokość wyciągu [OTWARTE] (ExRx: środkowy, free-exercise-db: wysoki) — zostaje wysoki jak dotąd (tests/figury-anatomia-rh2b.test.ts). */
  G['Kneeling Cable Triceps Extension'] = () => nadGlowa('Kneeling Cable Triceps Extension', { sprzet: [wyc({ chwyt: 'lina', x: -75, y: 198 }), { rodzaj: 'lawka', x: KLEK.lawkaX, top: 43, kat: 0, dlugosc: 70, siedzisko: 20 }], zr: 8, f1: KLEK.f1, zgiecie: 120, tulow: { m: [0, KLEK.my], p: KLEK.p, glowa: KLEK.p * 0.75 }, nogi: { R: noga3([-43, 20, 10], [1, 0, 0.05], { pod: -75, rot: 0 }), L: noga3([-43, 20, -10], [1, 0, -0.05], { pod: -75, rot: 0 }) } });
  G['Cable Overhead Extension'] = () => nadGlowa('Cable Overhead Extension', { sprzet: [wyc({ chwyt: 'lina', x: -75, y: 155 })], zr: 8 });
  G['Standing Low-Pulley One-Arm Triceps Extension'] = () => nadGlowa('Standing Low-Pulley One-Arm Triceps Extension', { sprzet: [wyc({ chwyt: 'uchwyt', x: -75, y: 20, trzyma: 'R' })], zr: 12, jedna: 'R' });
  /* --- leżąc na ławce płaskiej --- */
  G['Skullcrusher (sztanga)'] = () => lezac('Skullcrusher (sztanga)', { kat: 0, sprzet: [SPRZET.sztanga()], zr: 10 });
  G['Skullcrusher (EZ)'] = () => lezac('Skullcrusher (EZ)', { kat: 0, sprzet: [SPRZET.gryfLamany()], zr: 10 });
  G['Skullcrusher (hantle)'] = () => lezac('Skullcrusher (hantle)', { kat: 0, sprzet: [SPRZET.hantle()], zr: 17.5, obrot: 0 });
  G['One-Arm Lying Dumbbell Triceps Extension'] = () => lezac('One-Arm Lying Dumbbell Triceps Extension', { kat: 0, sprzet: [SPRZET.hantle()], zr: 17.5, jedna: 'R', obrot: 0 });
  G['Band Skull Crusher'] = () => lezac('Band Skull Crusher', { kat: 0, sprzet: [{ rodzaj: 'guma', mocowanie: 'zaczep', x: -110, y: 25, z: 0 }], zr: 12 });
  G['Chain Handle Extension'] = () => lezac('Chain Handle Extension', { kat: 0, sprzet: [{ rodzaj: 'lancuchy' }], zr: 12 });
  G['Cable Lying Triceps Extension'] = () => lezac('Cable Lying Triceps Extension', { kat: 0, sprzet: [wyc({ chwyt: 'drazek', x: -115, y: 58 })], zr: 10 });
  /* --- skośna i ujemna --- */
  G['Incline Barbell Triceps Extension'] = () => lezac('Incline Barbell Triceps Extension', { kat: 15, f1: 180, zgiecie: 100, sprzet: [SPRZET.sztanga()], zr: 10 });
  G['Cable Incline Triceps Extension'] = () => lezac('Cable Incline Triceps Extension', { kat: 55, f1: 172, zgiecie: 75, sprzet: [wyc({ chwyt: 'lina', x: -120, y: 200 })], zr: 8 });
  G['Decline Dumbbell Triceps Extension'] = () => lezac('Decline Dumbbell Triceps Extension', { kat: -20, sprzet: [SPRZET.hantle()], zr: 17.5, obrot: 0 });
  G['Decline EZ Bar Triceps Extension'] = () => lezac('Decline EZ Bar Triceps Extension', { kat: -20, sprzet: [SPRZET.gryfLamany()], zr: 10 });
  /* --- leżąc: łokcie na boki (Tate), sztanga za głową --- */
  const lerp3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
  /* Tate Press: hantle leżą na mostku końcami do siebie (środki chwytów ok. ±12 cm od osi, przedramiona się nie krzyżują), łokcie szeroko na boki i lekko za linią barków; w górę ramię wraca do pionu (recenzja ruchu 27.10.2026); nachwyt: obrot −90 (FW2 04.11.2026: od 90° oś jest poprzeczna bez względu na przedramię; przy −80 oś płynnie odchodzi od poprzecznej) = hantle leżą poprzecznie (oś w poprzek ciała, recenzja R1 04.11.2026 Ś-1; obrot 0 stawiał je wzdłuż ciała talerzem na klatce) */
  G['Tate Press'] = () => { const B = naLawce(0, 43, { zr: 22 }); const d1k = [0.05, 1, 0.32]; const d1s = [-0.5, 0.65, 0.58]; const d2s = [0.65, -0.1, -0.75]; return wlasna('Tate Press', { sprzet: [LAW(0), SPRZET.hantle()], tulow: { m: B.m, p: B.p, glowa: B.glowa }, nogi: B.nogi,
    rece: (u) => obie({ d1: lerp3(d1s, d1k, u), d2: lerp3(d2s, d1k, u), obrot: undefined }) }); };
  /* Za głową (recenzja R1 04.11.2026 Ś-3; r2 04.11.2026): ramię prawie pionowo, lekko w tył (ok. 20° od pionu; wejście T1: „slightly behind vertical”, ramiona nie uciekają w tył), głębsze zgięcie łokcia (105°) niż w Skullcrusherze (110° przy ramieniu 10° w tył), więc gryf w dole leży za czubkiem głowy, a nie nad czołem (źródła: Catalyst — „past the top of the head”; ACE #36 — „slightly behind your head”, granica: aż ramiona zaczną uciekać w tył) */
  G['Lying Close-Grip Barbell Triceps Extension Behind The Head'] = () => lezac('Lying Close-Grip Barbell Triceps Extension Behind The Head', { kat: 0, f1: 200, zgiecie: 105, sprzet: [SPRZET.sztanga()], zr: 9 });
  /* --- siedząc w maszynie z podpórką na ramiona (r2 04.11.2026): przodem do pochyłej podpórki (modlitewnik), ramiona leżą na niej łokciami, ruch tylko w łokciu — przedramię z zagięcia (u = 0) do wyprostu wzdłuż podpórki; dźwignia na osi łokcia (wzór: Machine Biceps Curl) --- */
  G['Machine Triceps Extension'] = () => { const M = modlitewnik(); const f1 = M.f1; const spec = (u) => ramie({ f1: [f1, f1], a1: 3, f2: [f1 + 104, f1 + 12], zr: 19, obrot: 0 }, u, false);
    const S = bark(M.m, M.p, 1); const fk0 = ramieFK(S, 1, spec(0)); const G0 = fk0.g; const pz = fk0.E[2] + 16;
    const lever = { rodzaj: 'dzwignia', tryb: 'obrot', x: r1(fk0.E[0]), y: r1(fk0.E[1]), z: r1(pz), dlugosc: r1(Math.hypot(G0[0] - fk0.E[0], G0[1] - fk0.E[1], G0[2] - pz)), punkt: 'dlonie', trzyma: 'R' };
    return wlasna('Machine Triceps Extension', { sprzet: [M.sprzet, lever], tulow: { m: M.m, p: M.p, glowa: M.p }, nogi: M.nogi, rece: (u) => obie(spec(u)) }); };
  /* --- ściąganie z wyciągu --- */
  const hg = { x: 42, y: 200 };
  G['Triceps Pushdown'] = () => pushdown('Triceps Pushdown', { sprzet: [wyc({ chwyt: 'lina', ...hg })], zr: 9, obrot: 0 });
  G['Reverse Grip Triceps Pushdown'] = () => pushdown('Reverse Grip Triceps Pushdown', { sprzet: [wyc({ chwyt: 'drazek', ...hg })], zr: 12, obrot: 75 });
  G['Single Arm Triceps Pushdown'] = () => pushdown('Single Arm Triceps Pushdown', { sprzet: [wyc({ chwyt: 'uchwyt', ...hg, trzyma: 'R' })], zr: 14, jedna: 'R', obrot: 0 });
  /* --- odwodzenie w tył --- */
  /* KO-188 RH2 (06.12.2026): wolna ręka oparta o udo tuż nad kolanem (karta kick.setup: wolna ręka na ławce albo udzie; rysunek bez ławki) — było: ręka zwisała w powietrzu (tests/figury-anatomia-rh2.test.ts) */
  G['Triceps Kickback'] = () => kickback('Triceps Kickback', { sprzet: [SPRZET.hantle()], jedna: 'R', wolna: { g: [12, 57.9, -12.7], pole: [-0.39756105187770746, 0.48069255447485193, -0.7815880488481975], obrot: 0 } });
  G['Two-Arm Dumbbell Kickback'] = () => kickback('Two-Arm Dumbbell Kickback', { sprzet: [SPRZET.hantle()] });
  G['Triceps Kickback (linki)'] = () => kickback('Triceps Kickback (linki)', { sprzet: [wyc({ chwyt: 'uchwyt', x: 80, y: 40, z: 30, trzyma: 'R' })], jedna: 'R' });
  return G;
}
