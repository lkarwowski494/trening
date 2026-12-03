/*
 * Rodzina „przysiad” (obustronny przysiad stojący): sztanga na plecach (wysoko), z przodu, Zercher, nad głową, goblet (hantel/kettlebell),
 * hantle przy bokach, ciężar własny, linka, landmine, suwnica Smitha, skrzynia, ściana (siad przy ścianie), taśmy i łańcuchy.
 *
 * Model: stopy płasko na podłodze (kostka 7 cm nad podłogą), kąt zgięcia kolana K narasta z u (0 = wyprost, K_end = dół), podudzie pochyla się do przodu
 * proporcjonalnie do K (σ, limit zgięcia grzbietowego 36° — poniżej granicy z docs/research/28), udo wynika z K i σ. Pochylenie tułowia τ w przysiadach ze sztangą
 * jest WYZNACZANE: gryf ma być nad śródstopiem (zasada równowagi układu człowiek + sztanga — ilustracyjna, bez liczb w UI); w pozostałych — z harmonogramu.
 * Kąty bez podanego źródła (K_end, τ, rozstaw) to UPROSZCZENIE ILUSTRACYJNE.
 */
import { BODY } from '../skeleton';
import { add, ik2, norm, rad, sub, type V3 } from '../math';
import type { Frame, Prop, Contact } from '../scene';
import { ease, legFK, mkFrame, solveRoot, trunkPoint, type ShinRule } from './common';
import type { PoseIn } from '../skeleton';
import type { Fault } from '../errors';

export type SquatLoad = 'highBar' | 'frontBar' | 'zercher' | 'overhead' | 'goblet' | 'dbSides' | 'dbSumo' | 'bodyweight' | 'belt' | 'landmine' | 'behind' | 'kbRack' | 'kbOverhead1';
export type SquatImpl = 'barbell' | 'db' | 'kb' | 'none' | 'cable';
export type SquatParams = {
  load: SquatLoad; impl: SquatImpl;
  /** Zgięcie kolana na dole (stopnie; uproszczenie ilustracyjne, granica: ROM kolana 141°). */
  depth: number;
  /** Połowa rozstawu kostek (cm) i rotacja zewnętrzna stóp (stopnie). */
  stance: number; toeOut: number;
  /** Kierunek kolana (biegun, stopnie na zewnątrz); domyślnie 2 × toeOut. Sumo: dobrany tak, by kolano w dole szło w linii palców (karta sq.kneesToes; KO-182, 03.12.2026: przy 2 × 40° kolana szły 51–70° poza stopy). */
  kneeOut?: number;
  /** Reguła podudzia (domyślnie przysiad); dzień dobry używa pionowego podudzia. */
  shin?: ShinRule;
  /** Przesunięcie gryfu względem śródstopia (cm, ujemne = do tyłu, ku pięcie): dzień dobry w staniu ma tułów blisko pionu (gryf nad piętą dopuszczalny). */
  barBack?: number;
  box?: number; wall?: boolean; smith?: boolean; band?: boolean; chain?: boolean;
  /** Odmiana „reverse”: guma zwisa z góry stojaka do gryfu (zamiast od gryfu do podłogi). */
  reverse?: boolean;
};

