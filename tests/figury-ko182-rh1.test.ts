/*
 * KO-188 (decyzja właściciela 06.12.2026: każdą pozycję „do sprawdzenia” z recenzji wzrokowej KO-182 rozstrzygamy przed recenzją RD), sesja RH1:
 * nogi, maszyny, olimpijskie, plyo, rozciąganie. Werdykty i kadry: docs/research/figury-ko182-niepewne-rh1.md. Każdy test na punktach rysunku
 * (frameAt — ten sam szkielet, który rysuje aplikacja i strona) albo na danych sprzętu.
 */
import * as fs from 'fs';
import * as path from 'path';
import { frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { kierunkiStawow, kontrolowanaSpec, probkiU } from '@/lib/figures/kontrolaAnatomii';
import { SIDES } from '@/lib/figures/v2/skeleton';
import { BENCH_KAT, PROWADNICA_KAT, gearFieldIssues, type Gear } from '@/lib/figures/v2/gear';

const POZY_MASZYN = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'lib/figures/v2/poses/leg_machine.json'), 'utf8')).cwiczenia;
type Sprzet = { rodzaj: string; tryb?: string; punkt?: string; kat?: number };

/* 1. Reguła „kolano nad palcami” (RW1: Back Squat 50°, Goblet 38° — do sprawdzenia). Miara jak w teście sumo (tests/figury-anatomia-ramiona.test.ts, pkt 7):
 * rzut podudzia na podłogę względem linii stopy. Przegląd wzrokowy 06.12.2026: z przodu kolana nad stopami — grafiki poprawne; liczby RW1 nie odtwarzają się tą miarą. */
const PRZYSIADY = ['Back Squat', 'Band Squat', 'Barbell Hack Squat', 'Bodyweight Squat', 'Box Squat', 'Box Squat with Bands', 'Box Squat with Chains', 'Cable Squat',
  'Dip Belt Squat', 'Double Kettlebell Front Squat', 'Dumbbell Squat', 'Front Squat', 'Goblet Squat', 'Landmine Squat', 'One-Arm Overhead Kettlebell Squat', 'Overhead Squat',
  'Przysiad z pasem (linki)', 'Reverse Band Box Squat', 'Reverse Band Power Squat', 'Smith Machine Squat', 'Squat with Bands', 'Squat with Chains', 'Zercher Squat'];

describe('KO-188 (06.12.2026) RH1: przysiady — kolana w linii palców stóp (sq.kneesToes)', () => {
  test.each(PRZYSIADY)('%s: rzut podudzia ≤ 20° od linii stopy, gdy kolano zgięte > 30°', (key) => {
    const spec = kontrolowanaSpec(key) as FigureSpec; expect(spec).toBeTruthy(); const zle: string[] = [];
    for (const u of probkiU(loopSpan(spec))) { const f = frameAt(spec, u); for (const s of SIDES) {
      const L = f.sk.legs[s]; if (kierunkiStawow(f.sk, s).kolano.flex < 30) continue;
      const k = [L.knee[0] - L.ankle[0], L.knee[2] - L.ankle[2]], st = [L.toe[0] - L.heel[0], L.toe[2] - L.heel[2]];
      if (Math.hypot(k[0], k[1]) < 10) continue; /* podudzie prawie pionowe — kierunek rzutu nieokreślony */
      let kat = Math.abs(((Math.atan2(k[1], k[0]) - Math.atan2(st[1], st[0])) * 180) / Math.PI); if (kat > 180) kat = 360 - kat;
      if (kat > 20) zle.push(`u=${u} ${s}: ${kat.toFixed(0)}°`);
    } }
    expect(zle).toEqual([]);
  });
});

/* 2. Hack Squat, Lying Machine Squat (RW2 55%: „szyna maszyny ukośnie”). Ciało sunie po prostej równoległej do oparcia (karta hack.setup2: plecy na oparciu,
 * barki pod poduszkami), a sprzęt był dźwignią obrotową z osią przed figurą, zaczepioną w miednicy — ramię przecinało uda. Ma być prowadnica liniowa
 * (tryb „prosta”, gear.ts: „hack squat”) zaczepiona w barkach, równoległa do oparcia. Pendulum Squat zostaje dźwignią obrotową (wahadło). */
