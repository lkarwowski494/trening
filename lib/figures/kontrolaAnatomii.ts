/*
 * Kontrola anatomii grafik ćwiczeń (KO-182; decyzja właściciela 03.12.2026: „A ale dla wszystkich ćwiczeń” — automatyczna kontrola geometrii
 * + przegląd wzrokowy; zgłoszenie z TestFlight: Hip Thrust — „ręce są wywinięte. Nie tylko tam.”).
 *
 * Kontrola działa na GOTOWYCH punktach rysunku (szkielet po IK w v2, punkty kinematyki w v1), nie na liczbach pozy: błąd kierunku powstaje
 * przy rysowaniu (IK z biegunem łokcia), więc pozy z poprawnymi kątami mogą dać rysunek z łokciem wygiętym w złą stronę.
 * Sprawdzane w każdej próbce animacji (co 5% pętli, z interpolacją), dla pozy poprawnej i dla póz błędów:
 *   (a) kierunek zgięcia łokcia i kolana względem przodu ciała w tej klatce (przód = normalna klatki piersiowej / miednicy szkieletu);
 *   (b) zakres zgięcia (przeprost i zgięcie ponad zakres bierny);
 *   (c–e) przenikanie sprzętu i podłogi, dłonie na chwycie, stałe długości kości — istniejące sprawdzenie klatki v2 (colliders.ts: checkFrame).
 * Progi to KONWENCJA (uproszczenie ilustracyjne, nie twierdzenie merytoryczne pokazywane użytkownikowi) z odwołaniem do zakresów v2:
 * lib/figures/data.json `rom` (zakresy czynne) i CONTRACT w lib/figures/v2/contract.ts (zakresy bierne).
 * Lista znalezisk i wyjątków: tests/figury-anatomia-wyjatki.json (strażnik tests/figury-anatomia.test.ts), raport docs/research/figury-kontrola-anatomii-2026-12.md.
 */
import { SIDES, type Side, type Skeleton } from './v2/skeleton';
import { checkFrame } from './v2/colliders';
import type { Frame } from './v2/scene';
import { dot, len, norm, sub, type V3 } from './v2/math';
import { poseBetween, type Figure, type Points, type Pt } from './geom';
import { V2_WSTRZYMANE, faultApplicable, figureSpec, frameAt, loopSpan, type FigureSpec } from './v2/figure';
import { ERRORS, dataErrorId, type ErrorId, type FigError } from './v2/errors';

/** Progi kontroli — jedno miejsce (CLAUDE.md: liczby w jednym miejscu). Wszystkie: konwencja KO-182, 03.12.2026. */
export const PROGI_ANATOMII = {
  /** Próbki na pętlę animacji: co 1/20 zakresu u (5% cyklu), z obiema skrajnymi pozycjami. */
  probki: 20,
  /** Przeprost łokcia i kolana uznany za prosty staw (°): zgięcie w złą stronę do tej wartości nie jest znaleziskiem. Zakres czynny v2 zaczyna się od 0° (data.json rom.side.el.min, rom.side.knee.min); ok. 10° to zwykły przeprost. */
  przeprost: 10,
  /** Największe odchylenie płaszczyzny zgięcia łokcia od przodu ramienia (°). Przód ramienia = przód tułowia przeniesiony najkrótszym obrotem z ramienia
   * opuszczonego wzdłuż tułowia na bieżące; rotacja ramienia w barku daje ok. ±90°, zapas 30° na uproszczenie rysunku. Powyżej — łokieć wygięty w złą stronę. */
  lokiecKierunek: 120,
  /** Jak wyżej dla kolana (tył uda): staw zawiasowy, odchylenie wynika tylko z rotacji biodra (ok. ±45°) i kolan „na zewnątrz” rysunku; zapas 45°. */
  kolanoKierunek: 90,
  /** Zgięcie ponad zakres bierny (°): łokieć — rom.side.el.max = 149° + ok. 10° biernie (konwencja); kolano i biodro — CONTRACT.kneePassiveMaxDeg / hipPassiveMaxDeg (160°, 150°). */
  lokiecMax: 160, kolanoMax: 160, biodroMax: 150,
  /** v1 (2D): punkt ciała poniżej podłogi (jednostki rysunku = 1/100 wzrostu). */
  v1Podloga: 1,
  /** v1 (2D): największa zmiana długości odcinka kończyny między próbkami (jednostki rysunku). */
  v1Kosc: 0.05,
} as const;

