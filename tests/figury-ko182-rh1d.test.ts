/*
 * KO-188 / KO-190 (decyzja właściciela 06.12.2026: każdą pozycję „do sprawdzenia” z recenzji wzrokowej KO-182 rozstrzygamy przed recenzją RD), sesja RH1d:
 * Lower Back Curl (amplituda), Dumbbell Seated Box Jump (hantel przy klatce), Side-Lying Quad Stretch (widok). Werdykty: docs/research/figury-ko182-niepewne-rh1d.md.
 * Wynik badacza: docs/koordynacja/ko-182/pytania-rh1.md pkt 2–3 (gałąź koordynacja). Testy na punktach rysunku (frameAt — ten sam szkielet co aplikacja i strona).
 */
import * as fs from 'fs';
import * as path from 'path';
import { figureSpec, frameAt, viewsOf, type V3 } from '@/lib/figures/v2';

const US = Array.from({ length: 21 }, (_, i) => i / 20);
const kadr = (k: string, u: number) => frameAt(figureSpec(k)!, u).sk;
/** Pochylenie tułowia nad poziomem (stopnie) z odcinka miednica → środek barków, rzut na płaszczyznę strzałkową x–y. */
const unies = (sk: ReturnType<typeof kadr>) => Math.atan2(sk.shoulderC[1] - sk.pelvis[1], Math.abs(sk.shoulderC[0] - sk.pelvis[0])) * 180 / Math.PI;

describe('RH1d (06.12.2026): Lower Back Curl — tułów unosi się wyraźnie (KO-190, badacz pkt 2: „tak wysoko, jak się da”, bez forsowania przeprostu)', () => {
  test('w górze barki ≥ 12 cm wyżej niż na starcie, tułów 15–30° nad poziomem (przybliżenie rysunku, źródła nie podają liczby)', () => {
    const a = kadr('Lower Back Curl', 0), b = kadr('Lower Back Curl', 1);
    expect(b.shoulderC[1] - a.shoulderC[1]).toBeGreaterThanOrEqual(12);
    expect(unies(b)).toBeGreaterThanOrEqual(15); expect(unies(b)).toBeLessThanOrEqual(30);
  });
  test('biodra i nogi na podłodze w każdym kadrze (miednica na swoim promieniu ± 1 cm, kostki nie wyżej niż 12 cm); ręce wzdłuż boków — dłoń za barkiem (x dłoni < x barku), nie podpiera się z przodu', () => {
    for (const u of US) { const sk = kadr('Lower Back Curl', u);
      expect([u, Math.abs(sk.pelvis[1] - 9.5) <= 1]).toEqual([u, true]);
      expect([u, sk.legs.R.ankle[1] <= 12 && sk.legs.L.ankle[1] <= 12]).toEqual([u, true]);
      for (const s of ['R', 'L'] as const) expect([u, s, sk.arms[s].grip[0] < sk.shoulderC[0] - 20]).toEqual([u, s, true]); }
  });
  test('głowa w przedłużeniu tułowia w górze (pochylenie głowy względem tułowia ≤ 10°)', () => {
    const b = kadr('Lower Back Curl', 1); const t = unies(b);
    const g = Math.atan2(b.head[1] - b.neck[1], b.head[0] - b.neck[0]) * 180 / Math.PI; expect(Math.abs(g - t)).toBeLessThanOrEqual(10);
  });
});

describe('RH1d (06.12.2026): Dumbbell Seated Box Jump — jeden hantel oburącz przy klatce przez cały ruch, bez zamachu (KO-190, badacz pkt 3; nazwane uproszczenie)', () => {
  const POZA = () => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'lib/figures/v2/poses/plyo.json'), 'utf8')).cwiczenia['Dumbbell Seated Box Jump'];
  test('sprzęt: jeden hantel trzymany pionowo obiema dłońmi', () => {
    expect(POZA().sprzet.filter((s: { rodzaj: string }) => s.rodzaj === 'hantel')).toEqual([expect.objectContaining({ pionowo: true })]);
  });
  test('w każdym kadrze dłonie razem (≤ 13 cm), poniżej barków (8–35 cm) i przed klatką (≤ 30 cm od barków) — nigdy nad głową', () => {
    for (const u of US) { const sk = kadr('Dumbbell Seated Box Jump', u); const g = sk.arms.R.grip, h = sk.arms.L.grip, S = sk.shoulderC;
      expect([u, Math.hypot(g[0] - h[0], g[1] - h[1], g[2] - h[2]) <= 13]).toEqual([u, true]);
      const c = [(g[0] + h[0]) / 2, (g[1] + h[1]) / 2]; const d = Math.hypot(c[0] - S[0], c[1] - S[1]);
      expect([u, S[1] - c[1] >= 8 && S[1] - c[1] <= 35, d <= 30]).toEqual([u, true, true]); }
  });
});

