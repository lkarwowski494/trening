/*
 * Eksport danych biblioteki ćwiczeń dla strony (decyzja właściciela 26.10.2026; scripts/strona/eksport.mjs → repo `techniqueatlas`).
 * Rodzaje (docs/20): logika (slugi, zamienniki tym samym kodem co aplikacja), dane (komplet 709 ćwiczeń × 35 języków, spójność z runtime aplikacji), niezmienniki
 * (zero nazw źródeł i odwołań ogólnych, zero pól z pewnością/źródłami, deterministyczność), języki (nazwy jak exName, etykiety z t()), regresja (wersja i commit przypięte).
 */
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LANGS, LANG_NAME, applyLang, exName, tIn, type Lang } from '@/lib/i18n';
import { LIB, LIB_DISPLAY_NAME, libExercise } from '@/lib/seed';
import { CATALOG_REV, CATALOG } from '@/lib/catalog.generated';
import { CUE_DATA, cueDict } from '@/lib/cues';
import { cueSelection } from '@/lib/figures/v2/cueSets';
import { figureSpec as figureSpecAll, phasesFor, tempoFor, frameAt, loopOf, V2_WSTRZYMANE } from '@/lib/figures/v2/figure';
import { generalCuesReviewed } from '@/lib/cues';
import { errorsOf, legendOf } from '@/lib/figures/v2/ui';
import { isNiche, MUSCLES, REGION_MUSCLE } from '@/lib/seed';
import { PARTS, silhouetteSprite, SILHOUETTE_VARS, exerciseMapSets, shadeLevel } from '@/lib/musclemap';
import { FAMILIES } from '@/lib/figures/v2/families';
import { figurePalette, svgInner, shapesAt as appShapesAt, familyReviewed } from '@/lib/figures/v2';
import { oneWayAt, uAt as uAtApp } from '@/lib/figures/v2/anim';
import { light } from '@/lib/tokens';
import { similarity, SWAP_WEIGHTS, orderSwaps } from '@/lib/swapScore';
import { swapCandidates, SWAP_TOP } from '@/lib/swap';
import { getState } from '@/lib/store';
import { muscleRoleRows } from '@/lib/muscleRoles';
import { fresh } from './helpers';
import { SOURCE_NAME_PATTERNS, GENERIC_REFERENCE_PATTERNS } from '@/lib/sources';

const root = path.join(__dirname, '..');
/** Figura, którą eksport może narysować: jak w aplikacji (shownFigureSpec) przy zapisie recenzji z tego testu (wszystkie rodziny ready z aktualnymi skrótami) — bez rysunków wstrzymanych (V2_WSTRZYMANE, PR #84). */
/* r6-W2 A (05.11.2026): ćwiczenia w pętli jednokierunkowej wracają do eksportu (wpis figury niesie `loop`, fazy `untimed`); pomijanie W2-B zdjęte */
const figureSpec = (k: string) => Object.prototype.hasOwnProperty.call(V2_WSTRZYMANE, k) ? null : figureSpecAll(k);
const SEKCJE = ['setup', 'move', 'tips', 'mistakes'] as const;
const SCRIPT = path.join(root, 'scripts/strona/eksport.mjs');
/** Zapis recenzji dla eksportu w tym teście: wszystkie rodziny ready z aktualnymi skrótami (bramka 4, decyzja 9a 28.10.2026; sam warunek: tests/strona-eksport-recenzja.test.ts). */
let REC = '';
const run = (out: string, ...extra: string[]) => execFileSync('node', [SCRIPT, '--out', out, '--commit', 'abc1234def', '--recenzja', REC, ...extra], { encoding: 'utf8' });
type Ex = { niche: boolean; musclesApproximate: boolean; id: string; slug: string; name: string; group: string; equipment: string; metric: string; pattern: string; muscles: { main: string[]; aux: string[] }; regions: { id: string; load: number }[]; family: string;
  figure: null | { phases: { name: string; ms: number; untimed?: boolean }[]; errors: { id: string; text: string }[] }; cues: Cues; alternatives: string[]; requires: string[][] };
type Cues = { scope: string; ok?: string[]; mistakes?: string[]; setup?: string[]; move?: string[]; tips?: string[]; missing?: number };
type ExRoles = { roles: { id: string; text: string }[] };
type Out = { schema: string; app: { version: string; commit: string; catalogRev: string }; lang: string; meta: { exercises: number; cuesWithoutText: number }; labels: Record<string, Record<string, string>>; exercises: Ex[] };

/** Ćwiczenia z pozą w lib/figures/v2/poses/*.json (rodziny z danych, także pilotaż bez statusu ready): bez statusu ready eksport ich figur nie dołącza. */
const DANE_POZ = new Set<string>(fs.readdirSync(path.join(root, 'lib/figures/v2/poses')).filter(f => f.endsWith('.json')).flatMap(f => Object.keys(JSON.parse(fs.readFileSync(path.join(root, 'lib/figures/v2/poses', f), 'utf8')).cwiczenia)));
let dir = '', dir2 = '';
const data: Record<string, Out> = {};
beforeAll(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-')); dir2 = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-'));
  const sk = JSON.parse(execFileSync('node', [path.join(root, 'scripts/strona/recenzja-figur.mjs'), '--skroty'], { encoding: 'utf8' })) as { skroty: Record<string, string> };
  REC = path.join(dir, 'recenzja-test.json');
  fs.writeFileSync(REC, JSON.stringify({ v2: Object.fromEntries(Object.entries(sk.skroty).map(([f, sha]) => [f, { werdykt: 'wyswietlana', data: '2026-10-28', kto: 'fixture testu', sha, liczba: 1 }])) }));
  run(dir); run(dir2, '--langs', 'pl,en');
  for (const l of LANGS) data[l] = JSON.parse(fs.readFileSync(path.join(dir, `atlas-${l}.json`), 'utf8'));
}, 240000);
afterAll(() => { fs.rmSync(dir, { recursive: true, force: true }); fs.rmSync(dir2, { recursive: true, force: true }); });

describe('eksport dla strony: manifest i przypięcie do wersji', () => {
  test('manifest wymienia wszystkie 35 języków aplikacji i istniejące pliki', () => {
    const m = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
    expect(m.schema).toBe('techniqueatlas-eksport@1');
    expect(m.languages.map((x: { lang: string }) => x.lang)).toEqual([...LANGS]);
    expect(Object.fromEntries(m.languages.map((x: { lang: string; name: string }) => [x.lang, x.name]))).toEqual(LANG_NAME);
    expect(LANGS).toHaveLength(35);
    for (const x of m.languages) expect(fs.existsSync(path.join(dir, x.file))).toBe(true);
  });
  test('każdy plik ma wersję aplikacji z app.json, podany skrót commitu i rewizję katalogu', () => {
    const v = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8')).expo.version;
    for (const l of LANGS) expect([l, data[l].app, data[l].lang]).toEqual([l, { version: v, commit: 'abc1234def', catalogRev: CATALOG_REV }, l]);
  });
  test('deterministyczność: dwa przebiegi dają identyczne bajty (pl, en)', () => {
    for (const l of ['pl', 'en']) expect(fs.readFileSync(path.join(dir2, `atlas-${l}.json`), 'utf8')).toBe(fs.readFileSync(path.join(dir, `atlas-${l}.json`), 'utf8'));
  });
});