/** Reguły (identyfikator w liście wyjątków: `reguła` albo `reguła/strona`). */
export type Regula =
  | 'lokiec-kierunek' | 'kolano-kierunek' | 'lokiec-zakres' | 'kolano-zakres' | 'biodro-zakres'
  | 'przenikanie' | 'podloga' | 'chwyt' | 'kosc' | 'zasieg' | 'sprzet';
export const REGULY: Record<Regula, string> = {
  'lokiec-kierunek': '(a) łokieć zgina się w złą stronę (przedramię ku tyłowi ramienia)',
  'kolano-kierunek': '(a) kolano zgina się w złą stronę (podudzie ku przodowi uda)',
  'lokiec-zakres': '(b) zgięcie łokcia ponad zakres bierny',
  'kolano-zakres': '(b) zgięcie kolana ponad zakres bierny',
  'biodro-zakres': '(b) zgięcie biodra ponad zakres bierny',
  przenikanie: '(c) ciało przenika sprzęt albo samo siebie',
  podloga: '(c) ciało lub sprzęt poniżej podłogi',
  chwyt: '(d) dłoń poza chwytem sprzętu',
  kosc: '(e) zmienna długość kości',
  zasieg: '(e) cel kończyny poza zasięgiem (kończyna rozciągnięta)',
  sprzet: '(c) sprzęt poza prowadnicą lub osią',
};

export type Znalezisko = { regula: Regula; strona?: Side; u: number; wartosc: number; opis: string };

const deg = (r: number): number => r * 180 / Math.PI;
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const angle = (a: V3, b: V3): number => deg(Math.acos(Math.max(-1, Math.min(1, dot(a, b) / ((len(a) * len(b)) || 1)))));
/** Obrót wektora v wokół osi k (jednostkowej) o kąt th (radiany) — wzór Rodriguesa. */
function rotate(v: V3, k: V3, th: number): V3 {
  const c = Math.cos(th), s = Math.sin(th), kv = cross(k, v), kd = dot(k, v);
  return [v[0] * c + kv[0] * s + k[0] * kd * (1 - c), v[1] * c + kv[1] * s + k[1] * kd * (1 - c), v[2] * c + kv[2] * s + k[2] * kd * (1 - c)];
}
/**
 * Kierunek odniesienia na segmencie bliższym: wektor `ref` (np. przód tułowia) przeniesiony najkrótszym obrotem, który kładzie `down` (kierunek segmentu
 * w pozycji anatomicznej) na `seg` (bieżący kierunek segmentu). Przy segmencie niemal przeciwnym do `down` (ramię nad głową) oś obrotu = `axis`
 * (zgięcie w płaszczyźnie strzałkowej), żeby wynik nie zależał od szumu.
 */
export function przeniesionyKierunek(down: V3, seg: V3, ref: V3, axis: V3): V3 {
  const d = norm(down), s = norm(seg); const c = cross(d, s); const th = Math.acos(Math.max(-1, Math.min(1, dot(d, s))));
  if (th < 1e-6) return ref;
  const k = len(c) > 1e-3 ? norm(c) : norm(axis);
  return rotate(ref, k, th);
}

/**
 * Zgięcie stawu zawiasowego z punktów rysunku: `flex` = 180° − kąt między segmentami (0 = prosto), `dev` = odchylenie płaszczyzny zgięcia od
 * strony, ku której staw zgina się anatomicznie (0 = zgodnie, 180 = dokładnie w złą stronę). `dev` jest nieokreślone (NaN) przy prostym stawie.
 */
export function zgiecie(a: V3, b: V3, c: V3, flexSide: V3): { flex: number; dev: number } {
  const u = norm(sub(b, a)), f = norm(sub(c, b));
  const flex = angle(u, f); const perp = sub(f, [u[0] * dot(f, u), u[1] * dot(f, u), u[2] * dot(f, u)]);
  return { flex, dev: len(perp) < 1e-6 ? NaN : angle(perp, flexSide) };
}

/**
 * Kierunek, ku któremu staw zgina się anatomicznie, ma dwa przybliżenia (rotacja ramienia/uda w stawie nie jest znana z punktów):
 * „przeniesiony” (przeniesionyKierunek — dobry przy zgięciu w płaszczyźnie strzałkowej, np. ramię nad głową) i „rzut” (przód/tył tułowia rzutowany
 * na płaszczyznę prostopadłą do segmentu — dobry przy odwiedzeniu z rotacją, np. sztanga na plecach). Znalezisko = oba przybliżenia wskazują złą stronę:
 * odchylenie `dev` to mniejsze z dwóch (rzut pomijany, gdy segment leży niemal wzdłuż odniesienia).
 */