describe('RH1d (06.12.2026): Side-Lying Quad Stretch — widok z góry (wada rzutu RH1c: zgięcie kolana wzdłuż osi kamery z boku)', () => {
  test('ćwiczenie ma widoki z boku i z góry; reszta rodziny mobility_floor tylko z boku', () => {
    expect(viewsOf('Side-Lying Quad Stretch', 'mobility_floor')).toEqual(['side', 'top']);
    expect(viewsOf('Supine Hamstring Stretch', 'mobility_floor')).toEqual(['side']);
  });
  test('z góry podudzie widać prawie w pełnej długości (rzut ≥ 95%), a ponad połowa goleni biegnie wzdłuż osi kamery z boku (|Δz| ≥ 50% długości) — dlatego widok z góry', () => {
    const sk = kadr('Side-Lying Quad Stretch', 1); const k = sk.legs.R.knee, a = sk.legs.R.ankle; const L = Math.hypot(a[0] - k[0], a[1] - k[1], a[2] - k[2]);
    expect(Math.hypot(a[0] - k[0], a[2] - k[2]) / L).toBeGreaterThanOrEqual(0.95); /* z góry: rzut na x–z */
    expect(Math.abs(a[2] - k[2]) / L).toBeGreaterThanOrEqual(0.5); /* z boku kamera patrzy wzdłuż z */
  });
});

describe('RH1d pkt 4 (06.12.2026, KO-190 c.d., badacz: docs/koordynacja/ko-182/pytania-rh1c.md): Clean and Press z podłogi, Thruster (hantle) chwyt neutralny', () => {
  test('Clean and Press u=0: sztanga na podłodze (talerze na ziemi: gryf na wysokości promienia talerza 22,5 ± 1,5 cm), gryf nad stopą przed przodostopiem (2–12 cm przed kostką; stopa od −6 do +19 cm, środek +6,5 — przybliżenie: bliżej goleń modelu wchodzi w gryf), biodra wyżej niż kolana', () => {
    const sk = kadr('Clean and Press', 0); const g = sk.arms.R.grip, a = sk.legs.R.ankle;
    expect(Math.abs(g[1] - 22.5)).toBeLessThanOrEqual(1.5);
    expect(g[0] - a[0]).toBeGreaterThanOrEqual(2); expect(g[0] - a[0]).toBeLessThanOrEqual(12);
    expect(sk.pelvis[1]).toBeGreaterThan(sk.legs.R.knee[1]);
  });
  test('Clean and Press: potem odbiór na barkach i wyciskanie — w u=1 dłonie nad głową (wyżej niż głowa o ≥ 15 cm)', () => {
    const sk = kadr('Clean and Press', 1); expect(sk.arms.R.grip[1] - sk.head[1]).toBeGreaterThanOrEqual(15);
  });
  test('Thruster (hantle): oś hantla przód–tył (chwyt neutralny, dłonie do siebie) w każdym kadrze — bez obrotu do nachwytu nad głową (uproszczenie: stała orientacja)', () => {
    for (const u of US) { const db = frameAt(figureSpec('Thruster (hantle)')!, u).props.filter(p => p.k === 'dumbbell') as unknown as { axis?: V3 }[];
      expect([u, db.length]).toEqual([u, 2]);
      for (const h of db) expect([u, !!h.axis && Math.abs(h.axis[2]) <= 0.2]).toEqual([u, true]); }
  });
});
