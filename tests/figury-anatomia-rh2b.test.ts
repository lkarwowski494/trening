/*
 * Pozycje „do sprawdzenia” z recenzji wzrokowej KO-182 rozstrzygnięte przez badacza (pytania RH2, 06.12.2026: docs/koordynacja/ko-182/pytania-rh2.md na gałęzi
 * koordynacja) — zakres RH2b: ściąganie (pulldown), wyprosty tricepsa (triceps), obrót przedramienia (forearm). Decyzja właściciela 06.12.2026 (KO-188): każdą pozycję
 * niepewną rozstrzygamy przed recenzją RD. Werdykty i dowody: docs/research/figury-ko182-niepewne-rh2b.md.
 * Każdy test odtwarza błąd na punktach rysunku (szkielet po IK) i pada na stanie sprzed poprawki (c37bff67). Progi to konwencja rysunku (uproszczenie ilustracyjne),
 * z zapasem względem stanu przed i po poprawce (podane przy teście).
 */
import { figureSpec, frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { probkiU } from '@/lib/figures/kontrolaAnatomii';

type V3 = [number, number, number];
const spec = (k: string): FigureSpec => { const s = figureSpec(k); if (!s) throw new Error('brak figury v2: ' + k); return s; };
const us = (s: FigureSpec): number[] => (s.static ? [1] : probkiU(loopSpan(s)));

describe('KO-188 RH2b (06.12.2026): ściąganie podchwytem i wąskim nachwytem — łokcie w dół blisko tułowia, nie w bok', () => {
  /* badacz 06.12.2026 (pytania-rh2 pkt 2): łokcie schodzą w dół i lekko w tył blisko tułowia (Underhand — ustalone; Close-Grip Front — uproszczenie z wąskiego chwytu + praktyka).
     przed: w dolnej połowie ruchu łokieć 17–23 cm na zewnątrz barku (z łokcia 36–42 cm przy barku 19 cm); po: ≤ 8 cm */
  test.each(['Underhand Lat Pulldown', 'Close-Grip Front Lat Pulldown'])('%s: łokieć najwyżej 8 cm na zewnątrz barku, gdy drążek jest poniżej czubka głowy', k => {
    const s = spec(k); const span = loopSpan(s);
    for (const u of us(s).filter(x => x >= 0.5 * span)) {
      const A = frameAt(s, u).sk.arms.R; const naZewnatrz = Math.abs((A.elbow as V3)[2]) - Math.abs((A.shoulder as V3)[2]);
      expect([u, naZewnatrz <= 8]).toEqual([u, true]);
    }
  });
  test.each(['Underhand Lat Pulldown', 'Close-Grip Front Lat Pulldown'])('%s: na końcu łokieć nisko (≥ 15 cm pod barkiem) i nie przed barkiem (w dół i lekko w tył)', k => {
    const s = spec(k); const A = frameAt(s, loopSpan(s)).sk.arms.R;
    expect((A.shoulder as V3)[1] - (A.elbow as V3)[1]).toBeGreaterThanOrEqual(15);
    expect((A.elbow as V3)[0]).toBeLessThanOrEqual((A.shoulder as V3)[0] + 2);
  });
  test('Lat Pulldown (szeroki nachwyt) bez zmian: łokcie dalej na boki (ten sam tor przy szerokim chwycie — werdykt NIE BŁĄD z RH2)', () => {
    const s = spec('Lat Pulldown'); const A = frameAt(s, loopSpan(s) * 0.5).sk.arms.R;
    expect(Math.abs((A.elbow as V3)[2]) - Math.abs((A.shoulder as V3)[2])).toBeGreaterThan(15);
  });
});

type Sprzet = { rodzaj: string; x?: number; y?: number; top?: number; kat?: number; dlugosc?: number; siedzisko?: number };
const sprzet = (s: FigureSpec): Sprzet[] => ((s.variant as unknown as { data: { sprzet: Sprzet[] } }).data.sprzet);
const lawka = (s: FigureSpec): Sprzet => { const l = sprzet(s).find(g => g.rodzaj === 'lawka'); if (!l) throw new Error('brak ławki: ' + s.key); return l; };
/** Zakres x płaskiej ławki: oparcie od zawiasu o dlugosc w −x, siedzisko o siedzisko w +x (lib/figures/v2/gear.ts, lawka). */
const zakresLawki = (l: Sprzet): [number, number] => [(l.x ?? 0) - (l.dlugosc ?? 75), (l.x ?? 0) + (l.siedzisko ?? 55)];
const katLokcia = (A: { shoulder: unknown; elbow: unknown; wrist: unknown }): number => {
  const a = sub(A.shoulder as V3, A.elbow as V3), b = sub(A.wrist as V3, A.elbow as V3);
  return 180 - Math.acos(dot(a, b) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI;
};
function sub(a: V3, b: V3): V3 { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function dot(a: V3, b: V3): number { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

describe('KO-188 RH2b (06.12.2026): Kneeling Cable Triceps Extension — klęk na podłodze przed ławką, łokcie na krawędzi ławki, tyłem do wyciągu', () => {
  /* badacz 06.12.2026 (pytania-rh2 pkt 4; ExRx — jedno źródło, odczyt z zapisu w repo, do potwierdzenia przez RD): „Kneel before bench, bend over and place elbows on edge of bench”;
     klęk na ławce — bez źródła. przed: kolana 51 cm nad podłogą (na ławce), łokcie nad głową 173 cm; po: kolana na podłodze, ramiona na ławce */
  const K = 'Kneeling Cable Triceps Extension';
  test('kolana na podłodze w każdej próbce (≤ 12 cm)', () => {
    const s = spec(K); for (const u of us(s)) { const sk = frameAt(s, u).sk; for (const sd of ['R', 'L'] as const) expect([u, sd, (sk.legs[sd].knee as V3)[1] <= 12]).toEqual([u, sd, true]); }
  });
  test('łokcie leżą na ławce: nad jej powierzchnią (2–12 cm nad wierzchem) i w jej zasięgu w osi x, w każdej próbce', () => {
    const s = spec(K); const l = lawka(s); const [x0, x1] = zakresLawki(l); const top = l.top ?? 43;
    for (const u of us(s)) { const E = frameAt(s, u).sk.arms.R.elbow as V3; expect([u, E[1] - top >= 2 && E[1] - top <= 12, E[0] >= x0 && E[0] <= x1]).toEqual([u, true, true]); }
  });
  test('ławka przed kolanami, wyciąg za plecami (tyłem do wyciągu)', () => {
    const s = spec(K); const sk = frameAt(s, 0).sk; const knee = (sk.legs.R.knee as V3)[0]; const hip = (sk.legs.R.hip as V3)[0];
    const wyc = sprzet(s).find(g => g.rodzaj === 'wyciag'); expect(wyc).toBeDefined();
    expect(zakresLawki(lawka(s))[0]).toBeGreaterThan(knee);
    expect(((wyc!.x ?? 0) - hip) * ((sk.arms.R.elbow as V3)[0] - hip)).toBeLessThan(0);
  });
  test('ruch tylko w łokciu: łokieć stoi (≤ 2 cm), z zagięcia (≥ 70°) do wyprostu (≤ 25°)', () => {
    const s = spec(K); const E0 = frameAt(s, 0).sk.arms.R.elbow as V3;
    for (const u of us(s)) expect([u, Math.hypot(...sub(frameAt(s, u).sk.arms.R.elbow as V3, E0)) <= 2]).toEqual([u, true]);
    expect(katLokcia(frameAt(s, 0).sk.arms.R)).toBeGreaterThanOrEqual(70);
    expect(katLokcia(frameAt(s, loopSpan(s)).sk.arms.R)).toBeLessThanOrEqual(25);
  });
});

describe('KO-188 RH2b (06.12.2026): Incline Barbell Triceps Extension — niski skos (werdykt NIE BŁĄD)', () => {
  /* badacz 06.12.2026 (pytania-rh2 pkt 3): niski skos ustalony (2× szczebel 4), 10–20° — jedno źródło (liczba). Strażnik: rysunek zostaje na niskim skosie (dziś 15°). */
  test('ławka skośna 10–20°', () => {
    const k = lawka(spec('Incline Barbell Triceps Extension')).kat ?? 0; expect(k).toBeGreaterThanOrEqual(10); expect(k).toBeLessThanOrEqual(20);
  });
});

describe('KO-188 RH2b (06.12.2026): Dumbbell Lying Pronation / Supination — leżenie na boku na ławce, ruch tylko obrotem przedramienia', () => {
  /* badacz 06.12.2026 (pytania-rh2 pkt 5): leżenie na boku, ćwiczy ręka górna, łokieć ok. 90°, przedramię oparte na biodrze / boku talii (ExRx — jedno źródło, do potwierdzenia
     przez RD), ruch = obrót przedramienia kciuk w górę ↔ w dół (pronacja — ustalone; supinacja — jedno źródło). przed: siad na ławce, barki na jednej wysokości. */
  const LY = ['Dumbbell Lying Pronation', 'Dumbbell Lying Supination'];
  const dane = (s: FigureSpec) => (s.variant as unknown as { data: { klatki: { rece: { R: { obrotPrzedramienia?: number } } }[] } }).data.klatki;
  test.each(LY)('%s: leży na boku na ławce — barki jeden nad drugim (≥ 25 cm), górny prawy (ręka pracująca), miednica i głowa nad ławką', k => {
    const s = spec(k); const l = lawka(s); const [x0, x1] = zakresLawki(l); const top = l.top ?? 43;
    for (const u of us(s)) {
      const sk = frameAt(s, u).sk; const dy = (sk.arms.R.shoulder as V3)[1] - (sk.arms.L.shoulder as V3)[1];
      const mied = (sk.legs.R.hip as V3).map((x, i) => (x + (sk.legs.L.hip as V3)[i]) / 2) as V3; const glowa = sk.head as unknown as V3;
      expect([u, dy >= 25, mied[1] > top, mied[0] >= x0 && mied[0] <= x1, glowa[0] >= x0 && glowa[0] <= x1]).toEqual([u, true, true, true, true]);
    }
  });
  test.each(LY)('%s: łokieć ok. 90° (70–110°), łokieć i nadgarstek stoją (≤ 1,5 cm) — ruch to obrót przedramienia', k => {
    const s = spec(k); const A0 = frameAt(s, 0).sk.arms.R;
    for (const u of us(s)) {
      const A = frameAt(s, u).sk.arms.R; const kat = katLokcia(A);
      expect([u, kat >= 70 && kat <= 110, Math.hypot(...sub(A.elbow as V3, A0.elbow as V3)) <= 1.5, Math.hypot(...sub(A.wrist as V3, A0.wrist as V3)) <= 1.5]).toEqual([u, true, true, true]);
    }
  });
  test.each(LY)('%s: przedramię oparte na boku talii / biodrze — środek przedramienia ≤ 25 cm od stawu biodrowego górnego (bok talii), nie poniżej niego', k => {
    const s = spec(k);
    for (const u of us(s)) {
      const sk = frameAt(s, u).sk; const A = sk.arms.R; const sr = ((A.elbow as V3).map((x, i) => (x + (A.wrist as V3)[i]) / 2)) as V3; const H = sk.legs.R.hip as V3;
      expect([u, Math.hypot(...sub(sr, H)) <= 25, sr[1] >= H[1] - 5]).toEqual([u, true, true]);
    }
  });
  test('kierunek obrotu: pronacja od kciuka w górę do kciuka w dół, supinacja odwrotnie (obrót ≥ 100°)', () => {
    const o = (k: string) => { const kl = dane(spec(k)); return [kl[0].rece.R.obrotPrzedramienia ?? 0, kl[kl.length - 1].rece.R.obrotPrzedramienia ?? 0]; };
    const [p0, p1] = o('Dumbbell Lying Pronation'); const [s0, s1] = o('Dumbbell Lying Supination');
    expect(p0 - p1).toBeGreaterThanOrEqual(100); expect(s1 - s0).toBeGreaterThanOrEqual(100);
  });
});
