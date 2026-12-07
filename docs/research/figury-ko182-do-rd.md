# KO-182 — lista dla recenzji niezależnej RD po turze RH (06.12.2026)

Zebrane przy scaleniu RI (`figury/anatomia-scalenie`, decyzje KO-187…KO-193). Źródła wpisów: werdykty `docs/research/figury-ko182-niepewne-rh1.md`, `-rh1c.md`, `-rh1d.md`,
`-rh2.md`, `-rh2b.md` (oraz rh1b/rh1e/rh2c po ich scaleniu) i ustalenia badacza na gałęzi `koordynacja` (`docs/koordynacja/ko-182/pytania-rh1.md`, `pytania-rh1c.md`, `pytania-rh2.md`).
Bez cytatów — cytaty i adresy są w plikach źródłowych. Recenzja obejmuje arkusz z nałożonym śladem toru (L-050); autor ≠ recenzent (L-047). Statusy rodzin i
`docs/research/figury-recenzja.json` nie zostały zmienione.

## Rodziny ukryte do recenzji (bramka 4)

Stan z `tests/fixtures/pokrycie-katalogu.json` po scaleniu (rodzina `ready`, 0 figur z aktualną recenzją). „Ćwiczeń” — w katalogu; „z danymi póz” — figury v2 gotowe do włączenia po recenzji.

| Rodzina | Ćwiczeń | Z danymi póz | Uwaga |
|---|---|---|---|
| `back_extension` | 4 | 3 | nowa w turze RH |
| `cable_row` | 10 | 9 |  |
| `calf_raise` | 13 | 12 |  |
| `core_floor` | 44 | 21 |  |
| `core_standing` | 19 | 16 |  |
| `curl` | 36 | 34 | nowa w turze RH |
| `delt_raise` | 38 | 31 |  |
| `dip` | 5 | 5 |  |
| `forearm` | 13 | 11 | nowa w turze RH |
| `glute_floor` | 7 | 7 |  |
| `hinge` | 32 | 0 |  |
| `hip_bridge` | 11 | 10 |  |
| `kb_ballistic` | 17 | 16 |  |
| `kneeling_hinge` | 2 | 1 |  |
| `leg_machine` | 8 | 6 | nowa w turze RH |
| `lunge` | 24 | 24 |  |
| `mobility_floor` | 22 | 9 |  |
| `mobility_stand` | 36 | 8 |  |
| `olympic` | 25 | 24 |  |
| `plyo` | 28 | 27 |  |
| `pulldown` | 7 | 7 | nowa w turze RH |
| `rotator_cuff` | 8 | 7 |  |
| `row` | 13 | 12 |  |
| `shrug` | 8 | 8 |  |
| `squat` | 25 | 0 |  |
| `strongman` | 10 | 1 |  |
| `thruster` | 3 | 3 | nowa w turze RH |
| `triceps` | 32 | 29 | nowa w turze RH |
| **razem 28 rodzin** | **500** | **341** | po RC: 22 rodziny |

## Do potwierdzenia przez RD