function devBoth(a: V3, b: V3, c: V3, swingRef: V3, ref: V3): { flex: number; dev: number } {
  const z = zgiecie(a, b, c, swingRef); const u = norm(sub(b, a)); const k = dot(ref, u);
  const p: V3 = [ref[0] - u[0] * k, ref[1] - u[1] * k, ref[2] - u[2] * k];
  if (len(p) < 0.3 || Number.isNaN(z.dev)) return z;
  return { flex: z.flex, dev: Math.min(z.dev, zgiecie(a, b, c, p).dev) };
}

/** Łokieć i kolano jednej strony szkieletu: zgięcie i odchylenie kierunku (stopnie). */
export function kierunkiStawow(sk: Skeleton, s: Side): { lokiec: { flex: number; dev: number }; kolano: { flex: number; dev: number } } {
  const A = sk.arms[s], L = sk.legs[s]; const down: V3 = [-sk.up[0], -sk.up[1], -sk.up[2]];
  /* przód ramienia: przód klatki przeniesiony z ramienia opuszczonego wzdłuż tułowia; oś zastępcza = oś barków (zgięcie w płaszczyźnie strzałkowej) */
  const armFront = przeniesionyKierunek(down, sub(A.elbow, A.shoulder), sk.front, sk.right);
  /* tył uda: tył miednicy przeniesiony z uda opuszczonego wzdłuż tułowia; przód miednicy = oś tułowia × oś bioder */
  const pf = norm(cross(sk.up, sk.pelvisRight)); const pelvisBack: V3 = [-pf[0], -pf[1], -pf[2]];
  const thighBack = przeniesionyKierunek(down, sub(L.knee, L.hip), pelvisBack, sk.pelvisRight);
  return { lokiec: devBoth(A.shoulder, A.elbow, A.bent ? A.wrist : A.grip, armFront, sk.front), kolano: devBoth(L.hip, L.knee, L.ankle, thighBack, pelvisBack) };
}

const KOD: Record<string, Regula> = { bone: 'kosc', reach: 'zasieg', floor: 'podloga', pen: 'przenikanie', self: 'przenikanie', grip: 'chwyt', finite: 'kosc', rail: 'sprzet', pivot: 'sprzet', wheel: 'sprzet', slide: 'sprzet' };

/** Kontrola jednej klatki v2 (pozycja u). */
export function kontrolaKlatki(f: Frame, u: number): Znalezisko[] {
  const out: Znalezisko[] = []; const P = PROGI_ANATOMII;
  for (const s of SIDES) {
    const { lokiec, kolano } = kierunkiStawow(f.sk, s);
    if (lokiec.flex > P.przeprost && lokiec.dev > P.lokiecKierunek) out.push({ regula: 'lokiec-kierunek', strona: s, u, wartosc: lokiec.flex, opis: `łokieć ${s} zgięty o ${lokiec.flex.toFixed(0)}° w złą stronę (odchylenie od przodu ramienia ${lokiec.dev.toFixed(0)}°)` });
    if (kolano.flex > P.przeprost && kolano.dev > P.kolanoKierunek) out.push({ regula: 'kolano-kierunek', strona: s, u, wartosc: kolano.flex, opis: `kolano ${s} zgięte o ${kolano.flex.toFixed(0)}° w złą stronę (odchylenie od tyłu uda ${kolano.dev.toFixed(0)}°)` });
    if (lokiec.flex > P.lokiecMax) out.push({ regula: 'lokiec-zakres', strona: s, u, wartosc: lokiec.flex, opis: `łokieć ${s} zgięty ${lokiec.flex.toFixed(0)}° (> ${P.lokiecMax}°)` });
    if (kolano.flex > P.kolanoMax) out.push({ regula: 'kolano-zakres', strona: s, u, wartosc: kolano.flex, opis: `kolano ${s} zgięte ${kolano.flex.toFixed(0)}° (> ${P.kolanoMax}°)` });
    const L = f.sk.legs[s]; const hipFlex = 180 - angle(sub(f.sk.shoulderC, L.hip), sub(L.knee, L.hip));
    if (hipFlex > P.biodroMax) out.push({ regula: 'biodro-zakres', strona: s, u, wartosc: hipFlex, opis: `biodro ${s} zgięte ${hipFlex.toFixed(0)}° (> ${P.biodroMax}°)` });
  }
  for (const i of checkFrame(f)) {
    const m = /(?:^|\s)([0-9]+(?:\.[0-9]+)?) cm/.exec(i.detail);
    out.push({ regula: KOD[i.code] ?? 'sprzet', u, wartosc: m ? Number(m[1]) : 0, opis: i.detail });
  }
  return out;
}

