# RH2b / RH2c — poprawki po pytaniach RH2 (KO-188, KO-192)
Rola: programista. Repo trening. Baza: `figury/anatomia-rh2` @ c37bff67. Gałęzie: RH2b → `figury/anatomia-rh2b`, RH2c → `figury/anatomia-rh2c`.
Koordynator: session_01BM51ogvGoECA4D56kkmQ8J (raporty i STOP tylko tam).
Najpierw przeczytaj: `git fetch origin koordynacja && git show origin/koordynacja:docs/koordynacja/polecenia/RH.md` (werdykty, wspólne zasady RA-RB) oraz `git show origin/koordynacja:docs/koordynacja/ko-182/pytania-rh2.md` (ustalenia badacza, 06.12.2026 — źródło każdej poprawki), na swojej gałęzi `docs/research/figury-ko182-niepewne-rh2.md` i `tests/figury-anatomia-rh2.test.ts`.
Werdykty: osobny plik `docs/research/figury-ko182-niepewne-rh2b.md` / `-rh2c.md`; plik rh2 bez zmian. Każda poprawka: test przed, poprawka w generatorze (scripts/figures/agent-pozy/<rodzina>.mjs → run.mjs --zastosuj), arkusz przed/po w powiększeniu, ocena źródła w werdykcie („ustalone” / „jedno źródło” / „praktyka” / „uproszczenie” wg pytania-rh2.md). Tekstów kart nie zmieniaj (rozbieżności karta/katalog → opisz do backlogu). Pozycje z ExRx — badacz nie przeczytał ich ponownie 06.12; oznacz „do potwierdzenia przez RD”.
Uwaga: tests/figures-v2-zgodnosc-wsteczna.test.ts ma czerwone odciski już na bazie — uaktualniaj tylko wpisy swoich zmienionych póz (nie `ZLOTE_ZAPISZ=1` w całości).

## RH2b — pulldown, triceps, forearm (nie ruszaj cable_row ani core_standing)
1. Underhand Lat Pulldown — BŁĄD: łokcie w dół i lekko w tył, blisko tułowia, nie w bok (ustalone).
2. Close-Grip Front Lat Pulldown — BŁĄD: to samo (uproszczenie z wąskiego chwytu + praktyka).
3. Kneeling Cable Triceps Extension — BŁĄD: klęk na podłodze przed ławką, tyłem do wyciągu, łokcie i tył ramion na krawędzi ławki (jedno źródło, ExRx); wysokość wyciągu OTWARTA — zostaw obecną, jeśli pasuje.
4. Dumbbell Lying Pronation, Dumbbell Lying Supination — BŁĄD: leżenie na boku na ławce, ćwiczy ręka górna, łokieć ok. 90°, przedramię oparte na biodrze, ruch to tylko obrót przedramienia (kciuk w górę ↔ w dół) (pronacja ustalone; supinacja i oparcie — jedno źródło). Jeśli silnik nie umie leżenia na boku z ławką — STOP z opisem, czego brakuje.
5. Incline Barbell Triceps Extension — NIE BŁĄD (niski skos ustalony); wpisz werdykt i rozbieżność rekordu katalogu (fedb opisuje 45–75° za głowę) do backlogu docs/21.

## RH2c — cable_row, core_standing (nie ruszaj pulldown, triceps, forearm)
6. Cable Rope Rear-Delt Rows — BŁĄD: na starcie końce liny blisko siebie, przy przyciąganiu rozchodzą się, łokcie wysoko i w bok, na końcu dłonie przed barkami przy twarzy/szyi (jedno źródło + uproszczenie z wersji stojącej na siedzącą — RD potwierdzi). Model liny: backlog docs/21:231 — jeśli rysunek dwóch końców liny wymaga dużej zmiany silnika, zrób ruch rąk/łokci zgodny ze źródłem z obecnym uchwytem i opisz brak liny jako backlog (nie STOP).
7. Bent Press — sprawdź i popraw: ręka prostuje się stopniowo, gdy tułów schodzi w bok pod ciężar; na końcu łokieć zablokowany, ramię pionowo nad barkiem; potem wstanie z zablokowaną ręką; start ze zgiętym łokciem przy barku poprawny (jedno źródło + praktyka). Wpis w tests/figury-anatomia-wyjatki.json i backlog Bent Press — zaktualizuj/usuń zgodnie z wynikiem.
8. Bosu Ball Cable Crunch With Side Bends — BŁĄD: leżenie tyłem na kopule (lędźwie na kopule, pośladki tuż nad podłogą), tułów skłania się w górę wzdłuż linek; siad pionowo bez źródła. Ocena: praktyka/OTWARTE jako twierdzenie — rysunek jako jedyna wersja zgodna z przeczytanymi źródłami; faza skłonów bocznych OTWARTA (zostaw obecną, jeśli jest). Jeśli silnik nie ma kopuły bosu jako podparcia leżącego — STOP z opisem.

Przed pushem: testy zmienionych plików pojedynczo `--runInBand` + `npm run verify:lekkie`. Kontekst: powyżej ok. 30% okna kończ (commit, STAN-AGENTA.md, push, raport z „Zostało”). Po pushu: send_message do koordynatora — PRZEKAZANIE (gałąź, SHA, werdykty, rodziny ukryte do RD, pliki wspólne, nowe czerwone) i ZAKOŃCZ turę.