describe('eksport dla strony: komplet i spójność z runtime aplikacji (macierz: 708 ćwiczeń × 35 języków)', () => {
  test('każdy język ma wszystkie ćwiczenia biblioteki, w kolejności biblioteki, z polami wymaganymi', () => {
    for (const l of LANGS) {
      const d = data[l]; expect([l, d.exercises.map(e => e.id)]).toEqual([l, LIB.map(r => r[0])]);
      expect(d.meta.exercises).toBe(708);
      for (const e of d.exercises) {
        expect([l, e.id, typeof e.name === 'string' && e.name.length > 0]).toEqual([l, e.id, true]);
        for (const k of ['group', 'equipment', 'metric', 'pattern', 'family'] as const) expect([e.id, k, typeof e[k]]).toEqual([e.id, k, 'string']);
        expect(Array.isArray(e.requires)).toBe(true); expect(Array.isArray(e.alternatives)).toBe(true);
      }
    }
  });
  test('slugi: a–z 0–9 i „-”, unikalne, te same we wszystkich językach (adres strony nie zależy od języka)', () => {
    const base = data.en.exercises.map(e => e.slug);
    expect(new Set(base).size).toBe(708);
    for (const s of base) expect(s).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const l of LANGS) expect(data[l].exercises.map(e => e.slug)).toEqual(base);
    expect(data.en.exercises.find(e => e.id === 'Back Squat')!.slug).toBe('back-squat');
  });
  test('nazwy jak w aplikacji: pl — nazwa wyświetlana, inne języki — exName (angielska biblioteka)', () => {
    for (const l of LANGS) { applyLang(l); for (const r of LIB) { const shown = Object.prototype.hasOwnProperty.call(LIB_DISPLAY_NAME, r[0]) ? LIB_DISPLAY_NAME[r[0]] : r[0]; expect([l, r[0], data[l].exercises.find(e => e.id === r[0])!.name]).toEqual([l, r[0], exName({ name: shown, lib: true })]); } }
    applyLang('pl');
  });
  test('pola ćwiczenia zgodne z katalogiem i partiami aplikacji; obciążenia regionów tylko 0,25 / 0,5 / 1', () => {
    for (const r of LIB) {
      const e = data.en.exercises.find(x => x.id === r[0])!; const x = libExercise(r);
      expect([r[0], e.group, e.equipment, e.metric, e.pattern, e.muscles]).toEqual([r[0], x.group, x.equipment, x.metric, CATALOG[r[0]].pattern, { main: x.muscles, aux: x.secondaryMuscles }]);
      for (const g of e.regions) expect([0.25, 0.5, 1]).toContain(g.load);
    }
  });
  test('role mięśni (roles): [{id, text}] (id = klucz regionu jak regions[].id i labels.regions — kontrakt scripts/strona/kontrakt.json) jak sekcja „Co robią mięśnie” (muscleRoleRows), tylko role wyświetlane, w języku pliku; regiony ⊂ regions; niektóre ćwiczenia mają role, ćwiczenie bez roli ma []', () => {
    for (const l of ['pl', 'en', 'de'] as const) {
      applyLang(l); let z = 0, bez = 0;
      for (const r of LIB) {
        const e = (data[l].exercises.find(x => x.id === r[0]) as unknown as Ex & ExRoles);
        const oczekiwane = muscleRoleRows(libExercise(r)).filter(x => x.role).map(x => ({ id: x.region, text: x.role }));
        expect([l, r[0], e.roles]).toEqual([l, r[0], oczekiwane]);
        const regiony = new Set(e.regions.map(g => g.id)); for (const x of e.roles) { expect(Object.keys(x).sort()).toEqual(['id', 'text']); expect(regiony.has(x.id)).toBe(true); expect(x.id in data[l].labels.regions).toBe(true); expect(x.text.length).toBeGreaterThan(5); }
        if (e.roles.length) z++; else bez++;
      }
      expect(z).toBeGreaterThan(50); expect(bez).toBeGreaterThan(0);
    }
    applyLang('pl');
  });
  test('flagi z aplikacji: niszowe (isNiche) i „dobór mięśni: przybliżony” (legendOf) per ćwiczenie; etykiety rodzin figur w pl (jedyne, które aplikacja ma)', () => {
    for (const r of LIB) { const e = data.en.exercises.find(x => x.id === r[0])!; expect([r[0], e.niche, e.musclesApproximate]).toEqual([r[0], isNiche({ lib: true, libKey: r[0] }), !!legendOf(r[0])?.simplified]); }
    expect(data.pl.labels.families).toEqual(Object.fromEntries(FAMILIES.map(f => [f.id, f.label]))); expect(data.en.labels.families).toBeUndefined();
    for (const l of LANGS) expect([l, data[l].labels.ui.musclesApprox.length > 0]).toEqual([l, true]);
  });
  test('etykiety: grupy, partie, regiony, sprzęt, możliwości i fazy ruchu są w każdym języku (niepuste)', () => {
    for (const l of LANGS) for (const [sec, m] of Object.entries(data[l].labels)) { expect([l, sec, Object.keys(m).length > 0]).toEqual([l, sec, true]); for (const [k, v] of Object.entries(m)) expect([l, sec, k, v.length > 0]).toEqual([l, sec, k, true]); }
    expect(data.pl.labels.regions.chest).toBe('klatka');
  });
  test('etykiety sylwetki i pozycji statycznych (Przód, Tył, Pozycja wyjściowa, Pozycja końcowa) jak w aplikacji — te same klucze t()', () => {
    expect(data.pl.labels.ui).toMatchObject({ front: 'Przód', back: 'Tył', startPose: 'Pozycja wyjściowa', endPose: 'Pozycja końcowa' });
    expect(data.en.labels.ui).toMatchObject({ front: 'Front', back: 'Back', startPose: 'Starting position', endPose: 'End position' });
    for (const l of LANGS) { applyLang(l); expect([l, data[l].labels.ui]).toMatchObject([l, { front: tIn(l, 'Przód'), back: tIn(l, 'Tył'), startPose: tIn(l, 'Pozycja wyjściowa'), endPose: tIn(l, 'Pozycja końcowa') }]); }
  });
});

