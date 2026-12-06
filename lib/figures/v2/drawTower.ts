/*
 * Figury v2 — rysunek kolumny stacji wyciągów (wydzielone z draw.ts przy KO-182 RF 03.12.2026: limit rozmiaru draw.ts w tests/architecture-limits).
 * Kolumna: prostokąt (z boku i z przodu od podłogi do h, z góry kwadrat). Wysięgnik (bloczek poza kolumną, pole `kolumna` wyciągu): poziomy pręt od kolumny
 * do x bloczka na wysokości bloczka — widać go z boku i z góry; z przodu biegnie w głąb, więc zakrywa go kolumna.
 */
import { LAYER, type Prop, type Shape, type View } from './scene';
import type { V2 } from './math';

type Tower = Extract<Prop, { k: 'tower' }>;
const rect = (x0: number, y0: number, x1: number, y1: number): V2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Grubość wysięgnika jako część szerokości kolumny (konwencja rysunku). */
export const TOWER_ARM_T = 0.5;

/** Kształty kolumny (i wysięgnika) w widoku; W = szerokość kolumny (EQUIP.towerW). */
export function towerShapes(pr: Tower, view: View, W: number): Shape[] {
  const zk = LAYER.backEquip * 1000 - 20; const st = { fill: 'frame', a: 0.28, stroke: 'frame', w: 0.6, close: true, z: zk } as const;
  const out: Shape[] = [{ k: 'poly', pts: view === 'side' ? rect(pr.x - W / 2, 0, pr.x + W / 2, pr.h) : view === 'front' ? rect(-pr.z - W / 2, 0, -pr.z + W / 2, pr.h) : rect(-pr.z - W / 2, -pr.x - W / 2, -pr.z + W / 2, -pr.x + W / 2), ...st, id: 'tower' }];
  const a = pr.wysiegnik; if (!a || view === 'front') return out; const t = W * TOWER_ARM_T; const x0 = Math.min(a.x, pr.x), x1 = Math.max(a.x, pr.x);
  out.push({ k: 'poly', pts: view === 'side' ? rect(x0, a.y, x1, a.y + t) : rect(-pr.z - t / 2, -x1, -pr.z + t / 2, -x0), ...st, id: 'towerArm' });
  return out;
}
