/*
 * KO-182 / KO-186 (decyzja właściciela 03.12.2026: „1B”; ustalenia badacza 03.12.2026, docs/koordynacja/ko-182/hantel-wspiecia.md na gałęzi koordynacja), sesja RG:
 * siedzące wspięcia na palce z hantlem — hantel leży na udzie tuż nad kolanem (dłoń na hantlu) i porusza się razem z udem w całym cyklu; nie wisi nad udem i go nie przenika.
 * Ułożenie hantla (pionowo/płasko) OTWARTE w źródłach — test go nie przesądza. Miara: ten sam szkielet i te same bryły kolizji co aplikacja (frameAt, bodyColliders/equipColliders).
 */
import { frameAt, loopSpan, type FigureSpec } from '@/lib/figures/v2';
import { bledyPozy, kontrolowanaSpec, probkiU } from '@/lib/figures/kontrolaAnatomii';
import { GIRTH } from '@/lib/figures/v2/skeleton';
import { EQUIP } from '@/lib/figures/v2/draw';
import { dist, sub, dot } from '@/lib/figures/v2/math';

/** Promień uda w bryłach kolizji (colliders.ts: kapsuła biodro–kolano). */
const R_UDA = (GIRTH.thigh[0] + GIRTH.thigh[2]) / 2;
/** Odstęp powierzchni główki od powierzchni uda: od −0,3 cm (dopuszczalne przenikanie TOL.pen) do 0,5 cm — hantel leży, nie wisi (przed poprawką ok. 1,4 cm). */
const ODSTEP = { min: -0.3, max: 0.5 };
/** „Tuż nad kolanem”: rzut środka hantla na oś uda w ostatnich 25% długości (biodro = 0, kolano = 1). */
const NAD_KOLANEM = { min: 0.75, max: 1 };

const KLUCZE = ['Seated Calf Raise (hantle)', 'Dumbbell Seated One-Leg Calf Raise'];
describe('KO-186 (03.12.2026): siedzące wspięcia z hantlem — hantel leży na udzie tuż nad kolanem i porusza się z udem', () => {
  test.each(KLUCZE)('%s: każda próbka (co 1/80, poza poprawna i pozy błędu) — hantel na górze uda, nad kolanem, bez szczeliny i bez przenikania', (key) => {
    const spec = kontrolowanaSpec(key) as FigureSpec; expect(spec).toBeTruthy();
    const zle: string[] = []; let sprawdzone = 0;
    for (const e of [undefined, ...bledyPozy(spec)]) for (const u of probkiU(loopSpan(spec), 80)) {
      const f = frameAt(spec, u, e);
      for (const p of f.props) { if (p.k !== 'dumbbell') continue; sprawdzone++;
        const L = f.sk.legs[p.side]; const os = sub(L.knee, L.hip); const t = dot(sub(p.c, L.hip), os) / dot(os, os);
        const q = [0, 1, 2].map(i => L.hip[i] + os[i] * Math.max(0, Math.min(1, t))) as [number, number, number];
        const odstep = dist(p.c, q) - R_UDA - (p.r ?? EQUIP.dbHeadR);
        const tag = `${e ?? 'poprawna'} u=${u} ${p.side}`;
        if (t < NAD_KOLANEM.min || t > NAD_KOLANEM.max) zle.push(`${tag}: hantel na ${(t * 100).toFixed(0)}% długości uda (oczekiwane tuż nad kolanem)`);
        if (odstep < ODSTEP.min || odstep > ODSTEP.max) zle.push(`${tag}: odstęp główki od uda ${odstep.toFixed(2)} cm`);
        if (p.c[1] - q[1] < 0.8 * (R_UDA + (p.r ?? EQUIP.dbHeadR))) zle.push(`${tag}: hantel nie leży na górze uda (${(p.c[1] - q[1]).toFixed(1)} cm nad osią)`);
      }
    }
    expect(sprawdzone).toBeGreaterThan(0);
    expect(zle).toEqual([]);
  });
});