describe('eksport dla strony: wskazówki, figury i zamienniki', () => {
  test('tryb wskazówek jak w aplikacji: 102 własne, reszta ogólne albo brak; teksty z lib/cues w języku pliku', () => {
    for (const l of ['pl', 'en', 'de', 'ja']) {
      const own = data[l].exercises.filter(e => e.cues.scope === 'own'); expect(own).toHaveLength(Object.keys(CUE_DATA.exercises).length);
      /* tryb jak w aplikacji (components/ExerciseCues.tsx): własne tylko z lib/cues/data.json (karta ukryta po recenzji treści — brak), ogólne tylko z aktualną recenzją treści (lista general) i przy rysowanej figurze v2 */
      const appMode = (id: string) => { const m = cueSelection(id).mode; return m === 'own' ? (CUE_DATA.exercises[id] ? 'own' : 'none') : m === 'general' ? (generalCuesReviewed(id) && !!figureSpec(id) ? 'general' : 'none') : 'none'; };
      for (const e of data[l].exercises) expect([e.id, e.cues.scope]).toEqual([e.id, appMode(e.id)]);
    }
    const sq = data.en.exercises.find(e => e.id === 'Back Squat')!; const first = CUE_DATA.exercises['Back Squat'].setup[0].c;
    expect(sq.cues.setup![0]).toBe(cueDict('en')[first]);
    expect(data.pl.exercises.find(e => e.id === 'Back Squat')!.cues.setup![0]).toBe(cueDict('pl')[first]);
  });
  test('wskazówki bez tekstu (id czekające na przekład) są pomijane, nigdy nie trafiają jako surowe id; licznik w meta', () => {
    for (const l of ['pl', 'en']) { const miss = data[l].exercises.reduce((n, e) => n + ((e.cues as { missing?: number }).missing ?? 0), 0); expect(miss).toBe(data[l].meta.cuesWithoutText); }
    for (const l of ['pl', 'en']) { const all = data[l].exercises.flatMap(e => [...(e.cues.ok ?? []), ...(e.cues.mistakes ?? []), ...(e.cues.setup ?? [])]); for (const s of all) expect(s).not.toMatch(/^[a-z]+\.[A-Za-z.]+$/); expect(data[l].meta.cuesWithoutText).toBeGreaterThanOrEqual(0); }
  });
  test('figura w pliku języka: tylko ćwiczenia gotowych rodzin; fazy ruchu z czasami z aplikacji i przetłumaczonymi nazwami; błędy z tekstem wskazówki', () => {
    for (const l of ['pl', 'en', 'de']) {
      let n = 0;
      for (const e of data[l].exercises) {
        const spec = figureSpec(e.id);
        if (!spec) { expect([e.id, e.figure]).toEqual([e.id, null]); continue; } /* bez specyfikacji (rodzina bez statusu ready, także z pozą w poses/*.json): bez figury — bramka 4 */
        n++; expect(e.figure!.phases.map(p => p.ms)).toEqual(phasesFor(spec, tempoFor(spec)).map(p => p.ms));
        expect(e.figure!.phases.map(p => !!p.untimed)).toEqual(phasesFor(spec, tempoFor(spec)).map(p => !!p.untimed)); /* r6-W2 A (05.11.2026): znacznik „bez sekund” jak w aplikacji */
        for (const p of e.figure!.phases) expect(p.name.length).toBeGreaterThan(0);
        for (const x of e.figure!.errors) expect(x.text.length).toBeGreaterThan(0);
      }
      expect(n).toBe(528); /* 11.11.2026 (W-02, P1-CALF-1): 526 + 2 — Standing i Seated Calf Raise zdjęte z V2_WSTRZYMANE po recenzji recenzja w02-calf_raise-roznica-audytor-2026-11-11.md */ /* 10.11.2026 (scalenie partii 8 na scal/pociag-7): 502 + 24 partii 8 (15 core_standing + 8 sled_throw + 1 strongman) */ /* 10.11.2026 (scalenie partii 9 na scal/pociag-6): 470 + 8 leg_isolation + 24 lunge */ /* 10.11.2026 (partia 9): + 8 leg_isolation (8 z 14; 6 ćwiczeń bez pozy) + 24 lunge (wszystkie z danych) = 447; */ /* 10.11.2026 (scalenie partii 7 na scal/pociag-6): 442 + 21 core_floor + 7 glute_floor */ /* 10.11.2026 (partia 7, scalenie integracji 649b0504): 415 + 21 core_floor + 7 glute_floor; */ /* 10.11.2026 (partia 6, scalenie integracji): 415 → 442 — +27 plyo (wszystkie ćwiczenia pliku póz) */ /* 10.11.2026 (scalenie partii 5 na scal/pociag-5): 386 + 29 partii 5 (11 forearm, 7 carry, 3 core_hang, 1 kneeling_hinge, 7 rotator_cuff); */ /* 10.11.2026 (scalenie partii 2): 352 + 34 partii 2 (+ 18 pushup_plank − Plyo Push-Up wstrzymany, + 9 mobility_floor, + 8 mobility_stand); 10.11.2026 (scalenie partii 4 z partią 1): 333 + 19 partii 4 (5 dip − Triceps Dips (ławka) wstrzymane + 5 chest_press_machine + 4 cable_press + 3 back_extension + 3 thruster); poprzednio: 10.11.2026: 317 + 16 kb_ballistic (r4 wyswietlana, partia 1; 16 z 17). */ /* 10.11.2026 (scalenie z integracją): 292 + 25 partii 3 (pulldown, shrug, hip_abd_add, leg_machine — wpisy v2 po recenzjach niezależnych, 09.11.2026). 10.11.2026: 271 + 21 overhead_press (r3 wyswietlana, partia 1; 21 z 23). 10.11.2026 (scalenie z integracją): 253 + 9 cable_row (partia 2; 9 z 10, Sled Row bez pozy) + 9 hip_bridge (partia 2; 11 ćwiczeń, London Bridges bez rysunku, Machine Hip Thrust wstrzymany — V2_WSTRZYMANE); 10.11.2026: 236 + 17 chest_fly (r2 wyswietlana); 09.11.2026: 240 + 12 row (r3 wyswietlana) − 16 kb_ballistic (planned po r2 „do poprawy”); chest_fly i overhead_press planned po r1; 257 + 21 overhead_press (partia 1; 21 z 23 — Bradford Press i Handstand Push Up bez rysunku); 240 + 17 chest_fly (partia 1; 17 z 20 — Around The Worlds, Machine Pullover, Svend Press bez rysunku); 242 − 2 calf_raise wstrzymane (Standing i Seated Calf Raise w V2_WSTRZYMANE, decyzja koordynatora 09.11.2026, gałąź calf); 211 + 31 delt_raise (scalenie integracji); 195 + 16 kb_ballistic (partia 1, 16 z 17 — Kettlebell Pirate Ships bez rysunku); wcześniej tego dnia: 183 + 12 calf_raise (partia 1, linia 1.1; 12 z 13 — Smith Machine Reverse Calf Raise bez rysunku); poprzednio: 05.11.2026: 132 + 22 olympic + 29 triceps (podłączone i zrecenzowane niezależnie — r5); sam olympic: 154 = 132 + 22 z danych (24 pozy − Clean Shrug i Snatch Shrug wstrzymane do kart T2, V2_WSTRZYMANE; 19 jednokierunkowych wróciło do eksportu po r6-W2 A: strona gra pętlę jednokierunkową, 135 = 132 + 3 wahadła Clean Pull, Snatch Pull, Jerk Dip Squat przed W2-A); 132 = 87 rigów (squat, bench_press, hinge) + 11 ćwiczeń pull_up z danych + 34 curl z danych (podłączone 03.11.2026; do eksportu trafiają dopiero po recenzji niezależnej — sekcja v2 figury-recenzja.json, osobny strażnik skrótu); od scalenia 1.0.1 (31.10.2026) bez wstrzymanych — JM Press i Decline Close-Grip Bench To Skull Crusher po poprawce i recenzji */
    }
    expect(data.pl.exercises.find(e => e.id === 'Back Squat')!.figure!.phases[0].name).toBe('Opuszczanie');
    expect(data.en.exercises.find(e => e.id === 'Back Squat')!.figure!.phases[0].name).not.toBe('Opuszczanie');
  });
  test('MER-01 (11.11.2026): eksport strony — 7 wahadeł kb_ballistic bez sekund (każda faza poza „Pauza” ma `untimed`), Clean Pull z sekundami', () => {
    for (const l of ['pl', 'en']) {
      const ex = (id: string) => data[l].exercises.find(e => e.id === id)!;
      for (const k of ['Kettlebell Swing', 'One-Arm Kettlebell Swings', 'Kettlebell Clean', 'Double Kettlebell Clean', 'Dumbbell Clean', 'Kettlebell Sumo High Pull', 'Bottoms-Up Clean From The Hang Position']) {
        const ph = ex(k).figure!.phases; expect([k, ph.length]).toEqual([k, 4]);
        expect([l, k, ph.filter((p, i) => i % 2 === 0 && !p.untimed).length]).toEqual([l, k, 0]);
      }
      expect(ex('Clean Pull').figure!.phases.some(p => p.untimed)).toBe(false);
    }
  });
  test('r6-W2 A (05.11.2026): ćwiczenia w pętli jednokierunkowej mają figurę z `loop: jednokierunkowa` i jedną fazą bez sekund; wahadło (Clean Pull) ma `loop: wahadlo` i fazy z sekundami; negatyw: żadna figura nie jest pomijana z powodu trybu pętli', () => {
    const fig = JSON.parse(fs.readFileSync(path.join(dir, 'figury.json'), 'utf8')) as { figures: Record<string, { loop: string; lowerFirst: boolean }> };
    for (const l of ['pl', 'en']) {
      const ex = (id: string) => data[l].exercises.find(e => e.id === id)!;
      for (const k of ['Power Clean', 'Snatch Balance', 'Clean and Jerk', 'Block Power Snatch']) {
        expect(loopOf(figureSpecAll(k)!)).toBe('jednokierunkowa');
        const e = ex(k); expect([k, e.slug in fig.figures, fig.figures[e.slug]?.loop]).toEqual([k, true, 'jednokierunkowa']);
        expect([k, e.figure!.phases.length, e.figure!.phases[0].untimed]).toEqual([k, 1, true]); /* jedna faza „Podnoszenie” bez sekund */
        expect(e.figure!.phases[0].ms).toBe(phasesFor(figureSpecAll(k)!, tempoFor(figureSpecAll(k)!))[0].ms);
      }
      for (const k of ['Clean Pull', 'Jerk Dip Squat', 'Back Squat']) {
        expect(loopOf(figureSpecAll(k)!)).toBe('wahadlo');
        const e = ex(k); expect([k, fig.figures[e.slug]?.loop]).toEqual([k, 'wahadlo']);
        expect([k, e.figure!.phases.length > 1, e.figure!.phases.some(p => p.untimed)]).toEqual([k, true, false]);
      }
    }
    /* każda figura niesie tryb pętli zgodny z aplikacją; jednokierunkowych jest 19 (olympic) + pozostałe rodziny z trybem (plyo, rzuty) */
    const jedn = data.en.exercises.filter(e => { const s = figureSpec(e.id); return s && loopOf(s) === 'jednokierunkowa'; });
    expect(jedn.length).toBeGreaterThanOrEqual(19);
    for (const e of data.en.exercises) { const s = figureSpec(e.id); if (!s) continue; expect([e.id, fig.figures[e.slug]?.loop]).toEqual([e.id, loopOf(s)]); expect([e.id, e.slug in fig.figures]).toEqual([e.id, true]); }
    const olympic = data.en.exercises.filter(e => e.family === 'olympic' && figureSpec(e.id)); expect(olympic.length).toBe(22);
  });
  test('figury.json: wpis na slug ćwiczenia z figurą — 25 próbek klatek, kontrakt pozy, tempo i błędy jak w aplikacji; próbki = klatki rigu (zaokrąglone do 0,001 cm — zawias z prawie prostymi kolanami jest wrażliwy na zaokrąglenie)', () => {
    const fig = JSON.parse(fs.readFileSync(path.join(dir, 'figury.json'), 'utf8')) as { figures: Record<string, { frames: { pose: { pelvis: number[] }; props: unknown[] }[]; pose: { kontrakt: string }; tempo: unknown; errors: { id: string; cue: string; kind: string; frames?: unknown[]; tempo?: unknown }[]; views: string[]; family: string }> };
    const withFig = data.en.exercises.filter(e => figureSpec(e.id));
    const zDanych = data.en.exercises.filter(e => !figureSpec(e.id) && DANE_POZ.has(e.id));
    expect(Object.keys(fig.figures).sort()).toEqual(withFig.map(e => e.slug).sort()); expect(zDanych.length).toBeGreaterThan(0); /* pilotaż z poses/*.json bez statusu ready nie wchodzi do figur */
    for (const e of withFig) {
      const spec = figureSpec(e.id)!; const f = fig.figures[e.slug];
      expect([e.id, f.frames.length, f.pose.kontrakt, f.family, f.views]).toEqual([e.id, 25, expect.stringMatching(/^figury-v2\/poza@[12]$/), spec.family, spec.views]);
      expect(f.tempo).toEqual(tempoFor(spec));
      expect(f.errors.map(x => [x.id, x.cue])).toEqual(errorsOf(spec).map(x => [x.error, x.cue]));
      for (const x of f.errors) expect(x.kind === 'pose' ? x.frames!.length : x.tempo).toBeTruthy();
    }
    const sq = fig.figures['back-squat']; const rig = frameAt(figureSpecAll('Back Squat')!, 0.5);
    sq.frames[12].pose.pelvis.forEach((v, i) => expect(Math.abs(v - (rig.pose!.pelvis as number[])[i])).toBeLessThan(0.006));
  });
  test('zamienniki: do SWAP_TOP (3), istniejące slugi, nie to samo ćwiczenie, ta sama metryka; ranking = lib/swapScore (te same wagi co aplikacja)', () => {
    const bySlug = new Map(data.en.exercises.map(e => [e.slug, e]));
    for (const e of data.en.exercises) {
      expect(e.alternatives.length).toBeLessThanOrEqual(SWAP_TOP);
      for (const s of e.alternatives) { const b = bySlug.get(s)!; expect([e.id, s, !!b && b.id !== e.id && b.metric === e.metric]).toEqual([e.id, s, true]); }
    }
    const a = libExercise(LIB.find(r => r[0] === 'Back Squat')!);
    const scores = data.en.exercises.find(e => e.id === 'Back Squat')!.alternatives.map(s => { const b = LIB.find(r => r[0] === bySlug.get(s)!.id)!; return similarity(a, libExercise(b))!.score; });
    expect([...scores].sort((x, y) => y - x)).toEqual(scores);
    expect(SWAP_WEIGHTS.pattern).toBe(3);
  });
});