export const SQUAT = {
  /** Pochylenie podudzia (od pionu) w pozycji stojącej i limit w głębi (zgięcie grzbietowe stopy ≤ limit z docs/research/28, 37°). */
  shinStand: 4, shinMax: 36, shinPerKnee: 0.3,
  /** Śródstopie względem kostki (x, cm): środek między piętą a palcami. */
  midfoot: (BODY.toeFwd - BODY.heelBack) / 2,
  /** Pochylenie tułowia w pozycji stojącej dla ciężaru własnego i dół (harmonogram), stopnie. */
  tauBody: [3, 32] as [number, number],
  /** highBar: chwyt 42 cm od osi (karta sq.bar: „chwyt szerzej niż barki”; barki ±19). Przy 32 cm ręka była złożona 147° i łokieć wypadał przed klatką (KO-182, 03.12.2026). */
  gripHalf: { highBar: 42, frontBar: 21, overhead: 36, goblet: 5, zercher: 8 },
  /** Sztanga na plecach (KO-182, decyzja właściciela 03.12.2026 „1B”): biegun łokcia w UKŁADZIE TUŁOWIA (wzdłuż tułowia, ku przodowi klatki, na zewnątrz) —
   *  łokieć w dół, w tył i na bok, pod/za gryfem w każdym pochyleniu tułowia (dzień dobry, wykrok). Dawniej biegun w układzie świata [−0,7, −1, 0,5]: przy pochylonym
   *  tułowiu łokieć szedł przed klatkę, a przedramię wracało przez tułów do gryfu. Uproszczenie ilustracyjne (konwencja rysunku). */
  backBarPole: [-1, -0.6, 0.6] as V3,
  /** Środek gryfu w układzie tułowia: odsunięcie od osi (cm) wysoko/nisko na plecach i z przodu (powierzchnia tułowia + promień gryfu). */
  barBack: { high: 12.8 }, barFront: 9.0,
  /** Gryf w racku przedniej leży 6 cm powyżej stawu barkowego (na obojczykach i przednich akromionach, nie na wysokości stawu): ramię może iść w przód pod gryfem, bez przenikania. */
  barFrontRackUp: 6,
  /** Odległość łokieć–chwyt w racku przedniej (palce zagięte pod gryfem), cm. */
  rackLower: 27,
  /** Rack przedni sztangi: gryf 6 cm nad stawem barkowym, łokieć–chwyt 24 cm (palce pod gryfem, nadgarstek zgięty), biegun łokcia prosto w przód — łokieć ±12 cm od wysokości barku, ≥ 0,6 długości ramienia przed barkiem, odwiedzenie ≤ 30° (recenzja 27.10.2026, B1). */
  frontLower: 24, frontPole: [1, 0, 0] as V3,
  /** Wysokość kotwicy gumy „reverse” (górna belka stojaka), cm — nad gryfem stojąc (ok. 138) z zapasem. */
  bandHang: 175,
  landminePivot: 150, cablePulley: [95, 12] as [number, number],
  /** Band Squat: połowa rozstawu dłoni przy barkach (cm; barki ±19) — uproszczenie ilustracyjne. */
  bandHandHalf: 15, /** i odsunięcie dolnego końca gumy do środka od osi stopy (cm): guma biegnie między kolanami, nie przez udo */ bandFootIn: 8,
  /** Zercher (101-09): dłonie przed górną częścią klatki (układ tułowia: w górę, w przód, bok), biegun łokcia (w przód, w dół, do środka); gryf leży w zgięciach łokci — środek gryfu = łokieć + `zercherCrook` cm wzdłuż dwusiecznej kąta ramię–przedramię, w przód co najmniej `zercherBarFwd` (gryf poza powierzchnią tułowia). Uproszczenie ilustracyjne. */
  zercherHand: [48, 22, 5] as V3, zercherPole: [-1, 0.8, -0.3] as V3, zercherCrook: 8, zercherBarFwd: 11.5,
  /** Sumo z hantlem (101-10): chwyt pod stawem barkowym — zasięg (barek–środek chwytu) prawie prostych rąk i wysunięcie w przód od osi barków, cm (9 cm = ręce ok. 8° od pionu: hantel przed pachwiną, nie w tułowiu — przy 0 cm przenikał miednicę o 4 cm). Uproszczenie ilustracyjne. */
  sumoReach: BODY.uarm + BODY.farm + BODY.hand - 3, sumoFwd: 9,
  /** Nad głową (101-11): gryf/kettlebell leży 1,5 cm za środkiem stopy (nadal nad śródstopiem, stopa ma 25 cm) — ramię nie wychodzi więcej niż 5° przed pion (kontrakt wyjątku barku: „przed pionem to błąd”); stałe przesunięcie, więc tor pozostaje pionowy. */
  overheadBack: 1.5,
  sit: 9, /* wysokość stawu biodrowego nad siedziskiem (pośladek) */
} as const;

