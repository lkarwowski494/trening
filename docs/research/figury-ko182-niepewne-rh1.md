# KO-182 — pozycje „do sprawdzenia” (<70%), sesja RH1 (06.12.2026)

Decyzja właściciela KO-188 (06.12.2026): każdą pozycję niepewną z recenzji wzrokowej KO-182 rozstrzygamy przed recenzją RD. Zakres RH1: squat (rig), leg_machine,
leg_isolation, lunge, calf_raise, back_extension, plyo, olympic, thruster, strongman, mobility_floor, mobility_stand. Kadry: arkusze
`node scripts/figures/kontrola-anatomii.mjs --out <katalog> --arkusze --wszystkie`, blok ćwiczenia zrzucony w powiększeniu 2–5× (playwright, deviceScaleFactor).
Test: `tests/figury-ko182-rh1.test.ts`.

Stan: część pozycji rozstrzygnięta, reszta w „Zostało” (sesja kończy przy limicie kontekstu; kontynuacja od `STAN-AGENTA.md` w przekazaniu).

| Ćwiczenie | Zgłoszenie RW | Werdykt | Dowód / kadr | Commit |
|---|---|---|---|---|
| Back Squat, Goblet Squat (i wszystkie przysiady rodziny squat) | RW1: reguła „kolano nad palcami” ~45° (Back Squat 50°, Goblet 38°) | NIE BŁĄD | Widok z przodu, u=0,571–1: kolana nad stopami, podudzie lekko na zewnątrz jak stopy (obrót 15°). Miara z testu sumo (rzut podudzia na podłogę względem linii stopy) daje 12° w obu, ≤ 20° we wszystkich 23 przysiadach — liczb RW1 nie da się odtworzyć tą miarą; udo względem stopy ~28° wynika z geometrii (biodra węższe niż kostki), nie z kolan na zewnątrz. Strażnik dla całej rodziny w teście. | 72072707 |
| Lying Machine Squat | RW2: szyna maszyny ukośnie (55%) | BŁĄD | Ciało sunie po prostej równoległej do oparcia (42°), a sprzęt był dźwignią obrotową z osią przed figurą (ramię 140 cm do miednicy, przecinało uda). Teraz prowadnica liniowa wzdłuż oparcia z poduszką w poprzek barków (widok z boku, wszystkie 8 klatek). | 2e1fb35b |
| Hack Squat | RW2: jw. | BŁĄD — poprawka otwarta | Ten sam układ (oparcie 65°, oś dźwigni z przodu, ramię przez uda). Prowadnicy 65° nie da się zapisać: kąt dźwigni w schemacie dzieli zakres z ławką (`BENCH_KAT`, −45…90° w lib/figures/v2/gear.ts), potrzebne −65°. Wymaga zmiany wspólnego pliku — do decyzji koordynatora. | — |
| Pendulum Squat | RW2: jw. | NIE BŁĄD (ruch); PYTANIE (położenie osi) | Dźwignia obrotowa = wahadło z nazwy; miednica leży na łuku o promieniu 100 cm wokół osi (±0,1 cm). Karta (zestaw ogólny squatMachine) milczy, gdzie jest oś wahadła (z tyłu nisko czy wysoko) — pytanie do badacza. | — |
| Lower Back Curl | RW2: amplituda ~0 (60%) | PYTANIE MERYTORYCZNE | Tułów unosi się o ok. 7° (pochylenie 90→83°, kręgosłup bez wyprostu), na kadrze ledwo widać. Karta (cobra.hips, cobra.mis) mówi tylko „biodra na podłodze, nie za wysoko”; docelowej amplitudy wyprostu leżąc karta nie podaje — pytanie do badacza. | — |
| Standing Leg Curl | RW2: brak sprzętu (maszyna) | NIE BŁĄD | Powiększenie 5×, u=0,714–1: dźwignia rysowana jako ciemny pręt wzdłuż podudzia (oś na wysokości kolana, poduszka przy kostce — tak jak w maszynie). Uwaga niska: dłonie trzymają powietrze (maszyna schematyczna bez ramy i uchwytów). | — |
| Band Calf Raise | RW2: brak sprzętu (guma) | NIE BŁĄD | Widok z boku, wszystkie klatki: guma jako cienka linia od podeszew do dłoni wzdłuż nóg (karta calf.band). | — |
| Slider Reverse Lunge | RW2: brak sprzętu (slider) | NIE BŁĄD | Powiększenie 5×, u=1: krążek pod palcami tylnej stopy na podłodze (grubość jak prawdziwy ślizgacz, dlatego cienki). | — |
| Belt Squat Machine | RW2: brak sprzętu (pas) | BŁĄD — poprawka otwarta | Powiększenie 5×: dźwignia 33 cm od miednicy do osi zawieszonej w powietrzu przed udami, pręt przecina udo; pasa ani łańcucha nie widać; dłonie trzymają powietrze. | — |
| Seated Calf Raise (hantle) i pozostałe siedzące wspięcia | RW2: stopa tylko palcami na krawędzi (50%) | BŁĄD — poprawka otwarta | Po naprawie RG (hantel na udzie — dobrze), powiększenie 5×, u=0 / 0,5 / 1: podwyższenia dotyka tylko czubek buta, nie przednia część stopy (karta calf.seatedEdge); w u=0 stopa pozioma — pięta nie schodzi poniżej palców, brak rozciągnięcia z karty calf.move. Wymaga przebudowy pozy (obrót stopy wokół podstawy palców, przesunięcie podwyższenia). | — |
| Dumbbell Seated Box Jump | RW3: hantle nad głową w locie | PYTANIE MERYTORYCZNE | Widok z przodu u=0,571–0,714: hantle wysoko nad głową. Karta to zestaw ogólny skoku (jump.drive „z zamachem rąk”); czy z hantlami ręce zostają przy bokach, czy wykonują zamach — karta milczy. | — |
| Luka pokrycia RW2: u=1 widoku z przodu przy szerokich kadrach sztangi | RW2 | WADA ARKUSZA (poprawiona) | Rząd klatek bez zawijania wychodził poza stronę 1700 px (Back Squat: klatka u=1 ucięta); teraz rząd zawija się, a strona ma kodowanie utf-8 (podpis „·”). Back Squat u=1 z przodu po poprawce: kolana nad stopami, łokcie pod gryfem. | 38c84546 |

