/*
 * KO-182 / KO-183 (decyzja właściciela 03.12.2026: „1B” — naprawiamy wszystko z listy zbiorczej kontroli anatomii grafik), sesja RA: ręce przy gryfie,
 * biodrach i kettlebellu. Każdy test odtwarza błąd z recenzji wzrokowej (docs/koordynacja/ko-182 na gałęzi koordynacja) na punktach rysunku — ten sam
 * szkielet, który rysuje aplikacja i strona (frameAt, poza poprawna i każda poza błędu, próbki co 5% pętli).
 */
import { frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { bledyPozy, kierunkiStawow, kontrolowanaSpec as shownFigureSpec, probkiU, PROGI_ANATOMII } from '@/lib/figures/kontrolaAnatomii'; /* także rodziny ukryte do recenzji po KO-183 (wariant C) */
import { SIDES } from '@/lib/figures/v2/skeleton';
import { dot, sub } from '@/lib/figures/v2/math';
import type { Frame } from '@/lib/figures/v2/scene';

/** Wszystkie klatki grafiki: poza poprawna i pozy błędów, próbki pętli co 5%. */
function klatki(key: string): { f: Frame; u: number; e?: string }[] {
  const spec = shownFigureSpec(key) as FigureSpec; expect(spec).toBeTruthy();
  const out: { f: Frame; u: number; e?: string }[] = [];
  for (const e of [undefined, ...bledyPozy(spec)]) for (const u of probkiU(loopSpan(spec))) out.push({ f: frameAt(spec, u, e), u, e });
  return out;
}

/* 1. Sztanga (jarzmo) na plecach — widok z boku: łokieć przed klatką, przedramię wraca przez tułów do gryfu (RW1, RW3, RW4; koordynator — Back Squat, kadr 4×). */
const SZTANGA_NA_PLECACH = [
  'Back Squat', 'Box Squat', 'Box Squat with Bands', 'Box Squat with Chains', 'Reverse Band Box Squat', 'Reverse Band Power Squat', 'Smith Machine Squat',
  'Squat with Bands', 'Squat with Chains', 'Good Morning', 'Band Good Morning', 'Good Morning off Pins', 'Weighted Jump Squat', 'Yoke Walk', 'Seated Good Mornings',
  'Barbell Side Split Squat', 'Barbell Step Up', 'Barbell Walking Lunge', 'Lunges (sztanga)', 'Bulgarian Split Squat (sztanga)', 'Elevated Back Lunge',
  'Smith Machine Bulgarian Split Squat', 'Smith Machine Pistol Squat', 'Calf Raise (sztanga)', 'Smith Machine Calf Raise', 'Snatch Balance',
];

describe('KO-182 (03.12.2026, „1B”): sztanga na plecach — łokcie w dół i w tył, pod/za gryfem', () => {
  test.each(SZTANGA_NA_PLECACH)('%s: gdy gryf leży za barkami, łokieć nie wychodzi przed bark (przód klatki) i zgina się we właściwą stronę', (key) => {
    let sprawdzone = 0; const zle: string[] = [];
    for (const { f, u, e } of klatki(key)) for (const s of SIDES) {
      const A = f.sk.arms[s]; const front = f.sk.front;
      if (dot(sub(A.grip, A.shoulder), front) > -5) continue; /* gryf nad głową albo przed barkiem (Snatch Balance po wyciśnięciu) — inna poza rąk */
      sprawdzone++;
      const lokiecPrzod = dot(sub(A.elbow, A.shoulder), front); const d = kierunkiStawow(f.sk, s).lokiec;
      if (lokiecPrzod > 0 || d.dev > PROGI_ANATOMII.lokiecKierunek) zle.push(`${e ?? 'poprawna'} u=${u} ${s}: łokieć ${lokiecPrzod.toFixed(1)} cm przed barkiem, odchylenie ${d.dev.toFixed(0)}°`);
    }
    expect(sprawdzone).toBeGreaterThan(0);
    expect(zle).toEqual([]);
  });

  test('szablon wspólny: rozstaw dłoni szerzej niż barki (karta sq.bar) i biegun łokcia w układzie tułowia', () => {
    const { SQUAT, backBarPole } = jest.requireActual('@/lib/figures/v2/rigs/squat');
    expect(SQUAT.gripHalf.highBar).toBeGreaterThan(19);
    /* tułów pionowy: biegun w dół i w tył; pochylony o 60° (dzień dobry): biegun obraca się z tułowiem (nadal ku tyłowi klatki) */
    for (const tau of [0, 30, 60]) {
      const p = backBarPole(tau); const r = (tau * Math.PI) / 180; const przod = [Math.cos(r), -Math.sin(r), 0];
      expect(p[0] * przod[0] + p[1] * przod[1]).toBeLessThan(0);
    }
  });
});

/* 2. Most biodrowy ze sztangą — łokcie wygięte odwrotnie (zgłoszenie właściciela z TestFlight: „ręce są wywinięte”; RW2 95%): biegun łokcia ku sufitowi. */
describe('KO-182 (03.12.2026, „1B”): Hip Thrust / Glute Bridge ze sztangą — łokieć ku podłodze (tył ramienia), przedramię ku przodowi ciała', () => {
  test.each(['Hip Thrust (sztanga)', 'Glute Bridge (sztanga)', 'Smith Machine Hip Thrust'])('%s: łokieć po stronie pleców od linii bark–dłoń i zgięty we właściwą stronę', (key) => {
    const zle: string[] = [];
    for (const { f, u, e } of klatki(key)) for (const s of SIDES) {
      const A = f.sk.arms[s]; const mid = [(A.shoulder[0] + A.grip[0]) / 2, (A.shoulder[1] + A.grip[1]) / 2, (A.shoulder[2] + A.grip[2]) / 2] as [number, number, number];
      const tyl = dot(sub(A.elbow, mid), f.sk.front); const d = kierunkiStawow(f.sk, s).lokiec;
      if (tyl > 0 || (d.flex > PROGI_ANATOMII.przeprost && d.dev > PROGI_ANATOMII.lokiecKierunek)) zle.push(`${e ?? 'poprawna'} u=${u} ${s}: łokieć ${tyl.toFixed(1)} cm ku przodowi, odchylenie ${d.dev.toFixed(0)}°`);
    }
    expect(zle).toEqual([]);
  });
});

/* 4. Lunge Pass Through — przeprost łokcia z kettlebell (RW2 80%: 51–64°) i kettlebell nie przechodzi pod nogą z ręki do ręki (nazwa ćwiczenia). */
describe('KO-182 (03.12.2026, „1B”): Lunge Pass Through — łokieć bez przeprostu, kettlebell przekładany pod przednim udem', () => {
  test('łokcie zgięte we właściwą stronę w każdej próbce (poza poprawna i poza błędu)', () => {
    const zle: string[] = [];
    for (const { f, u, e } of klatki('Lunge Pass Through')) for (const s of SIDES) { const d = kierunkiStawow(f.sk, s).lokiec; if (d.flex > PROGI_ANATOMII.przeprost && d.dev > PROGI_ANATOMII.lokiecKierunek) zle.push(`${e ?? 'poprawna'} u=${u} ${s}: ${d.flex.toFixed(0)}° / ${d.dev.toFixed(0)}°`); }
    expect(zle).toEqual([]);
  });
  test('w dole wykroku obie dłonie spotykają się na kettlebell pod przednim udem (przekazanie z ręki do ręki)', () => {
    const f = frameAt(shownFigureSpec('Lunge Pass Through')!, 1); const R = f.sk.arms.R.grip, L = f.sk.arms.L.grip; const noga = f.sk.legs.R;
    expect(Math.hypot(R[0] - L[0], R[1] - L[1], R[2] - L[2])).toBeLessThan(10);
    const kb = [(R[0] + L[0]) / 2, (R[1] + L[1]) / 2, (R[2] + L[2]) / 2];
    expect(kb[1]).toBeLessThan(Math.min(noga.hip[1], noga.knee[1])); /* pod udem */
    expect(kb[0]).toBeGreaterThan(Math.min(noga.hip[0], noga.knee[0])); expect(kb[0]).toBeLessThan(Math.max(noga.hip[0], noga.knee[0])); /* między biodrem a kolanem */
  });
});

/* 5. Kettlebell jednorącz — wolna ręka sztywno skośnie w przód-dół przez cały cykl (RW2 75%). Karta milczy o wolnej ręce (kbb.*), więc tylko swobodny zwis
 *    (ramię blisko pionu, łokieć lekko zgięty we właściwą stronę) — bez twierdzenia o technice; czy ma naśladować zamach kettlebella — otwarte pytanie. */
const JEDNORACZ_KB = ['Kettlebell Clean', 'Kettlebell Snatch', 'One-Arm Kettlebell Clean and Jerk', 'One-Arm Kettlebell Jerk', 'One-Arm Kettlebell Push Press', 'One-Arm Kettlebell Split Jerk'];
describe('KO-182 (03.12.2026, „1B”): kettlebell jednorącz — wolna ręka zwisa swobodnie', () => {
  test.each(JEDNORACZ_KB)('%s: ramię wolnej (lewej) ręki ≤ 10° od pionu w widoku z boku i łokieć zgięty we właściwą stronę', (key) => {
    const zle: string[] = [];
    for (const { f, u, e } of klatki(key)) {
      const A = f.sk.arms.L; const v = sub(A.elbow, A.shoulder); const odPionu = Math.abs((Math.atan2(v[0], -v[1]) * 180) / Math.PI); /* w płaszczyźnie strzałkowej (widok z boku); odwiedzenie do z = 26 cm nie liczy się */ const d = kierunkiStawow(f.sk, 'L').lokiec;
      if (odPionu > 10 || (d.flex > PROGI_ANATOMII.przeprost && d.dev > PROGI_ANATOMII.lokiecKierunek)) zle.push(`${e ?? 'poprawna'} u=${u}: ramię ${odPionu.toFixed(0)}° od pionu, łokieć ${d.dev.toFixed(0)}°`);
    }
    expect(zle).toEqual([]);
  });
});

/* 7. Sumo — kolana 51–74° szerzej niż stopy (RW1 80% / 75%), także w pozie poprawnej. Karta: sq.kneesToes / sumo.kneesOut — „kolana w linii palców stóp”. */
describe('KO-182 (03.12.2026, „1B”): sumo z hantlem i kettlebell — kolana w linii palców stóp', () => {
  test.each(['Sumo Squat (hantel)', 'Sumo Deadlift (kettlebell)'])('%s: poza poprawna — rzut podudzia na podłogę w kierunku stopy (≤ 20°), gdy kolano zgięte > 30°', (key) => {
    const zle: string[] = [];
    for (const { f, u, e } of klatki(key)) { if (e) continue; for (const s of SIDES) {
      const L = f.sk.legs[s]; if (kierunkiStawow(f.sk, s).kolano.flex < 30) continue;
      const k = [L.knee[0] - L.ankle[0], L.knee[2] - L.ankle[2]], st = [L.toe[0] - L.heel[0], L.toe[2] - L.heel[2]];
      const kat = Math.abs(((Math.atan2(k[1], k[0]) - Math.atan2(st[1], st[0])) * 180) / Math.PI);
      if (Math.hypot(k[0], k[1]) < 10) continue; /* podudzie prawie pionowe (martwy ciąg) — rzut za krótki, kierunek nieokreślony */
      if (kat > 20) zle.push(`u=${u} ${s}: kolano ${kat.toFixed(0)}° poza linią stopy`);
    } }
    expect(zle).toEqual([]);
  });
});