const SHIN: ShinRule = { stand: SQUAT.shinStand, perKnee: SQUAT.shinPerKnee, max: SQUAT.shinMax };
/** Biegun łokcia (strona prawa, +z) dla sztangi na plecach przy pochyleniu tułowia `tau` (°): SQUAT.backBarPole z układu tułowia do układu świata. Lewa strona: z ze znakiem minus. */
export function backBarPole(tau: number): V3 { const p = SQUAT.backBarPole; const w = trunkPoint([0, 0, 0], tau, p[0], p[1], 0); return [w[0], w[1], p[2]]; }

/** Wysokość stawu biodrowego i pozycje kolana dla kąta zgięcia kolana K (stopa płasko, kostka w x = 0). */
export function legChain(K: number, rule: ShinRule = SHIN, dz = 0, ankleY: number = BODY.ankleH): { knee: V3; hip: V3; sigma: number } { return legFK(K, rule, [0, ankleY, 0], dz); }

/** Kąt zgięcia kolana, przy którym staw biodrowy jest na wysokości `h` (do skrzyni). */
export const kneeForHipHeight = (h: number, dz = 0): number => solveRoot(K => legChain(K, SHIN, dz).hip[1] - h, 0, 141);

/** Zercher: łokieć i środek gryfu w układzie tułowia (w górę, w przód) — ramię stałe względem tułowia, więc obliczone raz dla pionowego tułowia (ten sam IK co szkielet). */
let zercherMemo: { elbow: [number, number]; bar: [number, number] } | undefined;
export function zercherCrook(): { elbow: [number, number]; bar: [number, number] } {
  if (zercherMemo) return zercherMemo;
  const sh: V3 = [0, BODY.trunk, BODY.shHalf]; const h = SQUAT.zercherHand; const pole = SQUAT.zercherPole;
  const r = ik2(sh, [h[1], h[0], h[2]], BODY.uarm, BODY.farm + BODY.hand, [pole[1], pole[0], pole[2]]); /* tu: x = przód, y = góra */
  const e = r.mid; const a = norm(sub(sh, e)), b = norm(sub(r.end, e)); const bis = norm([a[0] + b[0], a[1] + b[1], 0]);
  const barFwd = Math.max(e[0] + SQUAT.zercherCrook * bis[0], SQUAT.zercherBarFwd); const barUp = e[1] + SQUAT.zercherCrook * bis[1];
  return (zercherMemo = { elbow: [e[1], e[0]], bar: [barUp, barFwd] });
}