describe('eksport dla strony: pole `pelna` = standard 1 „Pełna karta” liczony tą samą funkcją co licznik pokrycia (decyzja właściciela 02.11.2026, S6/F-20, wariant A)', () => {
  /** Wynik `policz()` (scripts/pokrycie-katalogu.mjs) dla każdego ćwiczenia w osobnym procesie Node (moduł ES). */
  const licznik = JSON.parse(execFileSync('node', ['--input-type=module', '-e', `import { policz } from './scripts/pokrycie-katalogu.mjs'; process.stdout.write(JSON.stringify(Object.fromEntries(policz().cw.map(c => [c.key, c.pelna]))));`], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 24 })) as Record<string, boolean>;
  test('każde ćwiczenie eksportu ma boolowskie `pelna` równe wynikowi policz() (pl i en)', () => {
    for (const l of ['pl', 'en'] as const) {
      const ex = data[l].exercises as unknown as { id: string; family: string; pelna: unknown }[];
      expect(ex).toHaveLength(Object.keys(licznik).length);
      expect(ex.filter(e => typeof e.pelna !== 'boolean').map(e => e.id)).toEqual([]);
      /* 10.11.2026 (partia 5): licznik liczy w osobnym procesie z prawdziwą bramką 4 (figura tylko z rodziny w lib/figures/data.json), a eksport w tym teście symuluje zapis recenzji dla wszystkich rodzin ready — rodzina włączona, ale jeszcze niezrecenzowana (rotator_cuff) daje więc różnicę tylko w figurze; porównujemy rodziny z prawdziwą recenzją, a dla pozostałych pilnuje się tego samego warunku w tests/strona-eksport-recenzja.test.ts */
      expect(ex.filter(e => familyReviewed(e.family) && e.pelna !== licznik[e.id]).map(e => e.id)).toEqual([]);
    }
  });
  test('`pelna` nie zależy od języka pliku (35 języków, te same ćwiczenia spełniają standard)', () => {
    const baza = (data.pl.exercises as unknown as { id: string; pelna: boolean }[]).map(e => [e.id, e.pelna]);
    for (const l of LANGS) expect([l, (data[l].exercises as unknown as { id: string; pelna: boolean }[]).map(e => [e.id, e.pelna])]).toEqual([l, baza]);
  });
  test('są ćwiczenia z pełną kartą i bez niej (pole nie jest stałą)', () => {
    const v = Object.values(licznik); expect(v.some(Boolean)).toBe(true); expect(v.some(x => !x)).toBe(true);
  });
});