| Ćwiczenie (rodzina) | Co potwierdzić | Rodzaj | Skąd |
|---|---|---|---|
| Lying Machine Squat (leg_machine) | prowadnica liniowa wzdłuż oparcia z poduszką na barkach zamiast dźwigni z osią przed figurą | zmiana sprzętu na rysunku | rh1 (2e1fb35b) |
| Pendulum Squat (leg_machine) | oś wahadła wysoko z tyłu ramy, tor miednicy łukiem; promień 100 cm (rzeczywiste ramię krótsze) | jedno źródło (szczebel 4, dokumentacja producenta), przybliżenie | KO-190 (1), KO-193 |
| Standing Leg Curl (leg_machine) | maszyna schematyczna bez ramy i uchwytów — dłonie trzymają powietrze | uwaga niska (uproszczenie sprzętu) | rh1 |
| Lower Back Curl (back_extension) | uniesienie tułowia 16° nad poziom (barki ok. 14 cm wyżej); wyprost lędźwi rysowany jako wyprost biodra (tułów modelu sztywny); kąt bez liczby w źródle | jedno źródło (szczebel 3), przybliżenie, liczba [OTWARTE] | rh1d, KO-190 (2) |
| Dumbbell Seated Box Jump (plyo) | jeden hantel oburącz przy klatce, bez zamachu | uproszczenie z wersji bazowej (analogia, otwarte); tekst karty `jump.drive` przeczy rysunkowi → backlog | rh1d, KO-190 (3) |
| Side-Lying Quad Stretch (mobility_floor) | nowy widok z góry (pierwsze ćwiczenie rodziny z `top`) | zmiana konfiguracji widoków | rh1d |
| Clean and Press (thruster) | start z podłogi; gryf ok. 11 cm przed kostką (nad przednią częścią śródstopia, nie nad środkiem stopy) | przybliżenie geometrii modelu | rh1d, pytania-rh1c |
| Thruster (hantle) (thruster) | chwyt neutralny przez cały ruch, także nad głową | uproszczenie (obrót do nachwytu bez źródła) | rh1d |
| Clean Shrug, Snatch Shrug, Clean Pull, Snatch Pull (olympic) | barki w górę dopiero po wyproście (regresja po RE naprawiona) | naprawa regresji | rh1c (9a4a67ee) |
| Block Power Clean (olympic) | przyjęcie z kolanem 74°; na górze ciągu biodro zgięte ok. 8° wobec karty „pełny wyprost” (wspólna klatka wyprostu 8 albo 17 z 24 póz — osobne zadanie) | przybliżenie, znana rozbieżność z kartą | rh1c |
| Yoke Walk (strongman) | jarzmo rysowane jako sztanga z talerzami — talerz przy głowie | nazwane uproszczenie (brak sprzętu „jarzmo”) | rh1c |
| Standing Gastrocnemius Calf Stretch (mobility_stand) | zgięcie łokci ok. 63° z opisu generatora; układ jak w zrecenzowanym Wall Calf Stretch | NIE BŁĄD — do potwierdzenia wzrokiem | rh1c |
| Underhand Lat Pulldown (pulldown) | łokcie w dół i lekko w tył, blisko tułowia | ustalone (2× szczebel 4) — tylko ślad toru | rh2b |
| Close-Grip Front Lat Pulldown (pulldown) | jak Underhand | uproszczenie (wariant chwytu) + praktyka (szczebel 5); źródło szczebla ≤ 4 dla nachwytu wąskiego [OTWARTE] | rh2b |
| Kneeling Cable Triceps Extension (triceps) | klęk na podłodze, ramiona na krawędzi ławki, tyłem do wyciągu; wysokość wyciągu [OTWARTE] | jedno źródło (ExRx — odczyt z zapisu w repo, nie powtórzony 06.12) + zgodny szczebel 5 | rh2b, pytania-rh2 |
| Dumbbell Lying Pronation / Supination (forearm) | leżenie na boku, ćwiczy ręka górna; przedramię na biodrze / boku talii | leżenie na boku ustalone; podparcie — jedno źródło (ExRx, nie przeczytany ponownie); rekord katalogu („Prone on a bench”) przeczy → backlog; uda nóg leżących jedna na drugiej przenikały się (figury-p2-r3/r4) — klasa C naprawiona — RJ cb35b0d6 (górna noga na dolnej, styk ok. 0,6 cm, 06.12.2026) | rh2b |
| Incline Barbell Triceps Extension (triceps) | ławka 15° (niski skos) | NIE BŁĄD; liczba 10–20° — jedno źródło; rekord katalogu opisuje inny ruch → backlog | rh2b |
| Barbell / Cable Wrist Curl i 5 wariantów uginań nadgarstków siedząc (forearm) | przedramię oparte na udzie (zgięcie łokcia 108°, przedramię 7° w dół) | naprawa z karty | rh2 |
| Triceps Kickback (triceps) | wolna ręka oparta o udo tuż nad kolanem | naprawa z karty | rh2 |
| High Cable Curl (curl) | tylko widok z przodu (KO-191, `[usuwa]` w docs/18) | zmiana konfiguracji widoków | rh2 |
| Machine Row, Leverage High Row (cable_row); Lat Pulldown (pulldown) | NIE BŁĄD — dźwignia z przodu nie jest rysowana, łokieć łatwo wziąć za dłoń | do potwierdzenia wzrokiem | rh2 |
| Alternating Deltoid Raise (delt_raise) | ślad toru dwóch powtórzeń na jednym arkuszu — NIE BŁĄD (narzędzie) | do potwierdzenia wzrokiem | rh2 |
| Hack Squat (leg_machine) | prowadnica −65° wzdłuż oparcia, poduszka na barkach (zakres `PROWADNICA_KAT`, KO-189) | zmiana sprzętu na rysunku | rh1b (219da6d0) |
| Belt Squat Machine (leg_machine) | pas na biodrach i łańcuch do obciążenia; konstrukcji maszyny i uchwytów nie ma — dłonie przed sobą w powietrzu; miednica po prostej | uproszczenie sprzętu | rh1b |
| Seated Calf Raise (hantle, sztanga, jednonóż, maszyna) (calf_raise) | podwyższenie 10 cm, krawędź pod podstawą palców, rozciągnięcie w dole; stopa sztywna — we wspięciu styk na czubku buta | uproszczenie silnika | rh1b, rh1e (generator odtwarza) |
| Pendulum Squat (leg_machine) | zmiana osi cofnięta (KO-193 b) — rysunek jak przed RH1b; oparcie ruchome w backlogu | bez zmiany — tylko świadomość cofnięcia | rh1e |
| Cable Rope Rear-Delt Rows (cable_row) | końce liny rozchodzą się: start ±6 cm, koniec ±23 cm | jedno źródło (szczebel 4) + ExRx z zapisu | rh2c, pytania-rh2 |
| Bent Press (core_standing) | łokieć prostuje się stopniowo, blokada na końcu; wyjątek zakresu barku 201→212° (pomiar ok. 208°); automat kierunku łokcia (R) w u≈0,65–0,9; tor ciężaru z boku 5,6 cm (figures-v2-tor) | praktyka (szczebel 5) + szczebel 4; wyjątek z pomiarem | rh2c, koordynator 06.12 |
| Bosu Ball Cable Crunch With Side Bends (core_standing) | leżenie tyłem na kopule; tułów startuje ok. 48° od pionu; faza skłonów bocznych [OTWARTE]; głowa względem tułowia szła w przeciwnej fazie do zgięcia kręgosłupa (reguła R2) — klasa C naprawiona — RJ cb35b0d6 (głowa za zgięciem: 12° → 21°, 06.12.2026) | uproszczenie (analogia, szczebel 5) | rh2c |
| Snatch Balance (olympic) | krótkie ugięcie, wybicie nóg (kolano 14°, pięty 15°, palce przy podłodze), zejście pod gryf z łokciami prostującymi się razem z miednicą (136° → 19°); gryf 141 → 138 (ugięcie) → ok. 149 → 143 cm (przechwyt), rozrzut poziomy 9,7 cm; u = 1 to przechwyt w przysiadzie (wstanie z karty nie rysowane — konwencja rodziny); poza błędu `olympic.mis.slowDrop` nie jest rysowana (błąd czasu, brak grupy w danych sensu — bez zmian) | naprawa Ś1 RD2 (WYSOKIE: wyciskanie zza karku) — RK ca0912be + 6e9670c4, recenzja różnicy RD7 | RK (KO-196) |
| Sumo Deadlift (kettlebell) (hinge) | kolano nad stopą przez cały ruch: przy zgięciu ≥ 30° od −2,1 do +0,4 cm od osi stopy (było do −7,1 cm przy wstawaniu); w dole bez zmian (−0,7 cm); kierunek kolana zależny od zgięcia (kneeOutTop 45° → 70°) | naprawa N5 RD2 — RK 8e554496, recenzja różnicy RD7 | RK (KO-196) |

## Backlog wynikający z tury RH (teksty i katalog, bez zmian w tej turze)

- `jump.drive` („z zamachem rąk”) w zestawie Dumbbell Seated Box Jump przeczy rysunkowi; przegląd oceny „ustalone” w `docs/research/acg-010-015-technika-2026-10-31.md`:73–74 (KO-190).
- Rekordy katalogu Dumbbell Lying Pronation i Incline Barbell Triceps Extension opisują inny ruch niż karta i rysunek (rh2b).
- Pełny wyprost bioder na górze ciągu w olympic (wspólna klatka wyprostu), sprzęt „jarzmo” (Yoke Walk) — osobne zadania (rh1c).
