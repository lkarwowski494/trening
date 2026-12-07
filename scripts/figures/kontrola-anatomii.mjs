// Kontrola anatomii wszystkich grafik ćwiczeń (KO-182, decyzja właściciela 03.12.2026, wariant A „dla wszystkich ćwiczeń”).
// Inwentarz (ćwiczenie → źródło grafiki → widoki → klatki; unikalna grafika raz), kontrola na punktach rysunku (lib/figures/kontrolaAnatomii.ts),
// arkusze PNG do przeglądu wzrokowego (8 klatek cyklu + ślad toru ciężaru, L-050) i raport.
// Użycie:
//   node scripts/figures/kontrola-anatomii.mjs --out <katalog>                 → <katalog>/kontrola.json (inwentarz + znaleziska)
//   node scripts/figures/kontrola-anatomii.mjs --out <katalog> --arkusze [--wszystkie]  → + PNG (domyślnie tylko grafiki ze znaleziskami; --wszystkie = każda unikalna)
//   node scripts/figures/kontrola-anatomii.mjs --raport                         → docs/research/figury-kontrola-anatomii-2026-12.md
// Arkusze nie trafiają do repozytorium (repo publiczne, rozmiar) — odtwarza je to polecenie. PNG wymaga playwright (jest w środowisku chmurowym).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { loadV2 } from './v2-build.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const flag = n => process.argv.includes('--' + n);