describe('KO-188 (06.12.2026) RH1: maszyny przysiadu z oparciem — prowadnica równoległa do oparcia, poduszki na barkach', () => {
  /* Hack Squat (sesja RH1b, 06.12.2026): oparcie 65° wymaga prowadnicy −65° — osobny zakres PROWADNICA_KAT (KO-189), ławki dalej w BENCH_KAT. */
  test.each(['Lying Machine Squat', 'Hack Squat'])('%s', (key) => {
    const sp: Sprzet[] = POZY_MASZYN[key].sprzet; const lawka = sp.find(g => g.rodzaj === 'lawka')!; const d = sp.find(g => g.rodzaj === 'dzwignia')!;
    expect([d.tryb, d.punkt]).toEqual(['prosta', 'barki']);
    const r = ((((d.kat ?? 0) + (lawka.kat ?? 0)) % 180) + 180) % 180; expect(Math.min(r, 180 - r)).toBeLessThanOrEqual(3); /* ta sama prosta co oparcie (kąt prowadnicy: PROWADNICA_KAT) */
  });
  /* KO-189 (koordynator 06.12.2026): prowadnica dźwigni ma własny zakres kąta; ławka i pozostałe rodzaje z polem kat bez zmian (rysunki bajtowo — tests/figures-v2-zgodnosc-wsteczna.test.ts). */
  test('RH1b: zakres kąta prowadnicy (PROWADNICA_KAT) osobno od ławki (BENCH_KAT bez zmian)', () => {
    expect(BENCH_KAT).toEqual({ min: -45, max: 90, flat: [-5, 5], incline: [10, 90], decline: [-45, -5] });
    expect(PROWADNICA_KAT).toEqual({ min: -90, max: 90 });
    const g = (x: Partial<Gear>): Gear => ({ rodzaj: 'dzwignia', ...x } as Gear);
    expect(gearFieldIssues(g({ tryb: 'prosta', punkt: 'barki', kat: -65, dlugosc: 29.5 }))).toEqual([]);
    expect(gearFieldIssues(g({ tryb: 'prosta', kat: -95, dlugosc: 29.5 })).join()).toMatch(/kąt prowadnicy/);
    expect(gearFieldIssues(g({ rodzaj: 'lawka', kat: -65 })).join()).toMatch(/kąt ławki/);
    expect(gearFieldIssues(g({ rodzaj: 'rzymska', kat: -65 })).join()).toMatch(/poza przedziałem 0–70°/); /* własne zakresy rodzajów z polem kat — szerszy schemat ich nie poszerza */
    expect(gearFieldIssues(g({ rodzaj: 'modlitewnik', kat: -50 })).join()).toMatch(/poza przedziałem 30–80°/);
  });
  test('Pendulum Squat: dźwignia obrotowa (wahadło) bez zmian', () => { expect(POZY_MASZYN['Pendulum Squat'].sprzet.find((g: Sprzet) => g.rodzaj === 'dzwignia').tryb).toBe('obrot'); });
  /* KO-190 (koordynator 06.12.2026, badacz: docs/koordynacja/ko-182/pytania-rh1.md pkt 1 — jedno źródło, dokument producenta): oś wahadła wysoko w górnej tylnej części ramy,
   * nad i za barkami/głową; ramię z jarzmem na barkach, tor łukiem. Sesja RH1b: oś nad głową i za nią w każdej klatce, mocowanie „barki”. */
  test('RH1b: Pendulum Squat — oś wahadła nad i za głową, ramię na barkach', () => {
    const d = POZY_MASZYN['Pendulum Squat'].sprzet.find((g: Sprzet) => g.rodzaj === 'dzwignia') as Sprzet & { x: number; y: number };
    expect([d.tryb, d.punkt]).toEqual(['obrot', 'barki']);
    const spec = kontrolowanaSpec('Pendulum Squat') as FigureSpec; const zle: string[] = [];
    for (const u of probkiU(loopSpan(spec))) { const f = frameAt(spec, u); if (!(d.y > f.sk.head[1] + 10 && d.x < f.sk.head[0] - 30)) zle.push(`u=${u}: oś (${d.x}, ${d.y}) nie nad i za głową (${f.sk.head[0].toFixed(1)}, ${f.sk.head[1].toFixed(1)})`); }
    expect(zle).toEqual([]);
  });
});

/* 4. Belt Squat Machine (RW2: brak pasa; RH1: dźwignia 33 cm z osią w powietrzu przed udami przecinała udo). Sesja RH1b 06.12.2026: pas na biodrach
 * (punkt „pas”) z łańcuchem wzdłuż prowadnicy w dół i w tył do obciążenia maszyny; żaden element sprzętu nie przecina uda w widoku z boku. */
