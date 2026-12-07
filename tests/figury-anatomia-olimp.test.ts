/*
 * KO-182 / KO-183 (decyzja właściciela 03.12.2026: „1B” — naprawiamy wszystko z listy zbiorczej kontroli anatomii grafik), sesja RE: rodzina olympic
 * (rwanie, zarzut, podrzut) i szablon „sztanga na plecach” w core_standing. Testy odtwarzają błąd z recenzji wzrokowej (docs/koordynacja/ko-182 na gałęzi
 * koordynacja) na punktach rysunku — ten sam szkielet, który rysuje aplikacja i strona (frameAt; poza poprawna i pozy błędu).
 */
import { frameAt, figureSpec, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { bledyPozy, kierunkiStawow, kontrolaKlatki, kontrolowanaSpec, probkiU, PROGI_ANATOMII } from '@/lib/figures/kontrolaAnatomii';
import { SIDES } from '@/lib/figures/v2/skeleton';
import { dot, sub } from '@/lib/figures/v2/math';

/** Gęste próbki (co 1/80 pętli) — błąd C&J siedział między klatkami kontroli co 5% (u = 0,225–0,35 i przenikanie w u = 0,525). */
const gesto = (spec: FigureSpec): number[] => probkiU(loopSpan(spec), 80);

/* 3. Clean and Jerk — przeprost łokcia w podciąganiu (RW2 75%: u ≈ 0,25–0,43 łokieć przed sztangą, 105° w złą stronę; zbiorczy WYSOKIE). Przyczyna: jedna
 *    interpolacja bieguna łokcia z „w dół” (koniec ciągu) do „przód i do środka” (przyjęcie na barki) przez prawie prostą rękę. */
describe('KO-182 (03.12.2026, „1B”): Clean and Jerk — łokcie w podciągnięciu wysoko i na boki, bez przeprostu', () => {
  const spec = kontrolowanaSpec('Clean and Jerk') as FigureSpec;
  test('każda próbka pętli (co 1/80, poza poprawna i pozy błędu): łokieć zgina się we właściwą stronę i nie przekracza zakresu', () => {
    expect(spec).toBeTruthy();
    const zle: string[] = [];
    for (const e of [undefined, ...bledyPozy(spec)]) for (const u of gesto(spec)) { const sk = frameAt(spec, u, e).sk; for (const s of SIDES) {
      const d = kierunkiStawow(sk, s).lokiec;
      if (d.flex > PROGI_ANATOMII.przeprost && d.dev > PROGI_ANATOMII.lokiecKierunek) zle.push(`${e ?? 'poprawna'} u=${u} ${s}: ${d.flex.toFixed(0)}° w złą stronę (odchylenie ${d.dev.toFixed(0)}°)`);
      if (d.flex > PROGI_ANATOMII.lokiecMax) zle.push(`${e ?? 'poprawna'} u=${u} ${s}: zgięcie ${d.flex.toFixed(0)}°`);
    } }
    expect(zle).toEqual([]);
  });
  test('każda próbka pętli (co 1/80): bez przenikania ciała i sprzętu oraz bez innych znalezisk kontroli anatomii', () => {
    const zle: string[] = [];
    for (const u of gesto(spec)) for (const z of kontrolaKlatki(frameAt(spec, u), u)) zle.push(`u=${u}: ${z.regula}${z.strona ?? ''} ${z.opis}`);
    expect(zle).toEqual([]);
  });
  test('podciągnięcie pod sztangę (zarzut, do najwyższego położenia łokcia — potem obrót łokci do przodu): gdy łokieć zgięty > 60° i gryf pod barkiem, łokieć jest nad gryfem i na zewnątrz od dłoni', () => {
    let sprawdzone = 0; const zle: string[] = []; let szczyt = -Infinity;
    for (const u of gesto(spec)) { const f = frameAt(spec, u); const y = f.sk.arms.R.elbow[1]; if (y < szczyt - 2) break; szczyt = Math.max(szczyt, y); for (const s of SIDES) {
      const A = f.sk.arms[s]; const d = kierunkiStawow(f.sk, s).lokiec; if (d.flex < 60 || A.grip[1] > A.shoulder[1] - 5) continue; sprawdzone++;
      const nazewnatrz = (A.elbow[2] - A.grip[2]) * (s === 'R' ? 1 : -1);
      if (A.elbow[1] < A.grip[1] || nazewnatrz < 0) zle.push(`u=${u} ${s}: łokieć ${(A.elbow[1] - A.grip[1]).toFixed(1)} cm nad gryfem, ${nazewnatrz.toFixed(1)} cm na zewnątrz`);
    } }
    expect(sprawdzone).toBeGreaterThan(0);
    expect(zle).toEqual([]);
  });
});

/* NISKIE z listy zbiorczej: olimpijskie 16–19° — w ciągu (ręce proste, ok. 18° zgięcia przy zasięgu 63,2 cm) łokieć wygięty do środka, przedramię ku tyłowi ramienia.
 *  Karta olympic.legsFirst: „ręce zostają proste”; łokcie skierowane na boki (biegun POLE_CIAG w scripts/figures/agent-pozy/olympic.mjs). */
const OLIMPIJSKIE_16_19 = ['Barbell Snatch', 'Block Clean', 'Block Power Clean', 'Block Power Snatch', 'Block Snatch', 'Hang Clean', 'Hang Snatch', 'Muscle Snatch', 'Power Snatch', 'Snatch Pull', 'Split Snatch'];
describe('KO-182 (03.12.2026, „1B”): rwanie i zarzut — w ciągu łokieć nie wygina się w złą stronę', () => {
  test.each(OLIMPIJSKIE_16_19)('%s: każda próbka (co 1/80, poza poprawna i pozy błędu) bez łokcia w złą stronę', (key) => {
    const spec = kontrolowanaSpec(key) as FigureSpec; expect(spec).toBeTruthy();
    const zle: string[] = [];
    for (const e of [undefined, ...bledyPozy(spec)]) for (const u of gesto(spec)) { const sk = frameAt(spec, u, e).sk; for (const s of SIDES) {
      const d = kierunkiStawow(sk, s).lokiec;
      if (d.flex > PROGI_ANATOMII.przeprost && d.dev > PROGI_ANATOMII.lokiecKierunek) zle.push(`${e ?? 'poprawna'} u=${u} ${s}: ${d.flex.toFixed(0)}° (odchylenie ${d.dev.toFixed(0)}°)`);
    } }
    expect(zle).toEqual([]);
  });
});

/* Seated Barbell Twist i Barbell Side Bend (core_standing) — ta sama kopia szablonu „sztanga na plecach” (±32 cm, biegun łokcia w świecie [−0,7, −1, 0,5]), którą RA
 * naprawiła w pozostałych rodzinach (helper chwytPlecy). Seated Barbell Twist nie ma grafiki v2 (WYJATKI generatora), Barbell Side Bend jest wstrzymana (V2_WSTRZYMANE)
 * — test sprawdza zapisane dane pozy, żeby po odblokowaniu nie wrócił stary układ rąk. */
describe('KO-182 (03.12.2026, „1B”): Barbell Side Bend — sztanga na plecach z szablonu wspólnego (łokcie w dół i w tył)', () => {
  test('gryf za barkami: łokieć nie wychodzi przed bark i zgina się we właściwą stronę; rozstaw dłoni jak w rigu przysiadu', () => {
    const spec = figureSpec('Barbell Side Bend') as FigureSpec; expect(spec).toBeTruthy();
    const { SQUAT } = jest.requireActual('@/lib/figures/v2/rigs/squat');
    let sprawdzone = 0; const zle: string[] = [];
    for (const u of probkiU(loopSpan(spec))) { const f = frameAt(spec, u); for (const s of SIDES) {
      const A = f.sk.arms[s]; if (dot(sub(A.grip, A.shoulder), f.sk.front) > -5) continue; sprawdzone++;
      const przod = dot(sub(A.elbow, A.shoulder), f.sk.front); const d = kierunkiStawow(f.sk, s).lokiec;
      if (przod > 0 || d.dev > PROGI_ANATOMII.lokiecKierunek) zle.push(`u=${u} ${s}: łokieć ${przod.toFixed(1)} cm przed barkiem, odchylenie ${d.dev.toFixed(0)}°`);
    } }
    expect(sprawdzone).toBeGreaterThan(0);
    expect(zle).toEqual([]);
    const k0 = (spec.variant as { data: { klatki: { rece: Record<'R' | 'L', { chwyt: number[] }> }[] } }).data.klatki[0];
    expect(k0.rece.R.chwyt[2] - k0.rece.L.chwyt[2]).toBeGreaterThan(2 * SQUAT.gripHalf.highBar - 4);
  });
});
