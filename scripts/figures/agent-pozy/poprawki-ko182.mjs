// Poprawki anatomii po kontroli KO-182 (recenzja wzrokowa RW1–RW4, decyzja właściciela 03.12.2026 „1B”: naprawiamy wszystko z listy zbiorczej), zakres RB.
// Jedna warstwa nakładana na wynik generatorów rodzin (generator nadal odtwarza plik póz bajtowo — tests/figury-generator-odtwarza.test.ts):
// każda funkcja zmienia pozę ćwiczenia z generatora w miejscu (deterministycznie, ta sama arytmetyka co przy zapisie pliku póz).
// Testy odtwarzające błędy: tests/figury-anatomia-rb.test.ts. Liczby to konwencja rysunku (uproszczenie ilustracyjne), dobrana tak, by walidator kontraktu
// (zakresy stawów, reguły sensu: podpór na prostych rękach, „kolana lekko” ≤ 30°) przechodził.
const kazda = (d, f) => { for (const k of d.klatki) f(k); };

/** Cat-Cow: wyraźny koci grzbiet i wygięcie (było 26° → −16°); pochylenie tułowia dobrane tak, by ręce zostały proste (≤ 15°). */
const CAT_COW = { Z: { 0: 45, 0.5: 5, 1: -35 }, G: { 0: 115, 0.5: 86.5, 1: 60 }, T: { 0: 71, 0.5: 72.5, 1: 71.3 } };

export const POPRAWKI_KO182 = {
  /* kolano zgięte ku głowie (biegun), nogi prawie proste nad biodrami — było: kolano 57° w złą stronę */
  'Toe Touchers': (d) => kazda(d, (k) => { for (const s of ['R', 'L']) { k.nogi[s].kostka = [6, 86, k.nogi[s].kostka[2]]; k.nogi[s].biegunKolana = [-1, 0.3, 0]; } }),
  /* łokieć ku górze (leżenie przodem) — było: ku podłodze, 27° w złą stronę */
  'Dumbbell Lying One-Arm Rear Lateral Raise': (d) => kazda(d, (k) => { k.rece.R.biegunLokcia = [0, 0.5, -1]; }),
  /* łokieć na zewnątrz i w tył, przedramię w linii ramienia — było: łokieć w górę, przedramię opada 15–18° */
  'Cable Reverse Fly': (d) => kazda(d, (k) => { k.rece.R.biegunLokcia = [-0.7, 0.1, 0.7]; k.rece.L.biegunLokcia = [-0.7, 0.1, -0.7]; }),
  'Band Pull Apart': (d) => kazda(d, (k) => { k.rece.R.biegunLokcia = [-0.7, 0.1, 0.7]; k.rece.L.biegunLokcia = [-0.7, 0.1, -0.7]; }),
  'Reverse Pec Deck': (d) => kazda(d, (k) => { k.rece.R.biegunLokcia = [-0.7, -0.15, 0.7]; k.rece.L.biegunLokcia = [-0.7, -0.15, -0.7]; }),
  /* maszyna do łydek: poduszka na barkach (dźwignia „barki”, jak Standing Calf Raise), ręce proste — było: ta sama grafika co Leverage Shrug, drążek przy biodrach */
  'Calf-Machine Shoulder Shrug': (d) => { d.sprzet = d.sprzet.map((g) => (g.rodzaj === 'dzwignia' ? { rodzaj: 'dzwignia', tryb: 'prosta', x: 0, y: 146.2, z: 19, kat: 90, dlugosc: 20, punkt: 'barki', trzyma: 'R' } : g)); },
  /* dwie pionowe prowadnice z uchwytami w dłoniach (po bokach ud, od 45 cm nad podłogą) — z przodu widać uchwyt w obu dłoniach; dłonie idą pionowo, łokcie stałe (reguła rece_proste) */
  'Leverage Shrug': (d) => { d.sprzet = [...d.sprzet.filter((g) => g.rodzaj !== 'dzwignia'), ...[['R', 28.2], ['L', -28.2]].map(([s, z]) => ({ rodzaj: 'dzwignia', tryb: 'prosta', x: 0, y: 45, z, kat: 90, dlugosc: 45, punkt: 'dlonie', trzyma: s }))]; },
  'Cat-Cow': (d) => kazda(d, (k) => { k.zgiecieKregoslupa = CAT_COW.Z[k.u]; k.pochylenieGlowy = CAT_COW.G[k.u]; k.pochylenieTulowia = CAT_COW.T[k.u]; k.miednica[1] = 50.8; }),
  /* tylne kolano 29° (było 14°; reguła „obie_kolana_lekko” ≤ 30°) */
  'Standing Soleus And Achilles Stretch': (d) => kazda(d, (k) => { k.nogi.L.kostka = [-30.5, 7, -10]; }),
  /* dłonie na biodrach — było: dłonie przed klatką, łokcie poziomo w bok („skrzydła”) */
  'Hip Extension with Bands': (d) => kazda(d, (k) => { k.rece.R.chwyt = [2, 98, 19]; k.rece.L.chwyt = [2, 98, -19]; k.rece.R.biegunLokcia = [-1, 0, 0.8]; k.rece.L.biegunLokcia = [-1, 0, -0.8]; }),
  /* łokcie w dół i w tył przy tułowiu — było: start z łokciem 37° w złą stronę, z przodu łokcie rozjeżdżały się do 37 cm */
  'Kneeling High Pulley Row': (d) => kazda(d, (k) => { k.rece.R.biegunLokcia = [-0.6, -1, 0.3]; k.rece.L.biegunLokcia = [-0.6, -1, -0.3]; }),
  /* nogi proste na ławce, kolano ku ławce — było: przeprost ~12° */
  'Seal Row (sztanga)': (d) => kazda(d, (k) => { for (const s of ['R', 'L']) { const n = k.nogi[s]; if (!n) continue; n.kostka = [-97.9, n.kostka[1], n.kostka[2]]; n.biegunKolana = [0, -1, 0]; } }),
};

/** Nakłada poprawki na mapę generatora { ćwiczenie: () => poza } (tylko ćwiczenia z poprawką; reszta bez zmian). */
export function zPoprawkamiKO182(G) {
  for (const [cw, f] of Object.entries(POPRAWKI_KO182)) if (typeof G[cw] === 'function') { const g = G[cw]; G[cw] = () => { const p = g(); f(p); return p; }; }
  return G;
}