/** Wynik zbiorczy jednej grafiki: znaleziska zgrupowane po regule i stronie (klatki = pozycje u, wartość = najgorsza). */
export type Zbiorczo = { id: string; regula: Regula; strona?: Side; blad?: string; klatki: number[]; wartosc: number; opis: string };
export const idZnaleziska = (z: { regula: Regula; strona?: Side; blad?: string }): string => (z.blad ? z.blad + ':' : '') + z.regula + (z.strona ? '/' + z.strona : '');
export function zbiorczo(list: (Znalezisko & { blad?: string })[]): Zbiorczo[] {
  const m = new Map<string, Zbiorczo>();
  for (const z of list) {
    const id = idZnaleziska(z); const e = m.get(id);
    if (!e) m.set(id, { id, regula: z.regula, strona: z.strona, blad: z.blad, klatki: [z.u], wartosc: z.wartosc, opis: z.opis });
    else { if (!e.klatki.includes(z.u)) e.klatki.push(z.u); if (z.wartosc > e.wartosc) { e.wartosc = z.wartosc; e.opis = z.opis; } }
  }
  return [...m.values()].sort((a, b) => a.id.localeCompare(b.id));
}

/** Pozycje u próbek pętli (0 … span, co span/probki). */
export const probkiU = (span = 1, n: number = PROGI_ANATOMII.probki): number[] => Array.from({ length: n + 1 }, (_, i) => Math.round(span * i / n * 1e6) / 1e6);

/* ---------- v2: cała grafika ćwiczenia ---------- */

/** Pozy błędów pokazywane w aplikacji (przełącznik „częsty błąd”): z danych — wpisy bledy[], z rigu — błędy pozy, które wariant dopuszcza. Błąd tempa nie zmienia póz. */
export function bledyPozy(spec: FigureSpec): FigError[] {
  const v = spec.variant;
  if ('data' in v) return v.data.bledy.map((_, i) => dataErrorId(i));
  return (Object.keys(ERRORS) as ErrorId[]).filter(e => ERRORS[e].kind === 'pose' && faultApplicable(spec, e));
}
const hash = (s: string): string => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
const r1 = (x: number): number => Math.round(x * 2) / 2;
/** Podpis grafiki (pozy poprawnej): skrót punktów szkieletu i sprzętu w próbkach pętli, zaokrąglonych do 0,5 cm — ćwiczenia o tym samym podpisie pokazują tę samą grafikę. */
export function podpisGrafiki(spec: FigureSpec): string {
  const parts: string[] = [spec.views.join(',')];
  for (const u of spec.static ? [1] : probkiU(loopSpan(spec))) {
    const f = frameAt(spec, u); const sk = f.sk;
    const pts: V3[] = [sk.pelvis, sk.shoulderC, sk.head, ...SIDES.flatMap(s => [sk.arms[s].elbow, sk.arms[s].grip, sk.legs[s].knee, sk.legs[s].ankle, sk.legs[s].toe])];
    parts.push(pts.map(p => p.map(r1).join(',')).join(';'), JSON.stringify(f.props, (_k, x) => typeof x === 'number' ? r1(x) : x));
  }
  return hash(parts.join('|'));
}
/** Kontrola figury v2 ćwiczenia (pokazywanej w aplikacji): poza poprawna i pozy błędów, każda próbka pętli. null = ćwiczenie nie pokazuje figury v2. */
/**
 * Figura v2 objęta kontrolą: każda z rodziny „ready” (figureSpec), także czasowo ukryta do recenzji (bramka 4: rodzina bez aktualnej recenzji ruchu) — decyzja
 * właściciela KO-182 (03.12.2026) „A ale dla wszystkich ćwiczeń”, wariant C koordynatora (KO-183, 03.12.2026): strażnik ma potwierdzać naprawy także przed recenzją.
 * Bez figur wstrzymanych z nazwy (V2_WSTRZYMANE) — te są świadomie wyłączone z pokazywania.
 */
export function kontrolowanaSpec(key: string): FigureSpec | null {
  return Object.prototype.hasOwnProperty.call(V2_WSTRZYMANE, key) ? null : figureSpec(key);
}
export function kontrolaV2(key: string): { spec: FigureSpec; podpis: string; znaleziska: Zbiorczo[] } | null {
  const spec = kontrolowanaSpec(key); if (!spec) return null;
  const all: (Znalezisko & { blad?: string })[] = [];
  /* izometria: poza poprawna to jedna klatka (u = 1), a błąd jest ruchem — próbki całej pętli */
  for (const e of [undefined, ...bledyPozy(spec)]) for (const u of spec.static && !e ? [1] : probkiU(loopSpan(spec))) {
    for (const z of kontrolaKlatki(frameAt(spec, u, e), u)) all.push(e ? { ...z, blad: e } : z);
  }
  return { spec, podpis: podpisGrafiki(spec), znaleziska: zbiorczo(all) };
}

