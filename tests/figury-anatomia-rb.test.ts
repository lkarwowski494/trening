/*
 * Naprawy grafik po kontroli anatomii — zakres RB (KO-182 recenzja wzrokowa RW1–RW4; decyzja właściciela 03.12.2026 „1B”: naprawiamy wszystko z listy zbiorczej).
 * Każdy test odtwarza zgłoszony błąd na punktach rysunku (szkielet po IK) i pada na stanie sprzed poprawki (c75b527e). Geometria liczona na figureSpec
 * (bez bramki recenzji — rodzina po zmianie czeka na recenzję niezależną, L-047, a rysunek ma być poprawny już teraz).
 * Progi testów to konwencja rysunku (uproszczenie ilustracyjne, nie twierdzenie merytoryczne), z zapasem względem stanu przed i po poprawce (podane przy teście).
 */
import { figureSpec, frameAt, loopSpan, shapesAt, poseDataFor, type FigureSpec } from '@/lib/figures/v2';
import { kierunkiStawow, kontrolaKlatki, probkiU, PROGI_ANATOMII } from '@/lib/figures/kontrolaAnatomii';
import type { Skeleton } from '@/lib/figures/v2/skeleton';

const spec = (k: string): FigureSpec => { const s = figureSpec(k); if (!s) throw new Error('brak figury v2: ' + k); return s; };
const us = (s: FigureSpec): number[] => (s.static ? [1] : probkiU(loopSpan(s)));
const klatki = (k: string): { u: number; sk: Skeleton }[] => { const s = spec(k); return us(s).map(u => ({ u, sk: frameAt(s, u).sk })); };
const deg = (r: number): number => r * 180 / Math.PI;
/** Reguły kierunku (a) w każdej próbce pozy poprawnej i póz błędów — jak tests/figury-anatomia.test.ts, ale bez bramki recenzji. */
function kierunek(k: string): string[] {
  const s = spec(k); const out = new Set<string>();
  const bl = 'data' in s.variant ? s.variant.data.bledy.map((_, i) => `data:${i}` as const) : [];
  for (const e of [undefined, ...bl]) for (const u of us(s)) for (const z of kontrolaKlatki(frameAt(s, u, e), u)) if (/kierunek/.test(z.regula)) out.add((e ? e + ':' : '') + z.regula + '/' + z.strona);
  return [...out].sort();
}

describe('KO-182 RB (03.12.2026, „1B”): kolano i łokieć zginają się we właściwą stronę', () => {
  /* przed: Toe Touchers kolano 57° w złą stronę, DB Lying One-Arm Rear Lateral Raise łokieć 27°, Kneeling High Pulley Row łokieć 37°, Seal Row kolano 12°,
     Cable Reverse Fly / Reverse Pec Deck / Band Pull Apart łokieć 15–18° (przedramię opada) */
  test.each(['Toe Touchers', 'Dumbbell Lying One-Arm Rear Lateral Raise', 'Kneeling High Pulley Row', 'Seal Row (sztanga)', 'Cable Reverse Fly', 'Reverse Pec Deck', 'Band Pull Apart'])('%s: bez znalezisk kierunku (a) w żadnej próbce', k => {
    expect(kierunek(k)).toEqual([]);
  });
  test('Toe Touchers: kolano zgięte ku głowie (odchylenie od tyłu uda < 45°) w każdej próbce', () => {
    for (const { u, sk } of klatki('Toe Touchers')) for (const sd of ['R', 'L'] as const) expect([u, sd, kierunkiStawow(sk, sd).kolano.dev < 45]).toEqual([u, sd, true]); /* przed: ~180° */
  });
});

describe('KO-182 RB (03.12.2026): odwrotne rozpiętki — przedramię w poziomie przy poziomym ramieniu', () => {
  /* załamanie w łokciu w pionie (°) = spadek przedramienia poniżej poziomu minus spadek ramienia, gdy ramię jest prawie poziome (≤ 15°);
     przed: łokieć uniesiony ponad linię bark–dłoń, przedramię opada 15–18° względem ramienia; po: ramię i przedramię w jednej linii (≤ 3°) */
  test.each(['Cable Reverse Fly', 'Reverse Pec Deck', 'Band Pull Apart'])('%s: przedramię nie opada względem ramienia (≤ 6°)', k => {
    let n = 0;
    const spadek = (a: number[], b: number[]): number => deg(Math.atan2(a[1] - b[1], Math.hypot(b[0] - a[0], b[2] - a[2])));
    for (const { u, sk } of klatki(k)) for (const sd of ['R', 'L'] as const) {
      const a = sk.arms[sd]; const ramie = spadek(a.shoulder, a.elbow); if (Math.abs(ramie) > 15) continue; n++;
      expect([u, sd, spadek(a.elbow, a.grip) - ramie <= 6]).toEqual([u, sd, true]);
    }
    expect(n).toBeGreaterThan(10);
  });
});