describe('eksport dla strony: kontrakt pól (scripts/strona/kontrakt.json) — to samo sprawdza strona na prawdziwym eksporcie (L-NNN: rozjazd ról id/region)', () => {
  const KONTRAKT = path.join(root, 'scripts/strona/kontrakt.json'), WALID = path.join(root, 'scripts/strona/kontrakt.mjs');
  /** Walidator w osobnym procesie Node (moduł ES — Jest go nie ładuje): wejście = lista plików albo wstrzyknięty obiekt; wynik = błędy per wejście. */
  const waliduj = (inputs: { label: string; file?: string; value?: unknown }[]): Record<string, string[]> => {
    const code = `import { waliduj } from ${JSON.stringify('file://' + WALID)}; import fs from 'node:fs';
      const schema = JSON.parse(fs.readFileSync(${JSON.stringify(KONTRAKT)}, 'utf8')).plik; const out = {};
      for (const i of JSON.parse(process.argv[1])) out[i.label] = waliduj(schema, i.file ? JSON.parse(fs.readFileSync(i.file, 'utf8')) : i.value);
      process.stdout.write(JSON.stringify(out));`;
    return JSON.parse(execFileSync('node', ['--input-type=module', '-e', code, JSON.stringify(inputs)], { encoding: 'utf8', maxBuffer: 1 << 26 }));
  };
  test('eksport kopiuje kontrakt do katalogu wyjściowego (strona czyta go z .cache/dane) i wskazuje go w manifeście', () => {
    expect(fs.readFileSync(path.join(dir, 'kontrakt.json'), 'utf8')).toBe(fs.readFileSync(KONTRAKT, 'utf8'));
    expect(fs.readFileSync(path.join(dir, 'kontrakt.mjs'), 'utf8')).toBe(fs.readFileSync(WALID, 'utf8'));
    expect(JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8')).contract).toEqual({ schema: 'kontrakt.json', validator: 'kontrakt.mjs' });
  });
  test('wszystkie 35 plików języków spełnia kontrakt (role: {id, text}; regions: {id, load}; id ∈ labels.regions)', () => {
    const r = waliduj(LANGS.map(l => ({ label: l, file: path.join(dir, `atlas-${l}.json`) })));
    expect(Object.fromEntries(Object.entries(r).map(([l, e]) => [l, e.slice(0, 3)]))).toEqual(Object.fromEntries(LANGS.map(l => [l, []])));
  });
  test('kontrakt odrzuca stary kształt ról {region, text}, nieznany region i brakujący tekst (odtworzenie błędu „undefined” na stronie)', () => {
    const ex = data.en.exercises.find(e => (e as unknown as ExRoles).roles.length > 0)! as unknown as Ex & ExRoles;
    const zmien = (roles: unknown) => ({ ...data.en, exercises: [{ ...ex, roles }] });
    const r = waliduj([
      { label: 'ok', value: zmien(ex.roles) },
      { label: 'region', value: zmien(ex.roles.map(x => ({ region: x.id, text: x.text }))) },
      { label: 'nieznany', value: zmien([{ id: 'nie-ma-takiego', text: 'Zdanie o roli.' }]) },
      { label: 'bez-tekstu', value: zmien([{ id: ex.roles[0].id }]) },
    ]);
    expect(r.ok).toEqual([]);
    for (const k of ['region', 'nieznany', 'bez-tekstu']) expect([k, r[k].length > 0]).toEqual([k, true]);
  });
});

describe('eksport dla strony: brak przekładu zdania = brak zdania, nigdy tekst angielski ani polski (K-13)', () => {
  /** Id zdań wskazówek ćwiczenia wg trybu (dokładnie te, które eksport próbuje wypisać). */
  const idsOf = (key: string): string[] => {
    const sel = cueSelection(key);
    /* bramka 4 (29.10.2026): jak w aplikacji — karta własna tylko z lib/cues/data.json, zestaw ogólny tylko z recenzją treści i przy eksportowanej figurze */
    if (sel.mode === 'own') return CUE_DATA.exercises[key] ? Object.values(CUE_DATA.exercises[key]).flatMap(refs => (refs as { c: string }[]).map(r => r.c)) : [];
    if (sel.mode === 'general' && !(generalCuesReviewed(key) && figureSpec(key))) return [];
    return [...sel.ok, ...sel.err];
  };
  /** Zdania P1 (02.11.2026) i P2 (03.11.2026) czekające na przekład na 33 języki poza PL i EN (workflow przeklad-tlumaczen.yml); po przekładzie wpisy znikają z zestawów. */
  const OCZEKUJE: string[] = ['2026-11-02-p1', '2026-11-03-p2', '2026-11-04-t1', '2026-11-04-t1b', '2026-11-08-a1', '2026-11-08-a2', '2026-11-09-a3', '2026-11-09-a4', '2026-11-09-b2', '2026-11-09-a4b'].flatMap(d => (JSON.parse(fs.readFileSync(path.join(__dirname, '..', `docs/lokalizacja/zestaw-przekladu-${d}-wskazowki.json`), 'utf8')).klucze as { id: string }[]).map(k => k.id));
  const BRAK = (l: Lang, id: string) => !Object.prototype.hasOwnProperty.call(cueDict(l), id);
  const manifest = () => JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8')) as { languages: { lang: string; missing: { cues: number; exercises: Record<string, number> } }[] };
  test('prawdziwy słownik: po przekładzie 52 zdań wersji 1.1 (ACG-003, 31.10.2026) żadnemu językowi nie brakuje zdania; en i pl mają komplet', () => {
    const en = Object.keys(cueDict('en')); expect(en).toHaveLength(779 + 8 + 24 + 8 + OCZEKUJE.length); /* 11.11.2026 (W-03, sesja T2): 778 → 779 — fidr.move przełożone w 33 językach (raport w03-fidr), zestaw w02 opróżniony i zdjęty z OCZEKUJE */ /* 09.11.2026 (P1 squat i hinge, scalenie): + 8 zdań P1 już przełożonych (zestaw P1 pusty); 09.11.2026 (A4b, scalenie): + 24 zdania A4b już przełożone w słowniku (zestaw A4b opróżniony; plik zestawu zostaje na liście z 0 kluczy); 09.11.2026 (B2 nogi, scalenie): + 8 zdań B2 już przełożonych w słowniku (zestaw B2 opróżniony); 09.11.2026: zestaw A4a przełożony i opróżniony, scalenie z integracją: 779 = 725 + 54 zdania A4a w słowniku; wcześniej: 09.11.2026 (A4a core): − 1 = vup.back usunięte (zestaw ogólny V-Up zastąpiony kartą własną), + 54 zdania A4a w zestawie oczekującym; 09.11.2026: zestawy A1–A3 przełożone i opróżnione (725 = 623 − 1 − 1 + 104 zdania A1–A3 w słowniku); wcześniej:  09.11.2026 (A3 przyciąganie): + 33 zdania A3 w zestawie oczekującym; 08.11.2026 (A2 nogi): − 1 = hack.setup usunięte (karta Hack Squat zastąpiona kartą z hack.setup2), + 33 zdania A2 w zestawie oczekującym;  623 = 577 + 46 zdań T1b (triceps, 05.11.2026; już przełożone, zestaw T1b pusty); 577 = 371 + 76 zdań P1 (G2 mobilność, 02.11.2026) + 79 zdań P2 (G3 moc, 03.11.2026) + 52 zdania T1 (delt_raise, 04.11.2026); 577 = 371+76+79+52 − 1 (ur.height zestawu ogólnego uprightRow usunięte 04.11.2026 po zastąpieniu kartami własnymi z urow.height); wszystkie już przełożone (zestawy P1, P2 i T1 puste od 04.11.2026); + zdania czekające na przekład: docs/lokalizacja/zestaw-przekladu-2026-11-0{2-p1,3-p2,4-t1}-wskazowki.json; 360 + 11 zdań z linii 1.0.1 (gcalf.*, pendlay.*, jm/dcgsk.elbows, rdl.mis.knees) — scalenie 31.10.2026 */
    expect(Object.keys(cueDict('pl')).filter(k => !(k in cueDict('en')))).toEqual([]);
    for (const l of ['de', 'ja', 'cs', 'es', 'zh-Hant'] as Lang[]) expect([l, en.filter(id => BRAK(l, id)).sort()]).toEqual([l, [...OCZEKUJE].sort()]); /* ACG-003, 31.10.2026: było 52; brakować mogą tylko zdania z zestawu oczekującego na przekład */
    for (const l of ['pl', 'en'] as Lang[]) expect([l, en.filter(id => BRAK(l, id)).length]).toEqual([l, 0]);
  });
  test.each(['de', 'ja', 'cs', 'es', 'pt-BR', 'es-419', 'zh-Hant', 'pl', 'en'] as Lang[])('język %s: liczba zdań ćwiczenia = id z przekładem w TYM języku; pominięte policzone w cues.missing; tekst zawsze z własnego słownika', l => {
    let sumMissing = 0, withMissing = 0;
    for (const e of data[l].exercises) {
      const ids = idsOf(e.id), exMissing = ids.filter(id => BRAK(l, id)).length, c = e.cues;
      const texts = c.scope === 'own' ? SEKCJE.flatMap(k => c[k] ?? []) : [...(c.ok ?? []), ...(c.mistakes ?? [])];
      expect([l, e.id, c.missing ?? 0]).toEqual([l, e.id, exMissing]);
      expect([l, e.id, texts.length]).toEqual([l, e.id, ids.length - exMissing]);
      expect([l, e.id, texts.sort()]).toEqual([l, e.id, ids.filter(id => !BRAK(l, id)).map(id => cueDict(l)[id]).sort()]);
      sumMissing += exMissing; if (exMissing) withMissing++;
    }
    expect(data[l].meta.cuesWithoutText).toBe(sumMissing);
    if (l === 'pl' || l === 'en') expect(sumMissing).toBe(0); else expect(withMissing).toBeGreaterThanOrEqual(0); /* K-13: bramka 4 (29.10.2026) — zdania 1.1 bez przekładu są w zestawach ogólnych bez recenzji treści albo przy ukrytych rodzinach, więc w eksporcie ich nie ma; licznik pilnuje reszty */
  });
  test('zdanie z przekładem trafia do pliku języka w tym języku, nigdy po angielsku (przykład: bw.squat w de, przełożone 31.10.2026 — ACG-003)', () => {
    const ang = cueDict('en')['bw.squat'], de = cueDict('de')['bw.squat']; expect(ang).toBeTruthy(); expect(BRAK('de', 'bw.squat')).toBe(false); expect(de).not.toBe(ang);
    for (const e of data.de.exercises.filter(x => idsOf(x.id).includes('bw.squat'))) { expect(e.cues.missing ?? 0).toBe(0); expect(JSON.stringify(e.cues)).not.toContain(JSON.stringify(ang).slice(1, -1)); }
  });
  test('manifest: per język licznik missing {cues, exercises: {slug → liczba}} zgodny z plikiem języka; pl i en: 0', () => {
    const m = manifest();
    for (const x of m.languages) {
      const d = data[x.lang as Lang]; const per = Object.fromEntries(d.exercises.filter(e => e.cues.missing).map(e => [e.slug, e.cues.missing]));
      expect([x.lang, x.missing]).toEqual([x.lang, { cues: d.meta.cuesWithoutText, exercises: per }]);
    }
    expect(m.languages.find(x => x.lang === 'en')!.missing).toEqual({ cues: 0, exercises: {} }); expect(m.languages.find(x => x.lang === 'pl')!.missing).toEqual({ cues: 0, exercises: {} });
    expect(m.languages.find(x => x.lang === 'de')!.missing.cues).toBe(data.de.meta.cuesWithoutText); /* bramka 4: bez zestawów bez recenzji liczba braków w eksporcie może być 0 */
  });
});

describe('eksport dla strony: zamienniki = ranking aplikacji (swapCandidates, profil nowego użytkownika)', () => {
  test.each(['pl', 'en', 'ja', 'de'])('język %s: pierwsze SWAP_TOP propozycji dla co 7. ćwiczenia biblioteki i dla ćwiczeń z figurą jest taka sama jak w arkuszu zamiany aplikacji', async l => {
    await fresh(undefined, l as never); const st = getState(); const slugOf = new Map(data.en.exercises.map(e => [e.id, e.slug])); const idOf = new Map(st.exercises.filter(e => e.libKey).map(e => [e.libKey!, e.id]));
    const slugById = new Map(st.exercises.filter(e => e.libKey).map(e => [e.id, slugOf.get(e.libKey!)!]));
    const keys = data.en.exercises.filter((e, i) => i % 7 === 0 || figureSpec(e.id)).map(e => e.id);
    for (const key of keys) {
      const app = swapCandidates(idOf.get(key)!, { showAll: true, inWorkout: new Set() }).slice(0, SWAP_TOP).map(c => slugById.get(c.exId));
      expect([l, key, data[l].exercises.find(e => e.id === key)!.alternatives]).toEqual([l, key, app]);
    }
  }, 120000);
});

describe('orderSwaps: kolejność propozycji zamiany (czysta funkcja współdzielona z aplikacją)', () => {
  const E = (name: string) => libExercise(LIB.find(r => r[0] === name)!);
  const get = (id: string) => E(id);
  const cmp = (x: string, y: string) => x.localeCompare(y);
  test('punkty wyżej; remis: ten sam sprzęt co oryginał, potem niszowe na końcu, na końcu nazwa — wynik niezależny od kolejności wejścia', () => {
    const a = E('Back Squat');
    const rows = [{ exId: 'Leg Press', score: 5, sessions: 0 }, { exId: 'Front Squat', score: 7, sessions: 0 }, { exId: 'Goblet Squat', score: 7, sessions: 0 }, { exId: 'Hack Squat', score: 7, sessions: 0 }];
    const out = orderSwaps([...rows], a, get, id => id, cmp).map(r => r.exId); expect(out[0]).toBe('Front Squat'); expect(out[3]).toBe('Leg Press'); expect(out.slice(0, 3).sort()).toEqual(['Front Squat', 'Goblet Squat', 'Hack Squat']);
    expect(orderSwaps([...rows].reverse(), a, get, id => id, cmp).map(r => r.exId)).toEqual(out);
    expect(orderSwaps([{ exId: 'Goblet Squat', score: 7, sessions: 2 }, { exId: 'Front Squat', score: 7, sessions: 0 }], E('Goblet Squat'), get, id => id, cmp)[0].exId).toBe('Goblet Squat');
  });
});

describe('eksport dla strony: niezmienniki anonimowości (jak tests/zrodla-wiedzy.test.ts)', () => {
  const NAME = new RegExp(`(?<![\\p{L}])(?:${SOURCE_NAME_PATTERNS.join('|')})`, 'u');
  const GENERIC = new RegExp(`(?<![\\p{L}])(?:${GENERIC_REFERENCE_PATTERNS.join('|')})`, 'iu');
  const strings = (o: unknown, out: string[] = []): string[] => { if (typeof o === 'string') out.push(o); else if (Array.isArray(o)) o.forEach(x => strings(x, out)); else if (o && typeof o === 'object') Object.values(o).forEach(x => strings(x, out)); return out; };
  test('żaden tekst w żadnym z 35 języków nie ma nazwy źródła; w pl i en także odwołań ogólnych', () => {
    for (const l of LANGS) { const bad = strings(data[l]).filter(s => NAME.test(s) || ((l === 'pl' || l === 'en') && GENERIC.test(s))); expect([l, bad.slice(0, 3)]).toEqual([l, []]); }
  });
  test('wzorce-zrodel.json (dla strażnika w repo strony) = lista z lib/sources.ts, a manifest wskazuje ten plik i figury.json', () => {
    const w = JSON.parse(fs.readFileSync(path.join(dir, 'wzorce-zrodel.json'), 'utf8')); expect(w.name).toEqual([...SOURCE_NAME_PATTERNS]); expect(w.generic).toEqual([...GENERIC_REFERENCE_PATTERNS]);
    const m = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8')); expect([m.patterns, m.figures]).toEqual(['wzorce-zrodel.json', 'figury.json']);
  });
  test('w danych nie ma pól ze źródłami ani pewnością (confidence, source, basis, zrodl, uproszczenie)', () => {
    const keys = (o: unknown, out = new Set<string>()): Set<string> => { if (Array.isArray(o)) o.forEach(x => keys(x, out)); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { out.add(k); keys(v, out); } return out; };
    expect([...keys(data.en)].filter(k => /^(confidence|sources?|basis|zrodla?|pewnosc|uproszczenie)$/i.test(k))).toEqual([]);
  });
  test('bramka eksportu: wstrzyknięta nazwa źródła (wszystkie języki) i odwołanie ogólne (pl, en) przerywają eksport; czysty tekst przechodzi', () => {
    const probe = `import { createExporter } from ${JSON.stringify('file://' + SCRIPT)}; const ex = createExporter({ commit: 'x' }); const r = [];
      for (const [l, name] of [['en', 'Method by Helms'], ['de', 'Nach ACSM 2026'], ['pl', 'Na podstawie badań'], ['en', 'Based on research'], ['ja', 'Dumbbell row'], ['de', 'Based on research']]) {
        try { ex.guard({ exercises: [{ name }] }, l); r.push('ok'); } catch { r.push('blad'); } }
      process.stdout.write(r.join(','));`;
    expect(execFileSync('node', ['--input-type=module', '-e', probe], { encoding: 'utf8' })).toBe('blad,blad,blad,blad,ok,ok');
  });
});

describe('silnik figur dla przeglądarki (scripts/strona/silnik-build.mjs)', () => {
  let eng = '';
  /** Silnik działa w osobnym procesie Node (moduły ES; Jest ich nie ładuje): żądania → wyniki JSON. */
  const engine = (reqs: { slug: string; u: number; view: string }[]): { inner: string[]; roles: string[]; varSkin: string } => {
    const code = `import * as E from ${JSON.stringify('file://' + path.join(eng, 'silnik/figura.js'))}; import fs from 'node:fs';
      const fig = JSON.parse(fs.readFileSync(${JSON.stringify(path.join(dir, 'figury.json'))}, 'utf8')).figures; const reqs = JSON.parse(process.argv[1]);
      process.stdout.write(JSON.stringify({ inner: reqs.map(r => E.innerAt(fig[r.slug].frames, r.u, r.view)), roles: E.ROLES, varSkin: E.VAR_PALETTE.skin }));`;
    return JSON.parse(execFileSync('node', ['--input-type=module', '-e', code, JSON.stringify(reqs)], { encoding: 'utf8', maxBuffer: 1 << 28 }));
  };
  beforeAll(() => {
    eng = fs.mkdtempSync(path.join(os.tmpdir(), 'silnik-'));
    execFileSync('node', [path.join(root, 'scripts/strona/silnik-build.mjs'), '--out', eng, '--commit', 'abc1234def'], { encoding: 'utf8' });
    fs.writeFileSync(path.join(eng, 'silnik/package.json'), '{"type":"module"}');
  }, 120000);
  afterAll(() => fs.rmSync(eng, { recursive: true, force: true }));
  test('MANIFEST przypina silnik do wersji i commitu; moduły ES mają importy z rozszerzeniem .js; nie ma w nim katalogu, rodzin ani rigów; rozmiar < 40 KB', () => {
    const m = JSON.parse(fs.readFileSync(path.join(eng, 'silnik/MANIFEST.json'), 'utf8'));
    expect(m.app.commit).toBe('abc1234def'); expect(m.files).toEqual(['anim.js', 'draw.js', 'drawTower.js', 'figura.js', 'math.js', 'render.js', 'scene.js', 'skeleton.js']);
    for (const f of m.files) { const src = fs.readFileSync(path.join(eng, 'silnik', f), 'utf8'); for (const im of src.matchAll(/from\s*"(\.[^"]+)"/g)) expect([f, im[1]]).toEqual([f, expect.stringMatching(/\.js$/)]); expect(src).not.toMatch(/catalog|families|CATALOG/); }
    expect(m.files.reduce((n: number, f: string) => n + fs.statSync(path.join(eng, 'silnik', f)).size, 0)).toBeLessThan(40000);
  });
  test('KO-187 (06.12.2026): każdy import względny modułu silnika wskazuje plik wysłany w MANIFEST — moduł dodany do draw.ts (drawTower.ts, KO-182 RF 03.12.2026) bez wpisu w MODULES psuł stronę (ERR_MODULE_NOT_FOUND)', () => {
    const m = JSON.parse(fs.readFileSync(path.join(eng, 'silnik/MANIFEST.json'), 'utf8'));
    const brak: string[] = [];
    for (const f of m.files) for (const im of fs.readFileSync(path.join(eng, 'silnik', f), 'utf8').matchAll(/from\s*"\.\/([^"]+)"/g)) if (!m.files.includes(im[1])) brak.push(`${f} → ${im[1]}`);
    expect(brak).toEqual([]);
  });
  test('role kolorów silnika = klucze figurePalette aplikacji; paleta zmiennych CSS', () => {
    const r = engine([]); expect([...r.roles].sort()).toEqual(Object.keys(figurePalette(light)).sort()); expect(r.varSkin).toBe('var(--f-skin)');
  });
  test('zero rozjazdu: rysunek z próbek w przeglądarkowym silniku = rysunek rigu w aplikacji (ten sam kod; odchylenie tylko od zaokrąglenia próbek) — wszystkie widoki, 5 ćwiczeń i 9 pozycji', () => {
    const pal = Object.fromEntries(Object.keys(figurePalette(light)).map(r => [r, `var(--f-${r})`])) as never;
    const keys = ['Back Squat', 'Bench Press (sztanga)', 'Deadlift (sztanga)', 'RDL (sztanga)', 'Goblet Squat'];
    const reqs: { slug: string; u: number; view: string; key: string }[] = [];
    for (const key of keys) for (const view of figureSpec(key)!.views) for (let i = 0; i <= 8; i++) reqs.push({ key, slug: data.en.exercises.find(e => e.id === key)!.slug, u: i / 8, view });
    const got = engine(reqs).inner;
    reqs.forEach((r, i) => {
      const b = svgInner(appShapesAt(figureSpec(r.key)!, r.u, r.view as never), pal).split('\n'); const nums = (x: string) => (x.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
      const lines = got[i].split('\n'); expect([r.key, r.view, r.u, lines.length]).toEqual([r.key, r.view, r.u, b.length]);
      /* kształty o prawie równej głębokości (z) mogą zamienić się kolejnością przez zaokrąglenie próbek — porównanie bez względu na pozycję w liście; tolerancja 0,3 cm: interpolacja liniowa między 25 próbkami przy nieliniowym ruchu rigu ławki (łokieć z łańcucha 3D) */
      const left = b.map(nums); const tag = (x: string) => x.replace(/[-\d.]+/g, '#');
      for (const l of lines) { const na = nums(l); const j = left.findIndex((nb, k) => nb.length === na.length && tag(b[k]) === tag(l) && Math.max(0, ...na.map((v, q) => Math.abs(v - nb[q]))) < 0.3); expect([r.key, r.view, r.u, l.slice(0, 40), j >= 0]).toEqual([r.key, r.view, r.u, l.slice(0, 40), true]); left.splice(j, 1); b.splice(j, 1); }
    });
  });
  test('r6-W2 A (05.11.2026): oneWayAt silnika strony = oneWayAt aplikacji (jedno źródło prawdy, próbki czasu co 50 ms przez 2 pętle); negatyw: nie jest wahadłem uAt (po końcu ruchu skok do 0, bez cofania)', () => {
    const code = `import * as E from ${JSON.stringify('file://' + path.join(eng, 'silnik/figura.js'))}; const o = []; for (let ms = -700; ms <= 2 * 2500 + 700; ms += 50) o.push([ms, E.oneWayAt(ms), E.uAt(ms, true, E.TEMPO)]); process.stdout.write(JSON.stringify(o));`;
    const rows = JSON.parse(execFileSync('node', ['--input-type=module', '-e', code], { encoding: 'utf8' })) as [number, number, number][];
    expect(rows.length).toBeGreaterThan(100);
    for (const [ms, w, p] of rows) { expect([ms, w]).toEqual([ms, oneWayAt(ms)]); expect([ms, p]).toEqual([ms, uAtApp(ms, true)]); }
    const lot = rows.filter(([ms]) => ms >= 0 && ms <= 2500);
    for (let i = 1; i < lot.length; i++) { const [ms, w] = lot[i]; if (ms < 2000) expect([ms, w >= lot[i - 1][1]]).toEqual([ms, true]); } /* w jednej pętli u nie maleje do końca ruchu (pętla jednokierunkowa trwa 2500 ms) */
    expect(rows.some(([, w, p]) => w !== p)).toBe(true); /* inna funkcja niż wahadło */
  });
});

describe('eksport dla strony: sylwetka mięśni przód/tył (sylwetka.json)', () => {
  type Sil = { schema: string; app: { commit: string }; sprite: string; vars: { body: string; part: string; muscle: string[] }; muscles: string[]; levels: Record<string, number[]> };
  let sil: Sil;
  beforeAll(() => { sil = JSON.parse(fs.readFileSync(path.join(dir, 'sylwetka.json'), 'utf8')); });
  test('manifest wskazuje plik; plik jest przypięty do commitu eksportu; kolejność partii = MUSCLES aplikacji, zmienne CSS po numerze partii', () => {
    expect(JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8')).silhouette).toBe('sylwetka.json');
    expect(sil.schema).toBe('techniqueatlas-eksport@1'); expect(sil.app.commit).toBe('abc1234def');
    expect(sil.muscles).toEqual([...MUSCLES]); expect(sil.vars.muscle).toEqual(MUSCLES.map((_, i) => `--mm-${i}`)); expect([sil.vars.body, sil.vars.part]).toEqual(['--mm-body', '--mm-part']);
  });
  test('arkusz: dwa widoki (front, back), kształty z PARTS (przód i tył osobno), wypełnienia tylko przez zmienne CSS (zero kolorów wpisanych), każda partia ma zmienną', () => {
    expect(sil.sprite).toBe(silhouetteSprite());
    const g = (id: string) => sil.sprite.match(new RegExp(`<g id="${id}">(.*?)</g>`, 's'))![1];
    for (const v of ['front', 'back'] as const) {
      const shapes = PARTS.filter(p => p.view === v).reduce((n, p) => n + p.shapes.length, 0);
      expect([v, (g(v).match(/<(?:ellipse|path) /g) ?? []).length]).toEqual([v, shapes]);
    }
    expect(sil.sprite).not.toMatch(/#[0-9A-Fa-f]{3,6}|rgb\(|fill="/);
    for (const m of MUSCLES) expect([m, sil.sprite.includes(`var(${SILHOUETTE_VARS.muscle(m)},var(--mm-part))`)]).toEqual([m, true]);
    expect(sil.sprite).toContain('var(--mm-body)');
  });
  test('stopnie: każde z 709 ćwiczeń ma 12 liczb 0–4; partie podświetlone = partie regionów z udziałem ≥ 0,5 (jak lista „główne / pomocnicze” na stronie); główna → 4, pomocnicza → 2; szyja poza mapą', () => {
    const slugs = data.en.exercises.map(e => e.slug); expect(Object.keys(sil.levels).sort()).toEqual([...slugs].sort());
    for (const e of data.en.exercises) {
      const lv = sil.levels[e.slug]; expect([e.id, lv.length]).toEqual([e.id, 12]);
      for (const v of lv) expect([0, 1, 2, 3, 4]).toContain(v);
      const sets = exerciseMapSets(e.regions.filter(r => r.load >= 0.5).map(r => ({ muscle: REGION_MUSCLE[r.id as keyof typeof REGION_MUSCLE], load: r.load })));
      const max = Math.max(0, ...Object.values(sets)); expect([e.id, lv]).toEqual([e.id, MUSCLES.map(m => shadeLevel(sets[m] ?? 0, max))]);
    }
    const sq = sil.levels['back-squat']; expect(sq[MUSCLES.indexOf('czworogłowe')]).toBe(4); expect(sq[MUSCLES.indexOf('klatka')]).toBe(0);
  });
  test('exerciseMapSets: największy udział regionów partii; szyja (bez partii) pomijana', () => {
    expect(exerciseMapSets([{ muscle: 'barki', load: 0.5 }, { muscle: 'barki', load: 1 }, { muscle: null, load: 1 }, { muscle: 'klatka', load: 0.5 }])).toEqual({ barki: 1, klatka: 0.5 });
  });
  test('deterministyczność: dwa przebiegi dają identyczne bajty', () => { expect(fs.readFileSync(path.join(dir2, 'sylwetka.json'), 'utf8')).toBe(fs.readFileSync(path.join(dir, 'sylwetka.json'), 'utf8')); });
});
