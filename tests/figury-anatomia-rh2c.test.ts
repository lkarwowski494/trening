/*
 * KO-182 / KO-192 — RH2c: poprawki po pytaniach RH2 (decyzja właściciela 06.12.2026, KO-188: każdą pozycję niepewną rozstrzygamy przed recenzją RD).
 * Źródła i oceny: docs/koordynacja/ko-182/pytania-rh2.md (badacz, 06.12.2026; gałąź koordynacja), werdykty: docs/research/figury-ko182-niepewne-rh2c.md.
 * Każdy test pada na stanie sprzed poprawki (c37bff67) — liczby „przed” przy teście. Progi to konwencja rysunku (uproszczenie ilustracyjne) z zapasem
 * względem stanu przed i po poprawce. Geometria na figureSpec (bez bramki recenzji — rodzina po zmianie czeka na recenzję niezależną, L-047).
 */
import { figureSpec, frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { probkiU } from '@/lib/figures/kontrolaAnatomii';
import { GIRTH, type Skeleton } from '@/lib/figures/v2/skeleton';

type V3 = [number, number, number];
const spec = (k: string): FigureSpec => { const s = figureSpec(k); if (!s) throw new Error('brak figury v2: ' + k); return s; };
const us = (s: FigureSpec): number[] => (s.static ? [1] : probkiU(loopSpan(s)));
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const kat = (a: V3, b: V3): number => Math.acos(Math.max(-1, Math.min(1, dot(a, b) / Math.hypot(...a) / Math.hypot(...b)))) * 180 / Math.PI;
/** Zgięcie łokcia (°): kąt między ramieniem (bark → łokieć) a przedramieniem (łokieć → nadgarstek); 0 = ręka prosta. */
const zgiecieLokcia = (sk: Skeleton, sd: 'R' | 'L'): number => { const A = sk.arms[sd]; return kat(sub(A.elbow as V3, A.shoulder as V3), sub(A.wrist as V3, A.elbow as V3)); };

describe('KO-192 RH2c (06.12.2026): Cable Rope Rear-Delt Rows — końce liny rozchodzą się, na końcu dłonie przed barkami przy szyi', () => {
  /* pytania-rh2.md pkt 1: na starcie (ręce wyprostowane ku wyciągowi) końce liny blisko siebie, przy przyciąganiu rozchodzą się na boki; na końcu dłonie
     po bokach twarzy/szyi, mniej więcej przed barkami, łokcie wysoko i w bok. Ocena: jedno źródło (szczebel 4, wersja stojąca) + uproszczenie na siedzącą — RD.
     przed: dłonie stale ±33 cm od osi (lina jak sztywny drążek), na końcu 14 cm przed barkiem i 2 cm poniżej barku */
  const K = 'Cable Rope Rear-Delt Rows';
  const polowa = (sk: Skeleton): number => (sk.arms.R.grip[2] - sk.arms.L.grip[2]) / 2;
  test('start (u = 0): końce liny blisko siebie — dłonie ≤ 9 cm od osi', () => {
    expect(polowa(frameAt(spec(K), 0).sk)).toBeLessThanOrEqual(9);
  });
  test('rozstaw dłoni rośnie przez cały ruch (nie maleje o więcej niż 0,5 cm między próbkami)', () => {
    const s = spec(K); const w = us(s).map(u => polowa(frameAt(s, u).sk));
    for (let i = 1; i < w.length; i++) expect([i, w[i] >= w[i - 1] - 0.5]).toEqual([i, true]);
    expect(w[w.length - 1] - w[0]).toBeGreaterThanOrEqual(8);
  });
  test('koniec: dłonie przed barkami (|z dłoni − z barku| ≤ 5 cm, dłoń przed barkiem), na wysokości szyi (od 2 cm poniżej do 16 cm powyżej barku)', () => {
    const s = spec(K); const sk = frameAt(s, loopSpan(s)).sk;
    for (const sd of ['R', 'L'] as const) {
      const A = sk.arms[sd]; const dy = A.grip[1] - A.shoulder[1];
      expect([sd, Math.abs(A.grip[2] - A.shoulder[2]) <= 5, A.grip[0] > A.shoulder[0], dy >= -2 && dy <= 16]).toEqual([sd, true, true, true]);
    }
  });
  test('koniec: łokcie wysoko (≥ wysokość barku − 6 cm) i w bok (≥ 10 cm dalej od osi niż dłoń)', () => {
    const s = spec(K); const sk = frameAt(s, loopSpan(s)).sk;
    for (const sd of ['R', 'L'] as const) {
      const A = sk.arms[sd];
      expect([sd, A.elbow[1] >= A.shoulder[1] - 6, Math.abs(A.elbow[2]) - Math.abs(A.grip[2]) >= 10]).toEqual([sd, true, true]);
    }
  });
});

describe('KO-192 RH2c (06.12.2026): Bent Press — ręka prostuje się, gdy tułów schodzi pod ciężar; na końcu łokieć zablokowany, ramię pionowo', () => {
  /* pytania-rh2.md pkt 6: start ze zgiętym łokciem przy barku poprawny; łokieć prostuje się stopniowo, gdy tułów schodzi w bok pod ciężar; na dole ręka zablokowana,
     ramię pionowo nad barkiem. Ocena: jedno źródło (szczebel 4) + praktyka (2× szczebel 5) — RD. przed: na końcu zgięcie łokcia 23° (automat: zła strona zgięcia) */
  const K = 'Bent Press';
  test('start: łokieć zgięty przy barku (≥ 90°)', () => {
    expect(zgiecieLokcia(frameAt(spec(K), 0).sk, 'R')).toBeGreaterThanOrEqual(90);
  });
  test('zgięcie łokcia maleje stopniowo przez cały ruch (bez wzrostu > 1° między próbkami)', () => {
    const s = spec(K); const z = us(s).map(u => zgiecieLokcia(frameAt(s, u).sk, 'R'));
    for (let i = 1; i < z.length; i++) expect([i, z[i] <= z[i - 1] + 1]).toEqual([i, true]);
  });
  test('koniec: łokieć zablokowany (zgięcie ≤ 8°), ramię pionowo nad barkiem (bark → chwyt ≤ 15° od pionu)', () => {
    const s = spec(K); const sk = frameAt(s, loopSpan(s)).sk; const A = sk.arms.R;
    expect(zgiecieLokcia(sk, 'R')).toBeLessThanOrEqual(8);
    expect(kat(sub(A.grip as V3, A.shoulder as V3), [0, 1, 0])).toBeLessThanOrEqual(15);
  });
});

describe('KO-192 RH2c (06.12.2026): Bosu Ball Cable Crunch With Side Bends — leżenie tyłem na kopule, nie siad', () => {
  /* pytania-rh2.md pkt 7: siad pionowo bez źródła; rysować leżenie tyłem na kopule (lędźwie na kopule, pośladki tuż nad podłogą, stopy na podłodze),
     skłon tułowia w górę wzdłuż linek. Ocena: [OTWARTE] jako twierdzenie (jedna definicja szczebla 5, ACE — analogia); rysunek jako jedyna wersja zgodna
     z przeczytanymi źródłami; faza skłonów bocznych [OTWARTE] — zostaje obecna. przed: miednica 41 cm nad podłogą, tułów od −8° do +24° od pionu (siad) */
  const K = 'Bosu Ball Cable Crunch With Side Bends';
  const R_KOPULY = 30; /* EQUIP.domeR (lib/figures/v2/draw.ts), środek [0, 0, 0] */
  /** Kąt tułowia od pionu (°), z linii miednica → środek barków, w płaszczyźnie strzałkowej. */
  const odPionu = (sk: Skeleton): number => kat([sk.shoulderC[0] - sk.pelvis[0], sk.shoulderC[1] - sk.pelvis[1], 0], [0, 1, 0]);
  test('pośladki tuż nad podłogą: dół miednicy ≤ 8 cm nad podłogą w każdej próbce', () => {
    const s = spec(K);
    for (const u of us(s)) expect([u, frameAt(s, u).sk.pelvis[1] - GIRTH.pelvis <= 8]).toEqual([u, true]);
  });
  test('start: leżenie tyłem — tułów ≥ 45° od pionu (przed: −8°), głowa w stronę wyciągu (−x), stopy na podłodze', () => {
    /* 45°, nie więcej: tułów w modelu to prosta cięciwa miednica → barki (kolizja z kopułą o wysokości 30 cm, EQUIP.domeR), więc przy lędźwiach na kopule i miednicy tuż nad podłogą cięciwa ma ok. 48° od pionu */
    const sk = frameAt(spec(K), 0).sk;
    expect(odPionu(sk)).toBeGreaterThanOrEqual(45);
    expect(sk.head[0]).toBeLessThan(sk.pelvis[0]);
    for (const sd of ['R', 'L'] as const) expect(sk.legs[sd].ankle[1]).toBeLessThanOrEqual(8);
  });
  test('lędźwie na kopule: odcinek miednica → środek kręgosłupa styka się z kopułą (odległość od środka = promień + grubość tułowia ± 3 cm) w każdej próbce', () => {
    const s = spec(K);
    for (const u of us(s)) { const sk = frameAt(s, u).sk; const a = sk.pelvis as V3, b = sk.spineMid as V3; const c: V3 = [0, 0, 0];
    const ab = sub(b, a); const t = Math.max(0, Math.min(1, dot(sub(c, a), ab) / dot(ab, ab))); const q: V3 = [a[0] + ab[0] * t, a[1] + ab[1] * t, a[2] + ab[2] * t];
    expect([u, Math.abs(Math.hypot(...q) - (R_KOPULY + GIRTH.trunkCollide)) <= 3]).toEqual([u, true]); }
  });
  test('spięcie: tułów unosi się (kąt od pionu maleje o ≥ 15° do końca ruchu)', () => {
    const s = spec(K);
    expect(odPionu(frameAt(s, 0).sk) - odPionu(frameAt(s, loopSpan(s)).sk)).toBeGreaterThanOrEqual(15);
  });
});
