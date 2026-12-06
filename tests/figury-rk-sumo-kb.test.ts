/*
 * RK (KO-196, 06.12.2026; N5 recenzji RD2, wariant A koordynatora): Sumo Deadlift (kettlebell) — kolana nad stopami przez cały ruch (karta sumo.kneesOut, reguła sensu kolana_sumo:
 * ≤ 4 cm do środka od osi stopy przy zgięciu ≥ 30°). Do 06.12.2026 rig hinge miał stały kierunek zgięcia kolana (kneeOut 45°): w dole kolano w linii stopy (0,7 cm), ale przy wstawaniu
 * schodziło do środka 4,7 cm (u 0,60, zgięcie 61°) i 7,1 cm (u 0,80, zgięcie 34°). Stały kneeOut nie spełnia obu warunków (pomiar 06.12.2026: 55° → w dole 6,2 cm na zewnątrz,
 * 65° → 12,5 cm, 80° → 20 cm), więc kierunek kolana zależy od zgięcia (kneeOutTop w rigach hinge).
 * Miara: odległość środka kolana od prostej pięta–palce w poziomie (jak kolano_w_linii_stopy w scripts/figures/v2-sens.mjs), w OBIE strony (≤ 4 cm do środka i ≤ 4 cm na zewnątrz),
 * w każdej próbce ze zgięciem ≥ 30°. Strażnik RA w tests/figury-anatomia-ramiona.test.ts mierzy kąt rzutu podudzia i pomija rzuty < 10 cm — tu nic nie jest pomijane.
 */
import { frameAt, loopSpan, jointAngles, type FigureSpec } from '@/lib/figures/v2';
import { kontrolowanaSpec, probkiU } from '@/lib/figures/kontrolaAnatomii';
import { SIDES } from '@/lib/figures/v2/skeleton';
import type { Frame } from '@/lib/figures/v2/scene';
import { kneeOutAt } from '@/lib/figures/v2/rigs/common';
import { BODY } from '@/lib/figures/v2/skeleton';
import { PROG_STYKU, stykTora, podsumujStyk } from './helpers/styk-figur';

const KEY = 'Sumo Deadlift (kettlebell)';
/** Kolano od osi stopy (cm, + na zewnątrz) — jak reguła kolano_w_linii_stopy. */
const odOsi = (f: Frame, s: 'R' | 'L') => { const l = f.sk.legs[s]; const fx = l.toe[0] - l.heel[0], fz = l.toe[2] - l.heel[2]; const n = Math.hypot(fx, fz) || 1; const kx = l.knee[0] - l.heel[0], kz = l.knee[2] - l.heel[2]; return (s === 'R' ? 1 : -1) * ((fx * kz - fz * kx) / n); };
function zle(spec: FigureSpec): string[] {
  const o: string[] = [];
  for (const u of probkiU(loopSpan(spec))) { const f = frameAt(spec, u); for (const s of SIDES) { const zg = jointAngles(f.sk, s).knee; if (zg < 30) continue; const d = odOsi(f, s); if (Math.abs(d) > 4) o.push(`u=${u.toFixed(2)} ${s}: zgięcie ${zg.toFixed(0)}°, kolano ${d.toFixed(1)} cm od osi stopy`); } }
  return o;
}

describe('RK (KO-196, 06.12.2026): Sumo Deadlift (kettlebell) — kolana nad stopami przez cały ruch', () => {
  const spec = kontrolowanaSpec(KEY) as FigureSpec;
  test('poza poprawna: przy zgięciu ≥ 30° kolano ≤ 4 cm od osi stopy w obie strony (w dole i przy wstawaniu)', () => { expect(spec).toBeTruthy(); expect(zle(spec)).toEqual([]); });
  test('ruch obejmuje oba odcinki: dół (zgięcie ≥ 85°) i wstawanie (zgięcie 30–60°)', () => {
    const zg = probkiU(loopSpan(spec)).map(u => jointAngles(frameAt(spec, u).sk, 'R').knee);
    expect(Math.max(...zg)).toBeGreaterThanOrEqual(85); expect(zg.some(z => z >= 30 && z <= 60)).toBe(true);
  });
  test('styk z kettlebell: przenikanie ciężaru w ciało ≤ 0,3 cm (PROG_STYKU) w 21 kadrach', () => { expect(podsumujStyk(stykTora(KEY)).maxPrzenikanie).toBeLessThanOrEqual(PROG_STYKU.przenikanieCm); });
  test('miara potrafi paść: kolano przesunięte 6 cm do środka albo na zewnątrz w poprzek stopy łamie próg', () => {
    const f = frameAt(spec, 0); const l = f.sk.legs.R; const fx = l.toe[0] - l.heel[0], fz = l.toe[2] - l.heel[2]; const n = Math.hypot(fx, fz); const nrm = [-fz / n, fx / n]; /* prostopadła do osi stopy w poziomie, na zewnątrz dla R */
    for (const d of [-6, 6]) { const g = JSON.parse(JSON.stringify(f)) as Frame; g.sk.legs.R.knee = [l.knee[0] + nrm[0] * d, l.knee[1], l.knee[2] + nrm[1] * d]; expect(Math.abs(odOsi(g, 'R'))).toBeGreaterThan(4); }
  });
});

describe('RK (KO-196, 06.12.2026): kneeOutAt — kierunek kolana zależny od zgięcia (rigs/common.ts)', () => {
  const top = { deg: 70, k: [30, 95] as [number, number] };
  /** Kostka pod biodrem prawej nogi w odległości dającej zgięcie `zg` (prawo cosinusów). */
  const kostki = (zg: number) => { const d = Math.sqrt(BODY.thigh ** 2 + BODY.shank ** 2 - 2 * BODY.thigh * BODY.shank * Math.cos(((180 - zg) * Math.PI) / 180)); return { R: [0, 100 - d, BODY.hipHalf], L: [0, 100 - d, -BODY.hipHalf] } as Record<'R' | 'L', [number, number, number]>; };
  test('bez kneeOutTop zwraca stały kneeOut (inne ćwiczenia bez zmian), bez kneeOut — undefined', () => {
    expect(kneeOutAt({ kneeOut: 45 }, [0, 100, 0], 'R', kostki(60))).toBe(45); expect(kneeOutAt({}, [0, 100, 0], 'L', kostki(60))).toBeUndefined();
  });
  test('zgięcie ≥ 95° → kneeOut, ≤ 30° → deg, pośrodku liniowo (62,5° → 57,5°); obie strony tak samo', () => {
    for (const s of ['R', 'L'] as const) {
      expect(kneeOutAt({ kneeOut: 45, kneeOutTop: top }, [0, 100, 0], s, kostki(110))).toBeCloseTo(45, 6);
      expect(kneeOutAt({ kneeOut: 45, kneeOutTop: top }, [0, 100, 0], s, kostki(10))).toBeCloseTo(70, 6);
      expect(kneeOutAt({ kneeOut: 45, kneeOutTop: top }, [0, 100, 0], s, kostki(62.5))!).toBeCloseTo(57.5, 4);
    }
  });
});