export function squatFrame(p: SquatParams, u: number, fault?: Fault): Frame {
  const wallSit = !!p.wall;
  const boxH = p.box;
  const Kend = boxH !== undefined ? kneeForHipHeight(boxH + SQUAT.sit, Math.abs(p.stance - BODY.hipHalf)) : p.depth;
  const K = Kend * ease(u);
  const rule = p.shin ?? SHIN; const dzL = Math.abs(p.stance - BODY.hipHalf);
  /* błąd „pięty”: stopa pochylona palcami w dół, kostka wyżej (palce zostają na podłodze) */
  const lift = Math.min(15, (fault?.m.heelLift ?? 0) * (fault?.w ?? 0)); const pitch = lift > 0 ? -Math.asin(lift / (BODY.heelBack + BODY.toeFwd)) * 180 / Math.PI : 0;
  const ankleY = lift > 0 ? BODY.ankleH * Math.cos(rad(pitch)) - BODY.toeFwd * Math.sin(rad(pitch)) : BODY.ankleH;
  const ch = legChain(K, rule, dzL, ankleY);
  const ankX = 0; const mid = SQUAT.midfoot;
  const ankles: Record<'R' | 'L', V3> = { R: [ankX, ankleY, p.stance], L: [ankX, ankleY, -p.stance] };

  let hip = ch.hip;
  let ankleX = ankX;
  if (wallSit) {
    /* siad przy ścianie: podudzie pionowo, miednica przy ścianie (stała), stopy wysuwają się do przodu */
    const hx = 0; const sinK = Math.sin(K * Math.PI / 180), cosK = Math.cos(K * Math.PI / 180); const cg = Math.cos(Math.asin(Math.min(0.9, dzL / (BODY.thigh + BODY.shank))));
    hip = [hx, BODY.ankleH + BODY.shank * cg + BODY.thigh * cg * cosK, 0]; ankleX = hx + BODY.thigh * cg * sinK;
    ankles.R = [ankleX, BODY.ankleH, p.stance]; ankles.L = [ankleX, BODY.ankleH, -p.stance];
  }
  const hipC = (): V3 => hip;

  const tauSched = (): number => SQUAT.tauBody[0] + (SQUAT.tauBody[1] - SQUAT.tauBody[0]) * ease(u);
  /** 101-12: pochylenie tułowia dla ciężaru niesionego w układzie tułowia (goblet, landmine, hantle, ręce przed sobą, guma): ślad ciężaru ma być PROSTĄ między pozycją na górze (harmonogram) a na dole (bez „kolana” i zawróceń);
   *  τ w klatkach pośrednich dobiera się tak, by punkt leżał na tej prostej. Bez tego tor był łamaną (szybki ruch w tył w pierwszej połowie, potem pion). */
  const straightTau = (fn: (h: V3, t: number) => V3, t0: number = SQUAT.tauBody[0], t1: number = SQUAT.tauBody[1]): number => {
    if (wallSit) return tauSched();
    const p0 = fn(legChain(0, rule, dzL, ankleY).hip, t0), p1 = fn(legChain(Kend, rule, dzL, ankleY).hip, t1); const ex = p1[0] - p0[0], ey = p1[1] - p0[1];
    const f = (t: number): number => { const q = fn(hipC(), t); return (q[0] - p0[0]) * ey - (q[1] - p0[1]) * ex; };
    const guess = t0 + (t1 - t0) * ease(u); /* prosta przecina łuk ciężaru w dwóch punktach — bierzemy pierwiastek najbliższy harmonogramowi */
    for (let d = 0; d <= 40; d += 0.5) for (const sg of [-1, 1]) { const a = guess + sg * d, b = a + sg * 0.5; if (f(a) === 0) return a; if (f(a) * f(b) < 0) return solveRoot(f, Math.min(a, b), Math.max(a, b)); }
    return guess;
  };
  const props: Prop[] = []; const info: Record<string, V3> = {}; const contacts: Contact[] = [];
  props.push({ k: 'floor', x0: -95, x1: 120 });
  let tau = 0; let load: V3 | null = null;
  const gh = SQUAT.gripHalf; const armsHeld = (g: V3, half: number, pole: V3, lower?: number) => ({ R: { grip: [g[0], g[1], half] as V3, elbowPole: [pole[0], pole[1], pole[2]] as V3, lower }, L: { grip: [g[0], g[1], -half] as V3, elbowPole: [pole[0], pole[1], -pole[2]] as V3, lower } });
  let arms: PoseIn['arms'];
  const target = (off: number) => ankX + mid + off;
  const barAt = (kind: 'high' | 'front', t: number, off: number = SQUAT.barFront, up = 1): V3 => kind === 'high' ? trunkPoint(hipC(), t, BODY.trunk - 3, -SQUAT.barBack.high, 0) : trunkPoint(hipC(), t, BODY.trunk + up, off, 0);
  const balanceTau = (anchor: (t: number) => V3, off: number): number => wallSit ? 0 : solveRoot(t => anchor(t)[0] - target(off), -5, 80);
  const barOff = p.smith ? -14 : (p.barBack ?? 0);

  switch (p.load) {
    case 'highBar': {
      tau = balanceTau(t => barAt('high', t), barOff); load = barAt('high', tau);
      arms = armsHeld(load, gh.highBar, backBarPole(tau)); break;
    }
    case 'frontBar': {
      tau = balanceTau(t => barAt('front', t, SQUAT.barFront, SQUAT.barFrontRackUp), barOff); load = barAt('front', tau, SQUAT.barFront, SQUAT.barFrontRackUp);
      arms = armsHeld(load, gh.frontBar, SQUAT.frontPole, SQUAT.frontLower); break;
    }
    case 'zercher': {
      const zc = zercherCrook();
      const anc = (h: V3, t: number) => trunkPoint(h, t, zc.bar[0], zc.bar[1], 0);
      /* góra: lekki odchył (−5°, jak dotąd); dół: gryf nad śródstopiem; pomiędzy — prosta (101-12) */
      tau = straightTau(anc, -5, solveRoot(t => anc(legChain(Kend, rule, dzL, ankleY).hip, t)[0] - target(0), -5, 80)); load = anc(hipC(), tau);
      const hand = trunkPoint(hipC(), tau, SQUAT.zercherHand[0], SQUAT.zercherHand[1], 0); const pl = trunkPoint([0, 0, 0], tau, SQUAT.zercherPole[0], SQUAT.zercherPole[1], 0);
      arms = armsHeld(hand, SQUAT.zercherHand[2], [pl[0], pl[1], SQUAT.zercherPole[2]]); break;
    }
    case 'overhead': {
      tau = 8 + 14 * ease(u); const sh = trunkPoint(hipC(), tau, BODY.trunk, 0, 0);
      const L = BODY.uarm + BODY.farm + BODY.hand - 0.05; const dx = target(-SQUAT.overheadBack) - sh[0]; const dy = Math.sqrt(Math.max(0, L * L - dx * dx - (gh.overhead - 19) ** 2));
      load = [sh[0] + dx, sh[1] + dy, 0]; arms = armsHeld(load, gh.overhead, [0, 0, 0.1]); break;
    }
    case 'goblet': {
      const anc = (h: V3, t: number) => trunkPoint(h, t, BODY.trunk - 12, 16.5, 0);
      tau = wallSit ? 0 : straightTau(anc); load = anc(hipC(), tau);
      arms = armsHeld(load, gh.goblet, [0.2, -1, 0.5]); break;
    }
    case 'kbRack': {
      tau = balanceTau(t => barAt('front', t), 0); load = barAt('front', tau);
      arms = armsHeld(trunkPoint(hipC(), tau, BODY.trunk - 2, 15, 0), 14, [0.8, -0.6, 0.3], SQUAT.rackLower); break;
    }
    case 'kbOverhead1': {
      tau = tauSched() * 0.7; const sh = trunkPoint(hipC(), tau, BODY.trunk, 0, BODY.shHalf);
      const L = BODY.uarm + BODY.farm + BODY.hand - 0.05; const dx = (ankX + mid - SQUAT.overheadBack) - sh[0];
      load = [sh[0] + dx, sh[1] + Math.sqrt(Math.max(0, L * L - dx * dx)), BODY.shHalf];
      arms = { R: { grip: load, elbowPole: [0, 0, 0.1] }, L: { grip: add(trunkPoint(hipC(), tau, BODY.trunk - 6, 24, 0), [0, 0, -14]), elbowPole: [0.2, -1, -0.5] } }; break;
    }
    case 'dbSides': case 'dbSumo': {
      const sideG = (h: V3, t: number): V3 => { const q = trunkPoint(h, t, BODY.trunk, 0, 0); return [q[0] + 3, q[1] - (BODY.uarm + BODY.farm + BODY.hand - 8), 0]; };
      tau = p.load === 'dbSides' ? straightTau(sideG) : tauSched(); const sh = trunkPoint(hipC(), tau, BODY.trunk, 0, 0);
      if (p.load === 'dbSides') { const g: V3 = sideG(hipC(), tau); load = g; arms = armsHeld(g, BODY.shHalf + 13, [-0.2, -0.2, 1]); }
      else { const g: V3 = [sh[0] + SQUAT.sumoFwd, sh[1] - SQUAT.sumoReach, 0]; load = g; arms = armsHeld(g, 4, [0.1, -0.2, 1]); } /* 101-10: hantel zwisa pionowo pod barkami na prawie prostych rękach (nie tkwi w układzie tułowia) */
      break;
    }
    case 'landmine': {
      const anc = (h: V3, t: number) => trunkPoint(h, t, BODY.trunk - 8, 13, 0);
      tau = straightTau(anc); load = anc(hipC(), tau); arms = armsHeld(load, 5, [0.2, -1, 0.5]); break;
    }
    case 'belt': {
      tau = tauSched(); const sh = trunkPoint(hipC(), tau, BODY.trunk, 0, 0); const g: V3 = [sh[0] + 22, sh[1] - 8, 0];
      load = hipC(); arms = armsHeld(g, 8, [0, -1, 0.6]); break;
    }
    case 'behind': {
      tau = tauSched(); const sh = trunkPoint(hipC(), tau, BODY.trunk, 0, 0); const bx = hipC()[0] - 11.8; const L = BODY.uarm + BODY.farm + BODY.hand - 1;
      const g: V3 = [bx, sh[1] - Math.sqrt(Math.max(1, L * L - (sh[0] - bx) ** 2 - 25)), 0]; load = g; arms = armsHeld(g, 24, [-0.4, -0.2, 1]); break;
    }
    default: { /* bodyweight; z gumą (Band Squat): dłonie przy barkach, guma od stóp do dłoni (stoi się na gumie) */
      const bwG = (h: V3, t: number): V3 => p.band ? trunkPoint(h, t, BODY.trunk - 8, 20, 0) : (() => { const q = trunkPoint(h, t, BODY.trunk, 0, 0); return [q[0] + 54, q[1] - 4, 0] as V3; })();
      tau = wallSit ? 0 : straightTau(bwG);
      if (p.band) { const g = bwG(hipC(), tau); load = g; arms = armsHeld(g, SQUAT.bandHandHalf, [0, -1, 0.7]); break; }
      const sh = trunkPoint(hipC(), tau, BODY.trunk, 0, 0); const g: V3 = [sh[0] + (wallSit ? 22 : 54), sh[1] - (wallSit ? 22 : 4), 0];
      load = g; arms = armsHeld(g, 7, [0, -1, 0.5]);
    }
  }
  const kneeOut0 = p.kneeOut ?? p.toeOut * 2; const kneeOut = fault?.m.kneeOutTo !== undefined ? kneeOut0 + (fault.m.kneeOutTo - kneeOut0) * fault.w : kneeOut0;
  const pose: PoseIn = { pelvis: hipC(), trunkPitch: tau, spineBend: (fault?.m.spineBend ?? 0) * (fault?.w ?? 0), legs: { R: { ankle: ankles.R, toeOut: p.toeOut, footPitch: pitch, kneeOut: kneeOut }, L: { ankle: ankles.L, toeOut: p.toeOut, footPitch: pitch, kneeOut: kneeOut } }, arms: arms! };
  info.load = load!; info.hip = hipC(); info.midfoot = [ankleX + mid, 0, 0];
  if (p.impl === 'db' && p.load === 'dbSides') info.load = [load![0], load![1], BODY.shHalf + 13]; /* hantle po bokach: ślad toru przy hantlu (widok z przodu), nie w osi ciała */

  /* sprzęt */
  const c = load!;
  if (p.load === 'landmine') {
    props.push({ k: 'pivot', from: [SQUAT.landminePivot, 0, 0], to: add(c, [-8, -6, 0]) }); info.bar = c;
  }
  if (p.impl === 'cable' && p.load === 'goblet') props.push({ k: 'cable', from: [SQUAT.cablePulley[0], SQUAT.cablePulley[1], 0], to: c });
  if (p.load === 'belt' && p.impl === 'none') { const w: V3 = [hipC()[0] + 4, Math.max(hipC()[1] - 36, 14), 0]; props.push({ k: 'chain', from: hipC(), to: w }, { k: 'kettlebell', c: [w[0], w[1] + 10, 0], side: 'C', r: 6, held: false }); }
  if (p.band && p.load === 'bodyweight') for (const sg of [1, -1]) props.push({ k: 'band', from: [info.midfoot[0], 0, sg * (p.stance - SQUAT.bandFootIn)], to: [c[0], c[1], sg * SQUAT.bandHandHalf] }); /* dwie gumy, po jednej na rękę: spod stopy do dłoni przy barku */
  if (p.impl === 'barbell' && p.load !== 'dbSides' && p.load !== 'kbRack' && p.load !== 'landmine') {
    props.push({ k: 'barbell', c, held: p.load !== 'zercher' });
    info.bar = c;
    if (p.band) props.push(p.reverse ? { k: 'band', from: [info.midfoot[0] + barOff, SQUAT.bandHang, 0], to: c, bar: true, hang: true } : { k: 'band', from: c, to: [info.midfoot[0] + barOff, 0, 0], bar: true }); /* dolny zaczep gumy stały */
    if (p.chain) props.push({ k: 'chain', from: c, to: [c[0], 0, 0], bar: true });
    if (p.smith) props.push({ k: 'rail', x: c[0], h: 200 });
    if (p.load === 'highBar') contacts.push({ body: 'torso', equip: 'bar', tol: 1.6 });
    if (p.load === 'frontBar') contacts.push({ body: 'torso', equip: 'bar', tol: 2.6 }, { body: 'uarm', equip: 'bar', tol: 3.2 });
    if (p.load === 'zercher') contacts.push({ body: 'torso', equip: 'bar', tol: 6 }, { body: 'uarm', equip: 'bar', tol: 6 }, { body: 'farm', equip: 'bar', tol: 6 });
    if (p.load === 'behind') contacts.push({ body: 'thigh', equip: 'bar', tol: 1.5 });
  }
  if (p.impl === 'db' && p.load === 'goblet') props.push({ k: 'dumbbell', c, side: 'R', vertical: true });
  if (p.impl === 'kb' && p.load === 'goblet') props.push({ k: 'kettlebell', c: add(c, [0, 6, 0]), side: 'C' });
  if (p.impl === 'db' && p.load === 'dbSides') for (const s of ['R', 'L'] as const) props.push({ k: 'dumbbell', c: [c[0], c[1], s === 'R' ? BODY.shHalf + 13 : -(BODY.shHalf + 13)], side: s });
  if (p.impl === 'db' && p.load === 'dbSumo') props.push({ k: 'dumbbell', c, side: 'R', vertical: true });
  if (p.impl === 'kb' && p.load === 'kbRack') for (const s of ['R', 'L'] as const) props.push({ k: 'kettlebell', c: trunkPoint(hipC(), tau, BODY.trunk - 2, 15, s === 'R' ? 14 : -14), side: s });
  if (p.load === 'kbRack') contacts.push({ body: 'uarm', equip: 'kb', tol: 2.5 }, { body: 'torso', equip: 'kb', tol: 2.5 }, { body: 'farm', equip: 'kb', tol: 14 });
  if (p.impl === 'kb' && p.load === 'kbOverhead1') props.push({ k: 'kettlebell', c: add(c, [0, 6, 0]), side: 'R' });
  if (p.impl === 'kb' && p.load === 'dbSumo') props.push({ k: 'kettlebell', c: add(c, [0, 0, 0]), side: 'C' });
  if (p.load === 'belt' && p.impl === 'cable') props.push({ k: 'cable', from: [info.midfoot[0], 0, 0], to: hipC() });
  if (boxH !== undefined) { const hx = legChain(Kend, rule, dzL).hip[0]; const bx1 = Math.min(hx + 12, -BODY.heelBack - 6); props.push({ k: 'box', x0: bx1 - 40, x1: bx1, top: boxH }); contacts.push({ body: 'pelvis', equip: 'box', tol: 1.5 }, { body: 'thigh', equip: 'box', tol: 2.5 }, { body: 'torso', equip: 'box', tol: 1.5 }); }
  if (wallSit) { props.push({ k: 'wall', x: hipC()[0] - 10.5, h: 190 }); contacts.push({ body: 'torso', equip: 'wall', tol: 1.5 }, { body: 'pelvis', equip: 'wall', tol: 1.5 }); }
  return mkFrame(pose, props, info, contacts);
}