## Zostało (następna sesja RH1)

- Pkt 7: Side-Lying Quad Stretch (nieczytelny, 50%), Gastrocnemius Calf Stretch (widok z przodu, 40%) — kadry jeszcze nie obejrzane.
- Pkt 8: Clean and Press (start z kolan), Thruster (hantle) (zmienia rzut), Yoke Walk (talerz na wysokości głowy) — nie obejrzane.
- Pkt 9: Single Leg Hip Thrust — znacznik toru pod ciałem (kosmetyka arkusza) — nie obejrzane.
- Pkt 10: pozostałe rodziny RH1 ze sztangą szeroko (olympic, lunge, calf_raise, thruster, plyo) — obejrzeć u=1 z przodu na nowych arkuszach.
- Poprawki otwarte: Hack Squat (zakres kąta prowadnicy — wspólny plik), Belt Squat Machine (pas/dźwignia), siedzące wspięcia (stopa przednią częścią na podwyższeniu, rozciągnięcie w dole).
- Pkt 11 (koordynator 06.12.2026, regresja po RE f1d5d97f, BŁĄD): Clean Shrug / Snatch Shrug — uniesienie barków zaczyna się przed u=0,9 (`tests/figury-olympic-przygotowanie`); naprawić pozę/parametryzację u, bez zmiany założeń testu.
- Pkt 12 (jw., BŁĄD): Block Power Clean — staw kąta knee zamiast hip (`tests/figures-v2-olympic-petla`); naprawić dane, bez zmiany testu.
