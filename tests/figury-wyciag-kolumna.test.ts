/*
 * KO-182 RF (03.12.2026, decyzja właściciela „1B”: naprawiamy wszystko z listy zbiorczej; znalezisko RW1 ŚREDNIA 70%):
 * Wide-Grip Pulldown Behind The Neck — kolumna wyciągu była rysowana ZA plecami ćwiczącego (sprzęt „wyciag” rysował kolumnę w x bloczka, bloczek x −38),
 * a linka szła skosem od tyłu do drążka. Naprawa (wariant A koordynatora): położenie kolumny (pole `kolumna`) oddzielone od położenia bloczka (x):
 * kolumna przed ćwiczącym, wysięgnik od kolumny do bloczka nad głową, linka z bloczka prawie pionowo do drążka.
 * Pozostałe ćwiczenia z wyciągiem (bez pola `kolumna`) — rekwizyt i rysunek bez zmian (pole opcjonalne, domyślnie kolumna = x bloczka).
 * Rodzaje (docs/20): logika (propsFrom, gearFieldIssues), ekran/rysunek (propShapes w 3 widokach), kolizje (equipColliders), dane (poza w pliku póz), regresja.
 * Progi (10 cm skosu linki, kolumna przed miednicą) to konwencja rysunku (uproszczenie ilustracyjne), nie twierdzenie merytoryczne.
 * Nie jest strażnikiem procesu — przypadek „gałąź z wcześniejszymi zmianami” (L-080) nie dotyczy.
 */
