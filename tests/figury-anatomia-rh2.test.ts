/*
 * Pozycje „do sprawdzenia” z recenzji wzrokowej KO-182 — zakres RH2 (górna część ciała, przedramiona, core; decyzja właściciela 06.12.2026, KO-188:
 * każdą pozycję niepewną rozstrzygamy przed recenzją RD). Werdykty i dowody: docs/research/figury-ko182-niepewne-rh2.md.
 * Każdy test odtwarza błąd potwierdzony na punktach rysunku (szkielet po IK) i pada na stanie sprzed poprawki (669d9745). Geometria na figureSpec
 * (bez bramki recenzji — rodzina po zmianie czeka na recenzję niezależną, L-047). Progi to konwencja rysunku (uproszczenie ilustracyjne), z zapasem
 * względem stanu przed i po poprawce (podane przy teście).
 */
import { figureSpec, frameAt, loopSpan, viewsOf, GIRTH, type FigureSpec } from '@/lib/figures/v2';
import { probkiU } from '@/lib/figures/kontrolaAnatomii';
import type { Skeleton } from '@/lib/figures/v2/skeleton';

type V3 = [number, number, number];
const spec = (k: string): FigureSpec => { const s = figureSpec(k); if (!s) throw new Error('brak figury v2: ' + k); return s; };
const us = (s: FigureSpec): number[] => (s.static ? [1] : probkiU(loopSpan(s)));
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** Odległość punktu od odcinka a–b (cm). */
function odOdcinka(p: V3, a: V3, b: V3): number {
  const ab = sub(b, a); const t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / dot(ab, ab))); const q = lerp(a, b, t);
  return Math.hypot(...sub(p, q));
}
const R_UDA = (GIRTH.thigh[0] + GIRTH.thigh[2]) / 2; /* promień kapsuły uda jak w lib/figures/v2/colliders.ts */
const R_PRZEDRAMIENIA = (GIRTH.farm[0] + GIRTH.farm[1]) / 2;
/** Szczelina między przedramieniem (punkt w ułamku t od łokcia do nadgarstka) a udem tej samej strony (powierzchnie kapsuł, cm; ujemna = styk z wgnieceniem). */
const szczelina = (sk: Skeleton, sd: 'R' | 'L', t: number): number => {
  const A = sk.arms[sd]; const L = sk.legs[sd];
  return odOdcinka(lerp(A.elbow as V3, A.wrist as V3, t), L.hip as V3, L.knee as V3) - R_UDA - R_PRZEDRAMIENIA;
};

describe('KO-188 RH2 (06.12.2026): uginanie nadgarstków siedząc — przedramiona oparte na udach (karta wr.forearms)', () => {
  /* karta: „Przedramiona oparte — rusza się tylko nadgarstek” (wr.forearms; źródła w data/zrodla/figury-sens.json, przedramie_podparte_lokiec).
     przed: łokieć na zewnątrz uda, przedramię 4–12 cm nad udem w każdej klatce (biegun łokcia [0,-1,…] prawie wzdłuż osi bark–nadgarstek); po: ≤ 1 cm */
  const SIEDZAC = ['Barbell Wrist Curl', 'Cable Wrist Curl', 'Barbell Reverse Wrist Curl', 'Wrist Curl (hantle)', 'Reverse Wrist Curl (hantle)', 'One-Arm Dumbbell Wrist Curl', 'One-Arm Dumbbell Reverse Wrist Curl'];
  test.each(SIEDZAC)('%s: przedramię pracującej ręki leży na udzie (szczelina ≤ 1,5 cm od łokcia do 3/4 przedramienia) w każdej próbce', k => {
    const s = spec(k);
    for (const u of us(s)) { const sk = frameAt(s, u).sk; for (const t of [0, 0.25, 0.5, 0.75]) expect([u, t, szczelina(sk, 'R', t) <= 1.5]).toEqual([u, t, true]); }
  });
  test.each(SIEDZAC)('%s: przedramię nie wchodzi w udo głębiej niż 1,5 cm (styk, nie przenikanie)', k => {
    const s = spec(k);
    for (const u of us(s)) { const sk = frameAt(s, u).sk; for (const t of [0, 0.25, 0.5, 0.75]) expect([u, t, szczelina(sk, 'R', t) >= -1.5]).toEqual([u, t, true]); }
  });
  test.each(SIEDZAC)('%s: poza błędu „przedramiona odrywają się” nadal pokazuje oderwanie (szczelina ≥ 3 cm w końcowej klatce)', k => {
    const s = spec(k); const sk = frameAt(s, loopSpan(s), 'data:0').sk;
    expect(Math.max(...[0.5, 0.75, 1].map(t => szczelina(sk, 'R', t)))).toBeGreaterThanOrEqual(3);
  });
});

describe('KO-188 RH2 (06.12.2026): Triceps Kickback — wolna ręka oparta o udo (karta kick.setup)', () => {
  /* karta: „…oprzyj wolną rękę o ławkę albo udo”; rysunek nie ma ławki, więc udo. przed: dłoń L zwisa w powietrzu na wysokości goleni
     (odległość od powierzchni uda ok. 14 cm); po: dłoń na udzie tuż nad kolanem (≤ 3 cm od powierzchni kapsuły uda, bez wchodzenia w nie) */
  test('dłoń L przy powierzchni uda L w każdej próbce', () => {
    const s = spec('Triceps Kickback');
    for (const u of us(s)) {
      const sk = frameAt(s, u).sk; const d = odOdcinka(sk.arms.L.grip as V3, sk.legs.L.hip as V3, sk.legs.L.knee as V3) - R_UDA;
      expect([u, d <= 3, d >= -1]).toEqual([u, true, true]);
    }
  });
  test('ręka pracująca bez zmian: chwyt R w klatce u = 0 i u = 1 jak przed poprawką', () => {
    const s = spec('Triceps Kickback'); const r = (u: number) => (frameAt(s, u).sk.arms.R.grip as V3).map(x => Math.round(x * 10) / 10);
    expect([r(0), r(loopSpan(s))]).toEqual([[11.1, 53.4, 28], [-30.9, 67.9, 28]]);
  });
});

describe('KO-188 RH2 (06.12.2026): High Cable Curl — widok czytelny', () => {
  /* ruch w płaszczyźnie czołowej (ramiona w bok do dwóch bloczków górnych): z boku ręce idą wzdłuż linii wzroku i rysunek nie pokazuje zginania.
     przed: widoki rodziny curl ['side', 'front']; po: tylko z przodu */
  test('High Cable Curl: tylko widok z przodu', () => {
    expect(viewsOf('High Cable Curl', 'curl')).toEqual(['front']);
    expect(spec('High Cable Curl').views).toEqual(['front']);
  });
  test('KO-191 (06.12.2026, [usuwa] w docs/18): High Cable Curl NIE ma widoku z boku — ani w wyjątku widoków, ani w specyfikacji figury', () => {
    expect(viewsOf('High Cable Curl', 'curl')).not.toContain('side');
    expect(spec('High Cable Curl').views).not.toContain('side');
  });
  test('pozostałe ćwiczenia rodziny curl bez zmian (widoki rodziny)', () => {
    expect(viewsOf('Biceps Curl (hantle)', 'curl')).toEqual(['side', 'front']);
  });
});
