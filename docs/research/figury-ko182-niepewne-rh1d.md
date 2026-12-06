# KO-182 — pozycje „do sprawdzenia” (<70%), sesja RH1d (06.12.2026)

Kontynuacja RH1c (`docs/research/figury-ko182-niepewne-rh1c.md`). Decyzja właściciela KO-188 (06.12.2026): każdą pozycję niepewną rozstrzygamy przed recenzją RD;
decyzje koordynatora KO-190 (06.12.2026) po wyniku badacza (`docs/koordynacja/ko-182/pytania-rh1.md` pkt 2–3, gałąź koordynacja). Kadry: `node scripts/figures/kontrola-anatomii.mjs --out <katalog> --arkusze --wszystkie`,
blok ćwiczenia zrzucony playwright (deviceScaleFactor 2–3) i wycięty w powiększeniu 3×. Test: `tests/figury-ko182-rh1d.test.ts`.

| Ćwiczenie | Zgłoszenie RW | Werdykt | Dowód / kadr | Commit |
|---|---|---|---|---|
| Lower Back Curl | RW2: amplituda ~0 (60%); badacz pkt 2: „tak wysoko, jak się da”, bez forsowania przeprostu | BŁĄD (naprawiony) | Było: tułów 90→83° (barki +6 cm). Teraz uniesienie 16° nad poziom, barki ok. 14 cm wyżej; powiększenie 3×, z boku u=1: mostek i barki wyraźnie nad podłogą, głowa w linii tułowia, ręce wzdłuż boków (dłonie przy biodrach, bez podparcia), miednica i nogi na podłodze. Przybliżenie (wpis PRZYBLIZENIA): liczby źródła nie podają; tułów w modelu jest sztywny, więc wyprost lędźwi rysuje się jako wyprost biodra, a granicę wyznacza zakres biodra modelu (−17°; teraz −16°). Kostki o 1,5 cm niżej (zapas zakresu). Ćwiczenie nie ma póz błędu. Linia kąta zostaje ukryta (pomiar 3D biodra). | ten commit |
| Dumbbell Seated Box Jump | RW3: hantle nad głową w locie; badacz pkt 3: jeden hantel oburącz przy klatce | BŁĄD (naprawiony, nazwane UPROSZCZENIE) | Było: dwa hantle w opuszczonych rękach, nad głową w u≈0,57–0,71. Teraz jeden hantel pionowo (sprzęt `pionowo: true`), dłonie razem przy mostku w każdej klatce (siad, wybicie, lot, lądowanie, amortyzacja); powiększenie 3×, z boku u=0 i u=0,71: hantel przed mostkiem, łokcie zgięte przy tułowiu; z przodu dłonie razem na środku klatki. Wpis PRZYBLIZENIA: uproszczenie z wersji bazowej (ocena badacza: otwarte/analogia) — potwierdza RD. Tekst karty `jump.drive` („z zamachem rąk”) bez zmian — przeczy rysunkowi, backlog (rejestr twierdzeń); test spójności karta–rysunek nie zaprotestował. Inne ćwiczenia plyo bajtowo bez zmian (porównanie poses/plyo.json przed i po). | ten commit |
| Side-Lying Quad Stretch | RH1c: wada rzutu — podudzie zgina się wzdłuż osi kamery z boku | WADA RZUTU (naprawiona konfiguracją) | Dodany widok z góry na liście rozszerzeń widoków ćwiczenia (`EXERCISE_VIEWS` w lib/figures/v2/families.ts, wzór: The Straddle; silnik już rysuje `top`, np. cable_press) — bez zmian silnika i pozy. Powiększenie 3×, z góry u=1: górne kolano zgięte, pięta przy pośladku, dłoń trzyma stopę, kolana jedno przy drugim, dolna noga prosta, druga ręka pod głową. Reszta rodziny mobility_floor tylko z boku. | ten commit |

## Zostało

- Pkt 4 (po wyniku badacza od koordynatora): Clean and Press — miejsce startu; Thruster (hantle) — chwyt.
- Backlog: tekst `jump.drive` w zestawie Dumbbell Seated Box Jump („z zamachem rąk”) przeczy wariantowi z hantlem przy klatce; `data/zrodla/figury-sens.json` („zestaw zgodny z rysunkiem”) do przeglądu razem z tym tekstem.
- Recenzja niezależna (RD, L-047): Lower Back Curl („jedno źródło” szczebla 3), Dumbbell Seated Box Jump (otwarte/analogia), widok z góry Side-Lying Quad Stretch.