describe('KO-182 RB (03.12.2026): szrugsy na maszynach — sprzęt zgodny z ćwiczeniem', () => {
  const sprzet = (k: string) => poseDataFor(k, 'shrug')!.sprzet.filter(g => g.rodzaj === 'dzwignia');
  test('Calf-Machine Shoulder Shrug: poduszka na barkach (dźwignia „barki”), nie drążek przy biodrach', () => {
    expect(sprzet('Calf-Machine Shoulder Shrug').map(g => [g.punkt, g.tryb])).toEqual([['barki', 'prosta']]); /* przed: [['dlonie', 'prosta']] na wysokości bioder */
  });
  test('Leverage Shrug: dwie dźwignie w dłoniach (R i L) — z przodu widać uchwyt w obu dłoniach', () => {
    expect(sprzet('Leverage Shrug').map(g => [g.punkt, g.trzyma]).sort()).toEqual([['dlonie', 'L'], ['dlonie', 'R']]);
    const front = shapesAt(spec('Leverage Shrug'), 0.5, 'front').filter(s => s.id === 'landmine'); /* ramię dźwigni rysowane jak gryf landmine (draw.ts, pivot) */
    expect(front).toHaveLength(2);
  });
  test('Calf-Machine i Leverage Shrug to dwie różne grafiki', () => {
    const p = (k: string) => JSON.stringify(frameAt(spec(k), 0.5).props);
    expect(p('Calf-Machine Shoulder Shrug')).not.toBe(p('Leverage Shrug'));
  });
});

describe('KO-182 RB (03.12.2026): pozostałe pozy z listy zbiorczej', () => {
  test('Lying Cable Curl: ramię stoi w miejscu — łokieć przesuwa się ≤ 3 cm w całym cyklu (pomiar przed i po: 2,4 cm — interpolacja między klatkami) (zgłoszenie RW2 „obrót w barku” nie potwierdzone na danych: łokieć nieruchomy, rusza się przedramię)', () => {
    const e = klatki('Lying Cable Curl').map(f => f.sk.arms.R.elbow); const d = Math.max(...e.map(p => Math.hypot(p[0] - e[0][0], p[1] - e[0][1], p[2] - e[0][2])));
    expect(d).toBeLessThanOrEqual(3);
  });
  test('Slider Hamstring Curl: biodra w górze przez cały ruch (miednica ≥ 19 cm nad podłogą, także przy wyproście)', () => {
    for (const { u, sk } of klatki('Slider Hamstring Curl')) expect([u, sk.pelvis[1] >= 19]).toEqual([u, true]); /* przed: 14,5 cm przy wyproście (biodra na podłodze) */
  });
  test('Cat-Cow: wyraźny ruch kręgosłupa — zakres zgięcia ≥ 60° (koci grzbiet ↔ wygięcie)', () => {
    const z = poseDataFor('Cat-Cow', 'mobility_floor')!.klatki.map(k => k.zgiecieKregoslupa ?? 0);
    expect(Math.max(...z) - Math.min(...z)).toBeGreaterThanOrEqual(60); /* przed: 42° (26 → −16) */
    expect(Math.max(...z)).toBeGreaterThan(30); expect(Math.min(...z)).toBeLessThan(-20);
  });
  test('Standing Soleus And Achilles Stretch: tylne kolano wyraźnie ugięte (≥ 25°, nadal „lekko” ≤ 30° — reguła obie_kolana_lekko)', () => {
    for (const { sk } of klatki('Standing Soleus And Achilles Stretch')) { const f = kierunkiStawow(sk, 'L').kolano.flex; expect(f).toBeGreaterThanOrEqual(25); expect(f).toBeLessThanOrEqual(30); } /* przed: 13,7° */
  });
  test('The Straddle: rozkrok widać — figura ma widok z przodu', () => {
    expect(spec('The Straddle').views).toContain('front'); /* przed: tylko z boku */
  });
  test('Hip Extension with Bands: dłonie na biodrach (chwyt ≤ 12 cm od wysokości miednicy), łokcie nie „skrzydła” na wysokości klatki', () => {
    for (const { u, sk } of klatki('Hip Extension with Bands')) for (const sd of ['R', 'L'] as const) expect([u, sd, Math.abs(sk.arms[sd].grip[1] - sk.pelvis[1]) <= 12]).toEqual([u, sd, true]); /* przed: dłonie 27,5 cm nad miednicą, łokieć 28 cm w bok od barku */
  });
  test('Kneeling High Pulley Row: stała szerokość chwytu i łokcie przy tułowiu w widoku z przodu (|z łokcia| ≤ 30 cm)', () => {
    const f = klatki('Kneeling High Pulley Row');
    const w = f.map(({ sk }) => sk.arms.R.grip[2] - sk.arms.L.grip[2]); expect(Math.max(...w) - Math.min(...w)).toBeLessThanOrEqual(1);
    for (const { u, sk } of f) expect([u, Math.abs(sk.arms.R.elbow[2]) <= 30]).toEqual([u, true]); /* przed: łokieć do 37,5 cm w bok (zmienna szerokość ramion z przodu) */
  });
  test.each(['Chest Dip', 'Triceps Dip'])('%s: z przodu widać poręcze (słupki od podłogi do poręczy po obu stronach)', k => {
    const p = shapesAt(spec(k), 0.5, 'front').filter(s => s.id === 'dipBar' && s.k === 'line' && Math.abs(s.a[1] - s.b[1]) > 100); expect(p).toHaveLength(2); /* przed: tylko kółka przekroju zasłonięte dłońmi */
  });
  test('progi kontroli bez zmian (testy RB nie luzują strażnika)', () => {
    expect([PROGI_ANATOMII.lokiecKierunek, PROGI_ANATOMII.kolanoKierunek, PROGI_ANATOMII.przeprost]).toEqual([120, 90, 10]);
  });
});