import { figureSpec, frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { propsFrom, gearFieldIssues } from '@/lib/figures/v2/gear';
import { propShapes, EQUIP } from '@/lib/figures/v2/draw';
import { equipColliders } from '@/lib/figures/v2/colliders';
import { towerShapes, TOWER_ARM_T } from '@/lib/figures/v2/drawTower';
import { probkiU } from '@/lib/figures/kontrolaAnatomii';
import type { Prop, View } from '@/lib/figures/v2/scene';
import type { V3 } from '@/lib/figures/v2/math';

const CW = 'Wide-Grip Pulldown Behind The Neck';
const spec = (k: string): FigureSpec => { const s = figureSpec(k); if (!s) throw new Error('brak figury v2: ' + k); return s; };
const G = { R: [20, 120, 20] as V3, L: [20, 120, -20] as V3 }; const A = { R: [30, 8, 10] as V3, L: [30, 8, -10] as V3 };
type Tower = Extract<Prop, { k: 'tower' }>; type Cable = Extract<Prop, { k: 'cable' }>;

describe(`${CW}: kolumna wyciągu przed ćwiczącym, linka pionowo nad drążkiem (KO-182 RF, 03.12.2026)`, () => {
  const s = spec(CW); const us = probkiU(loopSpan(s));
  test('w każdej próbce ruchu kolumna stoi przed miednicą (osoba patrzy w +x: stopy przed miednicą), a bloczek nad drążkiem — linka odchyla się od pionu ≤ 10 cm', () => {
    for (const u of us) {
      const f = frameAt(s, u); const t = f.props.find(p => p.k === 'tower') as Tower; const c = f.props.find(p => p.k === 'cable') as Cable;
      expect(f.sk.legs.R.ankle[0]).toBeGreaterThan(f.sk.pelvis[0]); /* kierunek patrzenia */
      expect(t.x).toBeGreaterThan(f.sk.pelvis[0] + 15);
      expect(Math.abs(c.from[0] - c.to[0])).toBeLessThanOrEqual(10);
      expect(t.wysiegnik?.x).toBe(c.from[0]); /* wysięgnik kończy się nad bloczkiem */
    }
  });
  test('rysunek: z boku i z góry widać wysięgnik od kolumny do bloczka; z przodu kolumna (wysięgnik biegnie w głąb)', () => {
    const f = frameAt(s, 0);
    for (const v of ['side', 'top'] as View[]) expect(propShapes(f.props, v).map(x => x.id)).toEqual(expect.arrayContaining(['tower', 'towerArm', 'pulley', 'cable']));
    expect(propShapes(f.props, 'front').map(x => x.id)).toEqual(expect.arrayContaining(['tower', 'pulley', 'cable']));
  });
});

describe('pole `kolumna` wyciągu: domyślnie kolumna = x bloczka, rekwizyt i rysunek bez zmian (KO-182 RF, 03.12.2026)', () => {
  test('bez pola: rekwizyt kolumny jak dotąd (bez wysięgnika); z polem różnym od x: kolumna w x = kolumna, wysięgnik do x bloczka na wysokości y', () => {
    expect(propsFrom([{ rodzaj: 'wyciag', x: 45, y: 220, h: 230 }], G, A)[0]).toEqual({ k: 'tower', x: 45, z: 0, h: 230, solid: true });
    expect(propsFrom([{ rodzaj: 'wyciag', x: 45, y: 220, h: 230, kolumna: 45 }], G, A)[0]).toEqual({ k: 'tower', x: 45, z: 0, h: 230, solid: true });
    const p = propsFrom([{ rodzaj: 'wyciag', x: 0, y: 220, h: 230, kolumna: 60 }], G, A);
    expect(p[0]).toEqual({ k: 'tower', x: 60, z: 0, h: 230, solid: true, wysiegnik: { x: 0, y: 220 } });
    expect((p[1] as Cable).from).toEqual([0, 220, 0]);
    const d = propsFrom([{ rodzaj: 'wyciag', x: 0, y: 220, dwa: true, kolumna: 60 }], G, A).filter(q => q.k === 'tower') as Tower[];
    expect(d.map(t => [t.x, t.wysiegnik?.x])).toEqual([[60, 0], [60, 0]]);
  });
  test('rysunek kolumny bez wysięgnika: te same kształty co przed zmianą (prostokąt kolumny w 3 widokach, bez towerArm)', () => {
    const W = EQUIP.towerW; const t: Prop = { k: 'tower', x: 45, z: 10, h: 230 };
    const r = (x0: number, y0: number, x1: number, y1: number) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    const exp = { side: r(45 - W / 2, 0, 45 + W / 2, 230), front: r(-10 - W / 2, 0, -10 + W / 2, 230), top: r(-10 - W / 2, -45 - W / 2, -10 + W / 2, -45 + W / 2) };
    for (const v of ['side', 'front', 'top'] as View[]) {
      const sh = propShapes([t], v); expect(sh).toHaveLength(1);
      expect(sh[0]).toEqual({ k: 'poly', pts: exp[v], fill: 'frame', a: 0.28, stroke: 'frame', w: 0.6, close: true, z: -1000 - 20, id: 'tower' });
    }
  });
  test('kolizje: kolumna w x kolumny, wysięgnik jako osobny graniastosłup tylko dla danych kontraktu (solid)', () => {
    const t: Prop = { k: 'tower', x: 60, z: 0, h: 230, solid: true, wysiegnik: { x: 0, y: 220 } };
    const c = equipColliders([t]); expect(c.map(x => x.id)).toEqual(['tower', 'towerArm']);
    expect(equipColliders([{ ...t, solid: undefined } as Prop])).toEqual([]);
  });
  test('walidacja pola: kolumna dalej niż 120 cm od bloczka albo wyżej położony bloczek niż kolumna — odrzucone', () => {
    expect(gearFieldIssues({ rodzaj: 'wyciag', x: 0, y: 220, h: 230, kolumna: 60 })).toEqual([]);
    expect(gearFieldIssues({ rodzaj: 'wyciag', x: 0, y: 220, h: 230, kolumna: 150 }).join(' ')).toMatch(/kolumna/);
    expect(gearFieldIssues({ rodzaj: 'hantel', kolumna: 10 }).join(' ')).toMatch(/kolumna/);
  });
});

describe('towerShapes (drawTower.ts, KO-182 RF 03.12.2026): wysięgnik od kolumny do bloczka', () => {
  test('z boku poziomy prostokąt od x bloczka do x kolumny na wysokości bloczka; z góry pas w osi z; z przodu tylko kolumna', () => {
    const W = 10; const t = W * TOWER_ARM_T; const pr = { k: 'tower' as const, x: 60, z: 0, h: 230, wysiegnik: { x: 0, y: 220 } };
    expect(towerShapes(pr, 'side', W)[1]).toMatchObject({ id: 'towerArm', pts: [[0, 220], [60, 220], [60, 220 + t], [0, 220 + t]] });
    expect(towerShapes(pr, 'top', W)[1]).toMatchObject({ id: 'towerArm', pts: [[-t / 2, -60], [t / 2, -60], [t / 2, -0], [-t / 2, -0]] });
    expect(towerShapes(pr, 'front', W).map(x => x.id)).toEqual(['tower']);
  });
});
