/*
 * Strażnik anatomii grafik ćwiczeń (KO-182; decyzja właściciela 03.12.2026: „A ale dla wszystkich ćwiczeń” — automatyczna kontrola geometrii + przegląd
 * wzrokowy; zgłoszenie z TestFlight: Hip Thrust — „ręce są wywinięte. Nie tylko tam.”). Kontrola: lib/figures/kontrolaAnatomii.ts (punkty rysunku,
 * każda próbka animacji co 5%, poza poprawna i pozy błędów). Każda grafika ćwiczenia (v2 z rodziny „ready” — także ukrytej do recenzji, wariant C KO-183
 * 03.12.2026 — bez V2_WSTRZYMANE; v1 bez v2) —
 * lista znalezisk ćwiczenia musi być równa wpisowi w tests/figury-anatomia-wyjatki.json (nowe znalezisko albo znikający wpis = przegląd i zmiana listy).
 * Raport: docs/research/figury-kontrola-anatomii-2026-12.md (node scripts/figures/kontrola-anatomii.mjs --raport).
 */
import * as fs from 'fs';
import * as path from 'path';
import { assignAll, figureWithheld, figureSpec, frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { resolveFigure, type FigDef } from '@/lib/figures/geom';
import { FIG_DATA } from '@/lib/figures';
import { CUE_DATA } from '@/lib/cues';
import {
  PROGI_ANATOMII, REGULY, bledyPozy, kontrolowanaSpec, idZnaleziska, kierunkiStawow, kontrolaKlatki, kontrolaV1, kontrolaV2, podpisGrafiki, probkiU, przeniesionyKierunek, zbiorczo, zgiecie, type Regula,
} from '@/lib/figures/kontrolaAnatomii';

type Wpis = { znaleziska: string[]; powod: string };
const WYJATKI: Record<string, Wpis> = JSON.parse(fs.readFileSync(path.join(__dirname, 'figury-anatomia-wyjatki.json'), 'utf8')).wyjatki;
const own = (o: object, k: string): boolean => Object.prototype.hasOwnProperty.call(o, k);

/** Znaleziska każdego ćwiczenia z grafiką (v2 objęta kontrolą — kontrolowanaSpec — albo v1 pokazywana zamiast niej — jak components/ExerciseCues.tsx). */
function wszystkie(): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const key of Object.keys(assignAll()).sort()) {
    const r = kontrolaV2(key);
    if (r) { out[key] = r.znaleziska.map(z => z.id); continue; }
    if (figureWithheld(key) || !own(CUE_DATA.exercises, key) || !own(FIG_DATA.exercises, key)) continue;
    const f = resolveFigure(FIG_DATA.exercises as Record<string, FigDef>, key); if (!f) continue;
    out[key] = zbiorczo(kontrolaV1(f)).map(z => z.id);
  }
  return out;
}
const WYNIK = wszystkie();

/* Przypadek kontrolny złego łokcia (KO-183, 03.12.2026, wariant A koordynatora): zamrożona poza Hip Thrust (sztanga) z c75b527e (rodzina hip_bridge, biegun łokcia
 * ku sufitowi) — tests/fixtures/hip-thrust-lokiec-odwrotny.json. Poza w katalogu jest naprawiona, więc kontrola nie może już opierać się na żywym katalogu. */
const KONTROLNY: FigureSpec = (() => {
  const base = figureSpec('Hip Thrust (sztanga)')!;
  const poza = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/hip-thrust-lokiec-odwrotny.json'), 'utf8')).poza;
  return { ...base, variant: { ...base.variant, data: poza } as FigureSpec['variant'] };
})();
/** Znaleziska figury ze specyfikacji (to samo, co kontrolaV2 dla klucza katalogu). */
function znaleziskaSpec(spec: FigureSpec): string[] {
  const all: Parameters<typeof zbiorczo>[0] = [];
  for (const e of [undefined, ...bledyPozy(spec)]) for (const u of probkiU(loopSpan(spec))) for (const z of kontrolaKlatki(frameAt(spec, u, e), u)) all.push(e ? { ...z, blad: e } : z);
  return zbiorczo(all).map(z => z.id);
}

describe('KO-182 (03.12.2026): kontrola anatomii wszystkich grafik', () => {
  it('przypadek kontrolny: Hip Thrust (sztanga) sprzed KO-183 (fixture) — łokcie wygięte w złą stronę (obie strony, poza poprawna i poza błędu)', () => {
    expect(znaleziskaSpec(KONTROLNY)).toEqual(expect.arrayContaining(['lokiec-kierunek/R', 'lokiec-kierunek/L', 'data:0:lokiec-kierunek/R', 'data:0:lokiec-kierunek/L']));
  });
  it('zdrowy przypadek: Biceps Curl (hantle) — bez znalezisk', () => {
    expect(WYNIK['Biceps Curl (hantle)']).toEqual([]);
  });
  it('sprawdza wszystkie grafiki (v2 — także rodzin ukrytych do recenzji, wariant C KO-183 03.12.2026 — i v1 bez v2)', () => {
    expect(Object.keys(WYNIK).length).toBeGreaterThan(500);
    expect(Object.keys(WYNIK).filter(k => !kontrolowanaSpec(k))).toEqual(['Calf Press (leg press)', 'Rowing Machine', 'Triceps Dips (ławka)']);
  });
  it('lista znalezisk każdego ćwiczenia = wpis w figury-anatomia-wyjatki.json (nowe znalezisko → przegląd; poprawione → usuń wpis)', () => {
    const nowe: string[] = [], znikniete: string[] = [];
    for (const [k, z] of Object.entries(WYNIK)) {
      const w = own(WYJATKI, k) ? WYJATKI[k].znaleziska : [];
      for (const id of z) if (!w.includes(id)) nowe.push(`${k}: ${id}`);
      for (const id of w) if (!z.includes(id)) znikniete.push(`${k}: ${id}`);
    }
    for (const k of Object.keys(WYJATKI)) if (!own(WYNIK, k)) znikniete.push(`${k}: ćwiczenie bez pokazywanej grafiki`);
    expect({ nowe, znikniete }).toEqual({ nowe: [], znikniete: [] });
  });
  it('reguły kontroli (a)–(e) mają opis', () => {
    expect(Object.keys(REGULY).sort()).toEqual(['biodro-zakres', 'chwyt', 'kolano-kierunek', 'kolano-zakres', 'kosc', 'lokiec-kierunek', 'lokiec-zakres', 'podloga', 'przenikanie', 'sprzet', 'zasieg']);
    for (const opis of Object.values(REGULY)) expect(opis).toMatch(/^\([a-e](–[a-e])?\) /);
  });
  it('każdy wyjątek ma powód i znane reguły', () => {
    for (const [k, w] of Object.entries(WYJATKI)) {
      expect(`${k}: ${w.powod}`).toMatch(/: .{5,}/);
      for (const id of w.znaleziska) expect(Object.keys(REGULY)).toContain(id.split(':').pop()!.split('/')[0]);
    }
  });
});