/** Silnik: v2 (loadV2) + geom.ts i kontrolaAnatomii.ts transpilowane obok (te same moduły, co w teście). */
export function loadKontrola(tmp) {
  const { v2, tokens } = loadV2(tmp);
  const ts = createRequire(path.join(root, 'x.js'))('typescript');
  for (const f of ['lib/figures/geom.ts', 'lib/figures/kontrolaAnatomii.ts']) {
    const js = ts.transpileModule(fs.readFileSync(path.join(root, f), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
    fs.writeFileSync(path.join(tmp, f.replace(/\.ts$/, '.js')), js);
  }
  const r = createRequire(path.join(tmp, 'x.js'));
  return { v2, tokens, K: r('./lib/figures/kontrolaAnatomii.js'), G: r('./lib/figures/geom.js') };
}

/** Inwentarz i znaleziska dla wszystkich ćwiczeń katalogu. */
export function kontrolaWszystkich({ v2, K, G }) {
  const fig = JSON.parse(fs.readFileSync(path.join(root, 'lib/figures/data.json'), 'utf8'));
  const cues = JSON.parse(fs.readFileSync(path.join(root, 'lib/cues/data.json'), 'utf8'));
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const grafiki = new Map(); const cwiczenia = {};
  for (const key of Object.keys(v2.assignAll()).sort()) {
    const r = K.kontrolaV2(key);
    if (r) {
      const s = r.spec; const data = 'data' in s.variant; const id = 'v2-' + r.podpis;
      const klatki = data ? s.variant.data.klatki.length : 'rig';
      cwiczenia[key] = { grafika: id, zrodlo: `v2 ${s.family} (${data ? 'dane pozy' : 'rig'})`, widoki: s.views, klatki, gdzie: 'aplikacja+strona' };
      if (!grafiki.has(id)) {
        /* strefa przeglądu: największe odchylenie kierunku łokcia i kolana w pozie poprawnej (także poniżej progu) */
        const mx = { lokiec: 0, kolano: 0 };
        for (const u of s.static ? [1] : K.probkiU(v2.loopSpan(s))) { const sk = v2.frameAt(s, u).sk; for (const sd of ['R', 'L']) { const d = K.kierunkiStawow(sk, sd);
          if (d.lokiec.flex > K.PROGI_ANATOMII.przeprost && d.lokiec.dev > mx.lokiec) mx.lokiec = d.lokiec.dev; if (d.kolano.flex > K.PROGI_ANATOMII.przeprost && d.kolano.dev > mx.kolano) mx.kolano = d.kolano.dev; } }
        cwiczenia[key].max = mx;
      }
      if (!grafiki.has(id)) grafiki.set(id, { id, wersja: 'v2', rodzina: s.family, zrodlo: cwiczenia[key].zrodlo, widoki: s.views, klatki, probki: s.static ? 1 : K.probkiU(v2.loopSpan(s)).length, statyczna: s.static, bledy: K.bledyPozy(s).length, cwiczenia: [], znaleziska: r.znaleziska, gdzie: 'aplikacja+strona', maxOdchylenie: cwiczenia[key].max });
      grafiki.get(id).cwiczenia.push(key); continue;
    }
    /* v1: tylko gdy aplikacja ją pokazuje (components/ExerciseCues.tsx: brak v2 i nie „wstrzymana”; figura z danymi i wskazówkami etapu 1) — strona v1 nie eksportuje */
    if (v2.figureWithheld(key) || !own(cues.exercises, key) || !own(fig.exercises, key)) continue;
    const f = G.resolveFigure(fig.exercises, key); if (!f) continue;
    const id = 'v1-' + key; const zn = K.zbiorczo(K.kontrolaV1(f));
    cwiczenia[key] = { grafika: id, zrodlo: 'v1 (lib/figures/data.json)', widoki: [f.view], klatki: f.frames.length, gdzie: 'aplikacja' };
    grafiki.set(id, { id, wersja: 'v1', rodzina: 'v1', zrodlo: cwiczenia[key].zrodlo, widoki: [f.view], klatki: f.frames.length, probki: (Math.max(2, f.frames.length) - 1) * K.probkiU().length, statyczna: f.frames.length < 2, bledy: 0, cwiczenia: [key], znaleziska: zn, gdzie: 'aplikacja' });
  }
  return { cwiczenia, grafiki: [...grafiki.values()] };
}

/** Arkusz grafiki v2: 8 klatek cyklu w każdym widoku z nałożonym śladem toru (trailFor), osobny wiersz dla pozy błędu ze znaleziskiem. */
function arkuszV2(v2, K, pal, g) {
  const spec = K.kontrolowanaSpec(g.cwiczenia[0]); /* także rodziny ukryte do recenzji (wariant C KO-183, 03.12.2026) */ const span = spec.static ? 0 : v2.loopSpan(spec);
  const us = spec.static ? [1] : Array.from({ length: 8 }, (_, i) => Math.round(span * i / 7 * 1000) / 1000);
  const bledy = [...new Set(g.znaleziska.filter(z => z.blad).map(z => z.blad))];
  const rows = [];
  for (const e of [undefined, ...bledy]) for (const view of spec.views) {
    const box = v2.boxFor(spec, view, e ? [e] : []); const trail = e ? [] : v2.trailFor(spec, view);
    const cells = (e && spec.static ? Array.from({ length: 8 }, (_, i) => i / 7) : us).map(u => `<div style="text-align:center;font:10px sans-serif">${v2.svgDocument([...v2.shapesAt(spec, u, view, false, e), ...trail], box, pal, 1)}<br>u=${u}</div>`);
    rows.push(`<div style="font:11px sans-serif;margin:4px 0 0">${view}${e ? ' — poza błędu ' + e : ''}</div><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end">${cells.join('')}</div>`);
  }
  return rows.join('');
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
async function arkusze(eng, wynik, out, wszystkie) {
  const { v2, K, tokens } = eng; const pal = v2.figurePalette(tokens.light);
  const lista = wynik.grafiki.filter(g => g.wersja === 'v2' && (wszystkie || g.znaleziska.length));
  const byFam = new Map(); for (const g of lista) { if (!byFam.has(g.rodzina)) byFam.set(g.rodzina, []); byFam.get(g.rodzina).push(g); }
  const pages = [];
  for (const [fam, gs] of byFam) {
    const html = `<html><head><meta charset="utf-8"></head><body style="margin:8px;background:${tokens.light.surface}">${gs.map(g => `<div style="border-bottom:1px solid #8886;padding:6px 0"><div style="font:bold 12px sans-serif">${esc(g.id)} · ${esc(g.cwiczenia.join(', '))}</div><div style="font:11px sans-serif;color:#a33">${esc(g.znaleziska.map(z => z.id + ': ' + z.opis).join(' · ') || 'bez znalezisk')}</div>${arkuszV2(v2, K, pal, g)}</div>`).join('')}</body></html>`;
    const f = path.join(out, `arkusz-${fam}.html`); fs.writeFileSync(f, html); pages.push(f);
  }
  try {
    const { chromium } = createRequire(import.meta.url)('playwright');
    const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1700, height: 800 } });
    for (const f of pages) { await p.goto('file://' + f); await p.screenshot({ path: f.replace(/\.html$/, '.png'), fullPage: true }); }
    await b.close(); console.log(`arkusze PNG: ${pages.length} (${lista.length} grafik) w ${out}`);
  } catch (e) { console.log('Bez PNG (brak playwright) — arkusze HTML w', out, e.message.split('\n')[0]); }
}