/* ---------- v1 (2D, lib/figures/geom.ts) ---------- */

const v3 = (p: Pt): V3 => [p[0], p[1], 0];
/**
 * Kontrola figury v1 na punktach rysunku: w każdej próbce każdego odcinka pętli (poseBetween — to samo, co rysuje animacja).
 * Przód ciała w widoku z boku = normalna tułowia po stronie twarzy (figura v1 nie jest odbijana: twarz ku +x przy tułowiu pionowym, geom.ts),
 * w widoku z przodu sprawdzane są tylko podłoga i długości.
 */
export function kontrolaV1(f: Figure): (Znalezisko & { odcinek: string })[] {
  const out: (Znalezisko & { odcinek: string })[] = []; const P = PROGI_ANATOMII; const lens = new Map<string, number[]>();
  for (let i = 0; i + 1 < Math.max(2, f.frames.length); i++) {
    const j = Math.min(i + 1, f.frames.length - 1);
    for (const k of probkiU()) {
      const { P: Q } = poseBetween(f, i, j, k); const od = `${f.frames[i].n}→${f.frames[j].n}`;
      for (const sx of ['', '2']) {
        const s: Side = sx ? 'L' : 'R';
        const seg = (a: string, b: string): void => { const id = a + b + sx; const l = Math.hypot(Q[b + sx][0] - Q[a + sx][0], Q[b + sx][1] - Q[a + sx][1]); lens.set(id, [...(lens.get(id) ?? []), l]); };
        seg('elbow', 'hand'); seg('knee', 'ankle');
        if (f.view !== 'side') continue;
        const sh = v3(Q.shoulder), hip = v3(Q.hip), tr = norm(sub(sh, hip)); const front: V3 = [tr[1], -tr[0], 0];
        const back: V3 = [-front[0], -front[1], 0]; const down: V3 = [-tr[0], -tr[1], 0];
        const arm = zgiecie(sh, v3(Q['elbow' + sx]), v3(Q['hand' + sx]), przeniesionyKierunek(down, sub(v3(Q['elbow' + sx]), sh), front, [0, 0, 1]));
        const leg = zgiecie(hip, v3(Q['knee' + sx]), v3(Q['ankle' + sx]), przeniesionyKierunek(down, sub(v3(Q['knee' + sx]), hip), back, [0, 0, 1]));
        if (arm.flex > P.przeprost && arm.dev > P.lokiecKierunek) out.push({ odcinek: od, regula: 'lokiec-kierunek', strona: s, u: k, wartosc: arm.flex, opis: `łokieć ${s} zgięty o ${arm.flex.toFixed(0)}° w złą stronę` });
        if (leg.flex > P.przeprost && leg.dev > P.kolanoKierunek) out.push({ odcinek: od, regula: 'kolano-kierunek', strona: s, u: k, wartosc: leg.flex, opis: `kolano ${s} zgięte o ${leg.flex.toFixed(0)}° w złą stronę` });
        if (arm.flex > P.lokiecMax) out.push({ odcinek: od, regula: 'lokiec-zakres', strona: s, u: k, wartosc: arm.flex, opis: `łokieć ${s} zgięty ${arm.flex.toFixed(0)}°` });
        if (leg.flex > P.kolanoMax) out.push({ odcinek: od, regula: 'kolano-zakres', strona: s, u: k, wartosc: leg.flex, opis: `kolano ${s} zgięte ${leg.flex.toFixed(0)}°` });
      }
      if (f.floor) for (const [n, q] of Object.entries(Q as Points)) if (q[1] < -P.v1Podloga && !/^hand/.test(n)) out.push({ odcinek: od, regula: 'podloga', u: k, wartosc: -q[1], opis: `${n} ${(-q[1]).toFixed(1)} poniżej podłogi` });
    }
  }
  for (const [id, l] of lens) { const d = Math.max(...l) - Math.min(...l); if (d > P.v1Kosc) out.push({ odcinek: '*', regula: 'kosc', u: 0, wartosc: d, opis: `odcinek ${id} zmienia długość o ${d.toFixed(2)}` }); }
  return out;
}