describe('KO-182: zasady kontroli (geometria)', () => {
  it('zgiecie: kierunek zgodny = 0°, przeciwny = 180°, prosty staw bez kierunku', () => {
    const z = zgiecie([0, 0, 0], [0, -10, 0], [5, -5, 0], [1, 0, 0]);
    expect(z.flex).toBeCloseTo(135, 3); expect(z.dev).toBeCloseTo(0, 3);
    expect(zgiecie([0, 0, 0], [0, -10, 0], [-5, -5, 0], [1, 0, 0]).dev).toBeCloseTo(180, 3);
    expect(Number.isNaN(zgiecie([0, 0, 0], [0, -10, 0], [0, -20, 0], [1, 0, 0]).dev)).toBe(true);
  });
  it('przeniesionyKierunek: ramię uniesione przodem o 90° → przód ramienia = góra; nad głową → tył (przedramię za głową)', () => {
    const v = przeniesionyKierunek([0, -1, 0], [1, 0, 0], [1, 0, 0], [0, 0, 1]); expect(v[1]).toBeCloseTo(1, 6);
    const w = przeniesionyKierunek([0, -1, 0], [0, 1, 0], [1, 0, 0], [0, 0, 1]); expect(w[0]).toBeCloseTo(-1, 6);
    expect(przeniesionyKierunek([0, -1, 0], [0, -1, 0], [1, 0, 0], [0, 0, 1])).toEqual([1, 0, 0]);
  });
  it('kierunkiStawow i kontrolaKlatki na klatce v2 Hip Thrust sprzed KO-183 (fixture): łokieć poza progiem, kolano w porządku', () => {
    const f = frameAt(KONTROLNY, 0.5);
    const d = kierunkiStawow(f.sk, 'R');
    expect(d.lokiec.dev).toBeGreaterThan(PROGI_ANATOMII.lokiecKierunek); expect(d.kolano.dev).toBeLessThan(PROGI_ANATOMII.kolanoKierunek);
    expect(kontrolaKlatki(f, 0.5).map(z => idZnaleziska(z))).toEqual(['lokiec-kierunek/R', 'lokiec-kierunek/L']);
  });
  it('podpis, próbki i pozy błędów: ta sama grafika = ten sam podpis; 21 próbek pętli co 5%', () => {
    const a = KONTROLNY;
    expect(podpisGrafiki(a)).toBe(podpisGrafiki(a)); expect(podpisGrafiki(a)).not.toBe(podpisGrafiki(figureSpec('Biceps Curl (hantle)')!));
    expect(probkiU()).toHaveLength(21); expect(probkiU(2)[20]).toBe(2);
    expect(bledyPozy(a).length).toBeGreaterThan(0);
  });
  it('zbiorczo: grupuje po regule i stronie, bierze najgorszą wartość', () => {
    const r: Regula = 'lokiec-kierunek';
    const z = zbiorczo([{ regula: r, strona: 'R', u: 0, wartosc: 20, opis: 'a' }, { regula: r, strona: 'R', u: 0.5, wartosc: 40, opis: 'b' }, { regula: r, strona: 'L', u: 0, wartosc: 5, opis: 'c', blad: 'data:0' }]);
    expect(z.map(x => [x.id, x.klatki.length, x.wartosc, x.opis])).toEqual([['data:0:lokiec-kierunek/L', 1, 5, 'c'], ['lokiec-kierunek/R', 2, 40, 'b']]);
  });
  it('v1: łokieć zgięty do tyłu (el ujemne) i przeprost kolana są oznaczane; poprawna figura nie', () => {
    const base = { t: 90, hip: 0, knee: 0, sh: 0, el: 0 };
    const fig = (el: number, knee: number) => resolveFigure({ X: { anchor: 'toe', frames: [{ n: 'start', p: base, why: [] }, { n: 'end', p: { ...base, el, knee }, why: [] }] } } as Record<string, FigDef>, 'X')!;
    expect(zbiorczo(kontrolaV1(fig(-40, 0))).map(z => z.id)).toEqual(['lokiec-kierunek/L', 'lokiec-kierunek/R']);
    expect(zbiorczo(kontrolaV1(fig(0, -30))).map(z => z.id)).toEqual(['kolano-kierunek/L', 'kolano-kierunek/R']);
    expect(kontrolaV1(fig(120, 30))).toEqual([]);
  });
});
