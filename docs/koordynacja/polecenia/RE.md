# RE — dokończenie napraw 1B: rwanie/podrzut + Seated Barbell Twist (KO-183)
Rola: programista. Repo trening. Baza: gałąź `figury/anatomia-ramiona` (138d1f4c, przekazanie RA). Nowa gałąź: `figury/anatomia-olimp`.
Wspólne zasady: `git show origin/koordynacja:docs/koordynacja/polecenia/RA-RB-wspolne.md` (obowiązują w całości; zakres plików niżej).

Zakres (pliki: scripts/figures/agent-pozy/rodziny/olympic*.mjs, core_standing.mjs, ich testy; wspólne lib/figures/v2/* tylko gdy konieczne):
1. Clean and Jerk — przeprost łokcia w podciąganiu (RW zbiorczy, WYSOKIE). Diagnoza RA: przejście bieguna łokcia z „dół” (koniec ciągu, u≈0,13) do „przód-do środka” [0,75;−0,3;−0,2] (u≈0,47) przez prawie prostą rękę; 16 wariantów samych biegunów → przenikanie ramię×gryf 0,3–5,8 cm albo łokieć 149,7–150,7° > 149°. Kierunek: osobna klatka kluczowa „podciągnięcie — łokcie wysoko i na boki” w cleanJerk (wzór: Power Clean [0,2;−0,9;0,3] → [0,7;−0,3;0,9] → …). Sprawdź wpływ na u klatek kluczowych (droga najszybszego punktu).
2. Olimpijskie 16–19° (NISKIE, lista: Barbell Snatch, Block Clean/Power Clean/Power Snatch/Snatch, Hang Clean/Snatch, Muscle/Power Snatch, Snatch Pull, Split Snatch) — obejrzyj w powiększeniu; napraw, gdy błąd jednoznaczny (≥70%) i tani; inaczej uzasadnij w PRZEKAZANIU (wpisy w tests/figury-anatomia-wyjatki.json zostają z powodem).
3. Seated Barbell Twist (core_standing.mjs l. ~45/91) — ta sama kopia szablonu „sztanga na plecach” co naprawiona przez RA; użyj helpera chwytPlecy (scripts/figures/agent-pozy/model.mjs) jeśli pasuje.
Bramka 4: zmiana pozy → `node scripts/zrodla-runtime.mjs --write` (rodzina ukryta do recenzji RD) — to oczekiwane. Pliki generowane (data.json, README, docs/19, docs/55, tests/fixtures/pokrycie-katalogu.json) w osobnych commitach „generowane”.
Testy czerwone poza zakresem (lista w przekazaniu RA: odciski, rodziny ukryte, research-quotes) — nie zmieniaj ich założeń; wypisz w PRZEKAZANIU nowe czerwone.
