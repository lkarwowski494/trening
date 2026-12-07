/*
 * KO-188 (decyzja właściciela 06.12.2026: każdą pozycję „do sprawdzenia” z recenzji wzrokowej KO-182 rozstrzygamy przed recenzją RD), sesja RH1c:
 * regresje olimpijskie po RE (f1d5d97f) i pozycje nieobejrzane przez RH1. Werdykty i kadry: docs/research/figury-ko182-niepewne-rh1c.md.
 * Testy na punktach rysunku (frameAt — ten sam szkielet, który rysuje aplikacja i strona) albo na danych pozy.
 */
import * as fs from 'fs';
import * as path from 'path';
import { figureSpec, frameAt, jointAngles, measuredJoint } from '@/lib/figures/v2';

const POZY = (rodzina: string) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', `lib/figures/v2/poses/${rodzina}.json`), 'utf8')).cwiczenia;
const N = 24;
const zakres = (k: string, staw: 'knee' | 'hip') => { const s = figureSpec(k)!; const a = Array.from({ length: N + 1 }, (_, i) => jointAngles(frameAt(s, i / N).sk, 'R')[staw]); return Math.max(...a) - Math.min(...a); };

describe('RH1c (06.12.2026): regresje olympic po RE f1d5d97f', () => {
  test.each(['Clean Shrug', 'Snatch Shrug', 'Clean Pull', 'Snatch Pull'])('%s: klatka wyprostu ma uniesienie barków 0 i u ≥ 0,85 — wzruszenie barków tylko w ostatnim odcinku (biegun łokcia po wyproście bez zmiany)', k => {
    const kl = POZY('olympic')[k].klatki as { u: number; rece: { R: { uniesienieBarkow?: number; biegunLokcia?: number[] } } }[];
    const ost0 = [...kl].reverse().find(l => (l.rece.R.uniesienieBarkow ?? 0) === 0)!;
    expect(ost0.u).toBeGreaterThanOrEqual(0.85);
    expect(kl[kl.length - 1].rece.R.biegunLokcia).toEqual(ost0.rece.R.biegunLokcia);
  });
  test('Block Power Clean: zakres biodra wyraźnie większy niż kolana (≥ 2°), rysunek mierzy biodro; przyjęcie w płytkim przysiadzie (kolano 60–90° na końcu, karta olympic.powerMove)', () => {
    expect(zakres('Block Power Clean', 'hip') - zakres('Block Power Clean', 'knee')).toBeGreaterThanOrEqual(2);
    expect(measuredJoint(figureSpec('Block Power Clean')!)).toBe('hip');
    const k1 = jointAngles(frameAt(figureSpec('Block Power Clean')!, 1).sk, 'R').knee; expect(k1).toBeGreaterThanOrEqual(60); expect(k1).toBeLessThanOrEqual(90);
  });
  test('miara potrafi paść: Power Clean (pełna głębokość przyjęcia z ziemi) ma inny układ zakresów niż Block Power Clean — próg nie jest stały dla rodziny', () => {
    expect(zakres('Power Clean', 'hip') - zakres('Power Clean', 'knee')).toBeGreaterThan(2);
    expect(zakres('Block Clean', 'hip') - zakres('Block Clean', 'knee')).toBeLessThan(2);
  });
});

describe('RH1c (06.12.2026): NIE BŁĄD — strażniki tego, co widać na kadrze', () => {
  test('Side-Lying Quad Stretch: górne kolano zgięte ≥ 120° (pięta przy pośladku), dłoń przy stopie ≤ 5 cm, kolana razem (≤ 20 cm) — karta qSide/qPull', () => {
    const sk = frameAt(figureSpec('Side-Lying Quad Stretch')!, 1).sk;
    const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    expect(jointAngles(sk, 'R').knee).toBeGreaterThanOrEqual(120);
    expect(d(sk.arms.R.grip, sk.legs.R.ankle)).toBeLessThanOrEqual(5);
    expect(d(sk.legs.R.knee, sk.legs.L.knee)).toBeLessThanOrEqual(20);
  });
  test('Yoke Walk: talerz przy głowie to nazwane uproszczenie sprzętu (jarzmo rysowane jako sztanga) — wpis PRZYBLIZENIA zostaje', async () => {
    const src = fs.readFileSync(path.join(__dirname, '..', 'scripts/figures/agent-pozy/strongman.mjs'), 'utf8');
    expect(src).toMatch(/'Yoke Walk': 'uproszczenie sprzętu: jarzmo rysowane jako sztanga/);
  });
});