describe('KO-188 (06.12.2026) RH1b: Belt Squat Machine — pas na biodrach z łańcuchem w dół, bez pręta przez udo', () => {
  const key = 'Belt Squat Machine'; const sp: Sprzet[] = POZY_MASZYN[key].sprzet;
  test('sprzęt: prowadnica z punktem „pas” (łańcuch), bez dźwigni obrotowej', () => {
    expect(sp.filter(g => g.rodzaj === 'dzwignia').map(g => [g.tryb, g.punkt])).toEqual([['prosta', 'pas']]);
  });
  test('łańcuch od pasa biegnie w dół (koniec niżej niż miednica) i nie przecina ud z boku (x–y)', () => {
    const spec = kontrolowanaSpec(key) as FigureSpec; const zle: string[] = [];
    const przec = (a: number[], b: number[], c: number[], d: number[]): boolean => { const o = (p: number[], q: number[], r: number[]) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
    for (const u of probkiU(loopSpan(spec))) { const f = frameAt(spec, u); const sl = f.props.find(p => p.k === 'slide') as Extract<typeof f.props[number], { k: 'slide' }> | undefined;
      if (!sl) { zle.push(`u=${u}: brak prowadnicy`); continue; }
      if (!(sl.from[1] < sl.to[1] - 20)) zle.push(`u=${u}: łańcuch nie idzie w dół`);
      for (const s of SIDES) { const L = f.sk.legs[s]; const kol = L.hip.map((v, i) => v + (L.knee[i] - v) * 0.3); /* odcinek uda bez części przy biodrze (pas na miednicy) */
        if (przec(sl.from, sl.to, kol, L.knee)) zle.push(`u=${u} ${s}: łańcuch przecina udo`); } }
    expect(zle).toEqual([]);
  });
});

/* 5. Siedzące wspięcia (RW2 50%: „stopa tylko palcami na krawędzi”; RH1: podwyższenia dotyka czubek buta, w dole pięta nie schodzi poniżej palców). Karta: calf.seatedEdge
 * (przednia część stóp na podwyższeniu, pięty poza krawędzią), calf.move (opuść pięty do rozciągnięcia). Sesja RH1b 06.12.2026: stopa (sztywna w modelu) obraca się wokół
 * podstawy palców na krawędzi, dopóki palce są wyżej niż pięta; w wspięciu stoi na palcach (bez stawu palców w modelu — uproszczenie). Podstawa palców = 73% długości stopy od pięty. */
const POZY_LYDEK = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'lib/figures/v2/poses/calf_raise.json'), 'utf8')).cwiczenia;
const SIEDZACE = ['Seated Calf Raise', 'Seated Calf Raise (hantle)', 'Barbell Seated Calf Raise', 'Dumbbell Seated One-Leg Calf Raise'];
describe('KO-188 (06.12.2026) RH1b: siedzące wspięcia — podstawa palców na podwyższeniu, w dole pięta poniżej (calf.seatedEdge, calf.move)', () => {
  test.each(SIEDZACE)('%s', (key) => {
    const spec = kontrolowanaSpec(key) as FigureSpec; expect(spec).toBeTruthy(); const box = POZY_LYDEK[key].sprzet.find((g: { rodzaj: string }) => g.rodzaj === 'skrzynia');
    const zle: string[] = []; const s = 'R';
    const L0 = frameAt(spec, 0).sk.legs[s]; const kula = (L: typeof L0) => [0, 1, 2].map(i => L.heel[i] + (L.toe[i] - L.heel[i]) * 0.73);
    const k0 = kula(L0);
    if (!(k0[0] >= box.x0 && Math.abs(k0[1] - box.top) <= 1)) zle.push(`u=0: podstawa palców (${k0[0].toFixed(1)}, ${k0[1].toFixed(1)}) nie leży na podwyższeniu (x0 ${box.x0}, wierzch ${box.top})`);
    if (!(L0.heel[0] < box.x0 && k0[1] - L0.heel[1] >= 5)) zle.push(`u=0: pięta ${(k0[1] - L0.heel[1]).toFixed(1)} cm poniżej podstawy palców (min. 5 — rozciągnięcie) albo nad podwyższeniem`);
    for (const u of probkiU(loopSpan(spec))) { const L = frameAt(spec, u).sk.legs[s]; const k = kula(L);
      if (L.toe[1] >= L.heel[1] && !(k[0] >= box.x0 && Math.abs(k[1] - box.top) <= 1)) zle.push(`u=${u}: palce wyżej niż pięta, a podstawa palców nie na podwyższeniu (${k[0].toFixed(1)}, ${k[1].toFixed(1)})`);
      if (L.toe[1] < L.heel[1] && !(L.toe[0] >= box.x0 && Math.abs(L.toe[1] - box.top) <= 1)) zle.push(`u=${u}: we wspięciu palce nie na podwyższeniu`); }
    expect(zle).toEqual([]);
  });
});

/* 10. Luka pokrycia RW2: ostatnia klatka u=1 widoku z przodu przy szerokich kadrach sztangi wychodziła poza stronę arkusza (rząd flex bez zawijania),
 * a nagłówek bez kodowania psuł „·” w podpisie. Arkusz: scripts/figures/kontrola-anatomii.mjs (arkuszV2, arkusze). */
describe('KO-188 (06.12.2026) RH1: arkusz kontroli anatomii pokazuje wszystkie 8 klatek', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'scripts/figures/kontrola-anatomii.mjs'), 'utf8');
  test('rząd klatek zawija się (flex-wrap), strona ma kodowanie utf-8', () => {
    expect(src).toMatch(/display:flex;flex-wrap:wrap;gap:6px/);
    expect(src).toMatch(/<meta charset="utf-8">/);
  });
});