const f1 = x => (Math.round(x * 10) / 10).toLocaleString('pl-PL');
/** Ocena realności (CLAUDE.md, zasada 6): grafika jest publiczna (aplikacja i strona), więc znalezisko w pozie widocznej przy normalnym używaniu = realne. */
function ocena(z) {
  if (/kierunek/.test(z.regula) && z.wartosc <= 20) return 'brzegowe (przeprost ≤ 20°, do przeglądu)';
  return 'realne (do przeglądu wzrokowego)';
}
export function raport(eng, wynik) {
  const { K } = eng; const P = K.PROGI_ANATOMII; const G = wynik.grafiki; const zn = G.filter(g => g.znaleziska.length);
  const nC = Object.keys(wynik.cwiczenia).length; const v1 = G.filter(g => g.wersja === 'v1');
  const L = [];
  L.push('# Kontrola anatomii grafik ćwiczeń — grudzień 2026 (KO-182)', '',
    '> Wygenerowane: `node scripts/figures/kontrola-anatomii.mjs --raport` (nie edytować ręcznie). Pierwszy przebieg (03.12.2026): kod figur z `integracja-1-1` (02ad5ee) = wydanie 1.1.1 (tag `v1.1.1-b1042`, d9382db), przypięte też na stronie z ćwiczeniami.', '',
    'Bieżący stan: po naprawach KO-183 (gałąź `figury/anatomia-scalenie`, 06.12.2026) — rodziny ze zmienionymi pozami czekają na recenzję niezależną (bramka 4).', '',
    '## Decyzja i zakres', '',
    '- Decyzja właściciela KO-182 (03.12.2026): wariant A (automatyczna kontrola geometrii + przegląd wzrokowy) dla wszystkich ćwiczeń z grafiką; powód — zgłoszenie z TestFlight o wywiniętych rękach w Hip Thrust, także w innych ćwiczeniach. Zakres napraw: KO-183 (wszystko z listy zbiorczej).',
    '- Zakres: każda grafika, którą pokazuje aplikacja (figura v2 z rodziny `ready` z aktualną recenzją, bez `V2_WSTRZYMANE`; figura v1 tylko tam, gdzie nie ma v2) i strona z ćwiczeniami (eksport strony = te same rodziny v2 co aplikacja, sprawdzone `scripts/strona/recenzja-figur.mjs --skroty`: 40 = 40; v1 strona nie eksportuje). Od wariantu C (KO-183, 03.12.2026) kontrola obejmuje też figury v2 rodzin ukrytych do recenzji (`kontrolowanaSpec`) — inaczej poprawione grafiki nie byłyby sprawdzane.',
    '- Naprawy (KO-183) wykonane osobnymi zleceniami; znaleziska uznane w przeglądzie wzrokowym za fałszywe alarmy zostają jako wyjątki z powodem (`tests/figury-anatomia-wyjatki.json`).', '',
    '## Jak działa kontrola', '',
    '- Na **gotowych punktach rysunku** (szkielet v2 po IK, punkty v1 po kinematyce), nie na liczbach pozy; w każdej próbce animacji co 5% pętli (z interpolacją), dla pozy poprawnej i każdej pozy błędu.',
    `- (a) kierunek zgięcia łokcia i kolana względem przodu ciała w tej klatce. Rotacja ramienia/uda nie wynika z punktów, więc kierunek anatomiczny ma dwa przybliżenia (przód tułowia przeniesiony obrotem segmentu i rzutowany na płaszczyznę prostopadłą do segmentu); znalezisko, gdy **oba** wskazują złą stronę o więcej niż ${P.lokiecKierunek}° (łokieć) / ${P.kolanoKierunek}° (kolano), przy zgięciu > ${P.przeprost}°.`,
    `- (b) zakres: przeprost > ${P.przeprost}° (zgięcie w złą stronę), zgięcie łokcia > ${P.lokiecMax}°, kolana > ${P.kolanoMax}°, biodra > ${P.biodroMax}°.`,
    '- (c–e) przenikanie ciała i sprzętu, podłoga, dłonie na chwycie, stałe długości kości, zasięg — istniejące sprawdzenie klatki v2 (`checkFrame`, lib/figures/v2/colliders.ts) uruchomione w każdej próbce (dotąd walidator danych sprawdzał je w siatce faz, rigi w testach rodzin).',
    `- Progi: \`PROGI_ANATOMII\` w lib/figures/kontrolaAnatomii.ts — **konwencja** (uproszczenie ilustracyjne), z odwołaniem do zakresów v2 (lib/figures/data.json \`rom\`, \`CONTRACT\` w lib/figures/v2/contract.ts). Rozkład odchyleń łokcia jest ciągły (brak naturalnej przerwy między pozami poprawnymi a wygiętymi), dlatego automat oznacza tylko wyraźne przypadki, a strefę ${P.lokiecKierunek - 20}–${P.lokiecKierunek}° wypisuje niżej do przeglądu wzrokowego.`,
    '- Przypadki kontrolne (test `tests/figury-anatomia.test.ts`): Hip Thrust (sztanga) — oznaczony (łokcie); Biceps Curl (hantle) — bez znalezisk.', '',
    '## Inwentarz', '',
    `- Ćwiczenia z grafiką: **${nC}** (v2: ${nC - v1.length}, v1: ${v1.length}); unikalne grafiki: **${G.length}** (v2: ${G.length - v1.length}, v1: ${v1.length}); próbek sprawdzonych: ${G.reduce((a, g) => a + g.probki * (1 + g.bledy), 0)}.`,
    `- Grafiki ze znaleziskami: **${zn.length}** (ćwiczeń: ${zn.reduce((a, g) => a + g.cwiczenia.length, 0)}).`, '',
    '| Źródło | Unikalne grafiki | Ćwiczenia | Ze znaleziskami |', '|---|---:|---:|---:|');
  const fams = [...new Set(G.map(g => g.rodzina))].sort();
  for (const f of fams) { const gs = G.filter(g => g.rodzina === f); L.push(`| ${f === 'v1' ? 'v1 (data.json)' : 'v2 ' + f} | ${gs.length} | ${gs.reduce((a, g) => a + g.cwiczenia.length, 0)} | ${gs.filter(g => g.znaleziska.length).length} |`); }
  L.push('', '## Znaleziska', '', 'Gdzie widać: v2 — aplikacja i strona (oba), v1 — tylko aplikacja. Klatki = liczba próbek pętli z tym znaleziskiem (z ' + '21 na pętlę wahadła, 42 na cykl z lustrem). Poza = poprawna albo poza błędu (`data:N` = N-ty błąd z danych, nazwa = błąd rigu).', '',
    '| Grafika | Ćwiczenia | Poza | Reguła | Klatki | Wartość | Opis | Ocena | Gdzie |', '|---|---|---|---|---:|---:|---|---|---|');
  for (const g of zn) for (const z of g.znaleziska) L.push(`| ${g.id} | ${g.cwiczenia.join(', ')} | ${z.blad ?? 'poprawna'} | ${z.regula}${z.strona ? '/' + z.strona : ''} | ${z.klatki.length} | ${f1(z.wartosc)}° | ${z.opis.replace(/\|/g, '/')} | ${ocena(z)} | ${g.gdzie === 'aplikacja' ? 'aplikacja' : 'oba'} |`);
  const strefa = G.filter(g => g.maxOdchylenie && !g.znaleziska.some(z => /kierunek/.test(z.regula)) && (g.maxOdchylenie.lokiec > P.lokiecKierunek - 20 || g.maxOdchylenie.kolano > P.kolanoKierunek - 20));
  L.push('', `## Strefa przeglądu wzrokowego (poniżej progu automatu: łokieć > ${P.lokiecKierunek - 20}°, kolano > ${P.kolanoKierunek - 20}°)`, '', 'Nie są znaleziskami strażnika; przegląd wzrokowy arkuszy rozstrzyga, czy to realna rotacja w stawie, czy wygięcie.', '',
    '| Grafika | Ćwiczenia | Odchylenie łokcia | Odchylenie kolana |', '|---|---|---:|---:|');
  for (const g of strefa.sort((a, b) => Math.max(b.maxOdchylenie.lokiec, b.maxOdchylenie.kolano) - Math.max(a.maxOdchylenie.lokiec, a.maxOdchylenie.kolano))) L.push(`| ${g.id} | ${g.cwiczenia.join(', ')} | ${Math.round(g.maxOdchylenie.lokiec)}° | ${Math.round(g.maxOdchylenie.kolano)}° |`);
  L.push('', '## Arkusze do przeglądu', '', '- Nie są w repozytorium (repo publiczne, rozmiar). Odtworzenie: `node scripts/figures/kontrola-anatomii.mjs --out <katalog> --arkusze` (grafiki ze znaleziskami; `--wszystkie` — każda unikalna grafika). Arkusz rodziny: 8 klatek cyklu w każdym widoku z nałożonym śladem toru (L-050) i osobny wiersz dla pozy błędu ze znaleziskiem; `kontrola.json` — pełny inwentarz (ćwiczenie → grafika → źródło → widoki → klatki) i znaleziska.', '');
  L.push('', '## Hip Thrust — przyczyna', '',
    '- W 1.1 Hip Thrust (sztanga) pokazuje figurę v2 (rodzina `hip_bridge`, dane pozy), nie v1. Figura v1 (`el: 83`, lib/figures/geom.ts) nie jest pokazywana i kontrola v1 jej nie oznacza.',
    '- Łokieć wygina się przy rysowaniu: dane pozy `lib/figures/v2/poses/hip_bridge.json` podają `biegunLokcia: [0.2, 0.8, 0.5]` (kierunek zgięcia łokcia ku sufitowi), a IK (lib/figures/v2/skeleton.ts, `solveSkeleton`) kładzie łokieć po tej stronie — przedramię schodzi do gryfu od strony grzbietu ramienia. Walidator danych sprawdza zakres zgięcia łokcia bez znaku, więc tego nie łapał.', '');
  L.push('## Załącznik: inwentarz unikalnych grafik', '', 'Klatki kluczowe: liczba klatek danych pozy (v2 dane) albo pozycji v1; „rig” = ruch liczony funkcją rigu (ciągły). Próbki = sprawdzone pozycje pętli (bez póz błędów).', '',
    '| Grafika | Źródło | Widoki | Klatki kluczowe | Próbki | Pozy błędów | Ćwiczenia |', '|---|---|---|---:|---:|---:|---|');
  for (const g of [...G].sort((a, b) => a.rodzina.localeCompare(b.rodzina) || a.cwiczenia[0].localeCompare(b.cwiczenia[0]))) L.push(`| ${g.id} | ${g.zrodlo} | ${g.widoki.join(', ')} | ${g.klatki} | ${g.probki} | ${g.bledy} | ${g.cwiczenia.join(', ').replace(/\|/g, '/')} |`);
  return L.join('\n') + '\n';
}

if (process.argv[1] && process.argv[1].endsWith('kontrola-anatomii.mjs')) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kontrola-anatomii-'));
  try {
    const eng = loadKontrola(tmp); const t0 = Date.now(); const wynik = kontrolaWszystkich(eng);
    console.log(`grafiki: ${wynik.grafiki.length}, ćwiczenia: ${Object.keys(wynik.cwiczenia).length}, ze znaleziskami: ${wynik.grafiki.filter(g => g.znaleziska.length).length} (${Date.now() - t0} ms)`);
    if (flag('raport')) { const f = path.join(root, 'docs/research/figury-kontrola-anatomii-2026-12.md'); fs.writeFileSync(f, raport(eng, wynik)); console.log('raport:', path.relative(root, f)); }
    const out = arg('out'); if (out) {
      fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, 'kontrola.json'), JSON.stringify(wynik, null, 1));
      if (flag('arkusze')) await arkusze(eng, wynik, path.resolve(out), flag('wszystkie'));
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
