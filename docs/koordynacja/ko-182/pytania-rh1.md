# Pytania merytoryczne RH1 — Pendulum Squat, Lower Back Curl, Dumbbell Seated Box Jump (badacz, 06.12.2026)
Zgłoszenie: sesja RH1 (`docs/koordynacja/polecenia/RH.md` pkt 2, 3, 6). Karta milczy o ustawieniu i przebiegu ruchu.
Szczeble: tabela organizacji w `docs/research/27-wskazowki-zrodla.md:21–146` (plik `docs/research/szczeble-organizacji-2026-11-02.md` nie istnieje w tej kopii repo). Serwis spoza tabeli bez autora z kwalifikacjami → 5.
Reguła (CLAUDE.md, wyjątek dla wskazówek techniki): ustawienie i przebieg ruchu ustalone przy 2 niezależnych źródłach szczebla 4, gdy żadne przeczytane nie przeczy; jedno źródło szczebla 3 → „jedno źródło”; same źródła szczebla 5 → „otwarte” (praktyka tylko przy 2 niezależnych i recenzji).

## 1. Pendulum Squat — oś obrotu i tor ruchu
Karta (`lib/figures/v2/cue-sets.json:2957`): `hack.move`, `sq.kneesToes`, `lp.heels`, błąd `sq.mis.kneesIn` — milczy o osi.

| Twierdzenie | Zgodne źródła (szczebel) | Sprzeczne | Ocena |
|---|---|---|---|
| Oś (wał) ramienia jest wysoko, w górnej tylnej części ramy, przy górnej belce; ramię robocze z jarzmem na barkach odchodzi od wału promieniście | Patent US 6802800 B1, Pendulum Fitness Inc. (twórca maszyny), opis wykonania, akapit „In the preferred embodiment 10, a shaft 30”: „shaft 30 extends horizontally across the upper, rearward part of frame 20 near to the upper beam 22” (4 — dokument producenta; patentu nie ma w tabeli szczebli) | brak | jedno źródło (szczebel 4) |
| Oś nisko, za plecami albo pod plecami | brak źródła | patent (wyżej) | nie rysować |
| Ruch po łuku (nie po prostej szynie) | Fitness Volt (4): „arc-like motion” (sekcja „What is Pendulum Squat?”); patent: ciężary i ramię „travel … along arcuate paths” | brak | ustalone (łuk, nie szyna) |
| Ustawienie: plecy oparte o oparcie, barki pod wałkami, stopy na platformie | Fitness Volt (4, P. Dale, 2022/2024), „How to Do the Pendulum Squat”, kroki 2–3; Generation Iron (4 warunkowo — autor T. Ramos, B.S. Kinesiology, ACSM CPT, 05.07.2025), Setup | brak (StrengthLog, 5 — zgodny) | ustalone |
| Opuszczanie przez ugięcie nóg, co najmniej do ud ok. równolegle (kolana ok. 90°) albo niżej | Fitness Volt (4), Execution: „Aim for 90 degrees at the knees or deeper”; Generation Iron (4), Execution: „past parallel” | brak (StrengthLog, 5: „parallel to the floor or slightly lower”) | ustalone (przedział: od ok. równoległego w dół) |
| Tułów prawie pionowo, plecy przy oparciu przez cały ruch | StrengthLog (5, krok 5: „keep your torso upright”); BodyKore (5, blog producenta bez autora): „torso stays close to upright” | brak | otwarte (tylko szczebel 5) |
| Kierunek łuku w poziomie: tułów w dół i do przodu / biodra prawie pionowo w dół, kolana do przodu nad stopy | Fitness Volt (4): „descending down and forward”; BodyKore (5): „hips drop more or less straight down while your knees move forward over your feet” | częściowo między sobą | część wspólna: ruch głównie w dół; składowa przód/tył — [OTWARTE] |

Obserwacja pomocnicza (nie liczona jako źródło, to rysunek, nie tekst): karta produktu Nautilus Pendulum Squat (Core Health & Fitness, PDF, s. 1) pokazuje ramię z oparciem zwisające od górnej belki wysokiej ramy (wysokość ramy 183 cm), z ciężarami na tylnej części ramy — kierunkowo zgodnie z patentem.

Wniosek dla grafiki: oś obrotu rysować **wysoko, w górnej tylnej części ramy (nad i za barkami/głową ćwiczącego)**, nie nisko za plecami; ramię z oparciem i wałkami obraca się wokół tej osi, więc tor barków to **łuk**, nie ukośna szyna (to rozstrzyga zgłoszenie RW2 „szyna ukośnie” dla Pendulum Squat — prosta szyna jest błędem tej maszyny). Plecy przy oparciu, głębokość co najmniej do ud ok. równolegle. Proporcje łuku (promień, składowa przód/tył) — przybliżenie rysunku, bez liczby w tekście; ocena osi: „jedno źródło” → recenzja niezależna przed statusem gotowe.

## 2. Lower Back Curl — amplituda
Karta (`lib/figures/v2/cue-sets.json:2382`): zestaw ogólny „cobra” (`cobra.hips`, `cobra.control`, błąd `cobra.mis`) — analogia; o wysokości milczy. Katalog (`docs/research/equipment/catalog.json:28216`): unoszenie samej klatki, ręce w bok.

| Twierdzenie | Zgodne źródła (szczebel) | Sprzeczne | Ocena |
|---|---|---|---|
| Leżenie przodem, ręce wzdłuż boków/na boki, klatka unoszona pracą prostowników grzbietu, bez odpychania rękami | Kim i in., J Phys Ther Sci 2014;26(8):1223–1224 (3), „Subjects and Methods”: „their arms at their sides and their head in the midline”; free-exercise-db `Lower_Back_Curl.json` (5), `instructions[1]`: „Do not use your arms to push yourself up.” | brak | jedno źródło (szczebel 3) |
| Zakres: tułów unoszony **tak wysoko, jak się da** (aktywny wyprost), nie symbolicznie | Kim i in. 2014 (3), „Subjects and Methods”: „extend the trunk as far as possible”; Kim i in., J Phys Ther Sci 2015;27(4):1037–1039 (3, ten sam zespół — nie niezależne), ręce skrzyżowane na klatce: „extend the trunk as far as possible” | brak | jedno źródło (szczebel 3; drugi artykuł tego samego zespołu się nie liczy) |
| Klatka odrywa się od podłogi | free-exercise-db (5), `instructions[1]`: „extend your spine lifting your chest off of the ground”; UMass Memorial Health / WebMD Ignite (5 — brak daty, warunek tabeli niespełniony), krok 3 | brak | zgodne ze szczeblem 3 wyżej |
| Biodra i nogi zostają na podłodze | Kim i in. 2015 (3): nogi na leżance w czasie ćwiczenia; analogia (odmiana z podparciem dłoni): ACE Cobra #16 (4), Step 2: „press your hips into the mat or floor”; NASM Floor Prone Cobra (4), Step 2: „Keep your hips and legs relaxed on the floor” | brak | jedno źródło (3) + analogia (2× szczebel 4) |
| Górna granica: bez forsowania przeprostu | NASM Floor Prone Cobra (4), Common Mistakes: „Excessive spinal extension that strains the lower back” (analogia); karta ma już `cobra.mis` | brak | analogia — zgodne z kartą |
| Liczba (cm nad podłogą, stopnie) | brak źródła podającego wartość dla tego ćwiczenia | — | [OTWARTE] — bez liczby |

Wniosek dla grafiki: obecne ok. 7° jest niezgodne z opisem „tak wysoko, jak się da” — uniesienie ma być **wyraźnie widoczne**: mostek i barki wyraźnie nad podłogą, głowa w przedłużeniu tułowia, ręce wzdłuż boków/w bok bez podpierania, **biodra i nogi na podłodze**. Wartość kąta to przybliżenie rysunku (wybór programisty i recenzenta, bez liczby w tekście karty), z górną granicą „bez forsowania przeprostu” (`cobra.mis`). Ocena: „jedno źródło” (szczebel 3) → recenzja niezależna.

## 3. Dumbbell Seated Box Jump — ręce z ciężarem
Karta (`lib/figures/v2/cue-sets.json:1406`): `bj.land`, `jump.drive` („…z zamachem rąk”, `lib/cues/text/pl.json:198`), błąd `bj.mis.stiff`. Wcześniejsze ustalenia: `docs/research/acg-010-015-technika-2026-10-31.md:54–100`.

| Twierdzenie | Zgodne źródła (szczebel) | Sprzeczne | Ocena |
|---|---|---|---|
| Jeden hantel trzymany oburącz przy klatce, siad na ławce przodem do skrzyni (definicja wariantu) | free-exercise-db `Dumbbell_Seated_Box_Jump.json` (5), `instructions[0]`: „Hold a dumbbell to your chest with both hands and seat yourself on the bench facing the box.” | brak | otwarte (jedno źródło szczebla 5; ocena „ustalone” z 31.10 opierała się na szczeblu 4 dla tego zbioru — nieaktualna po 02.11) |
| Wersja bez zamachu: dłonie przy klatce | Catalyst Athletics, Seated Box Jump #552 (4), opis: „hold the hands loosely at the chest” (bez obciążenia; zamach rąk jest tam wariantem dowolnym) | Coach „How To Do Box Jumps” (5 — autor dziennikarz, warunek tabeli niespełniony), wersja siedząca bez ciężaru z zamachem rąk | analogia (bez obciążenia) |
| Ciężar przy skoku na skrzynię trzymany przy klatce | Healthline „Box jump” (4 warunkowo — recenzent J. Tipane, CPT, 24.07.2020), sekcja o ciężarze: kettlebell „with both hands at chest level” (skok ze stania) | Healthline, to samo miejsce: „a dumbbell in each hand” — bez wskazania położenia | analogia; położenie dwóch hantli — [OTWARTE] |
| Hantle unoszone nad głowę w locie | **brak źródła** (żadne przeczytane nie opisuje zamachu z ciężarem nad głowę) | definicja wariantu (wyżej) | nie rysować |
| Hantle przy bokach ciała | brak źródła dla tego ćwiczenia | definicja wariantu | nie rysować |

Wniosek dla grafiki: hantle nad głową w locie — **brak źródła, sprzeczne z jedyną definicją wariantu** → do usunięcia. Ręce nie przy bokach, tylko **jeden hantel oburącz przy klatce przez cały ruch** (siad, wybicie, lot, lądowanie, zejście krokiem) — zgodnie z definicją wariantu i kierunkowo z dwoma źródłami szczebla 4 (Catalyst: dłonie przy klatce bez zamachu; Healthline: ciężar oburącz przy klatce w skoku na skrzynię), ale ocena: **otwarte/analogia** (definicja tylko ze szczebla 5) → recenzja niezależna. Tekst `jump.drive` („z zamachem rąk”) w zestawie tego ćwiczenia przeczy wariantowi — zmiana zestawu to osobna pozycja (rejestr twierdzeń), nie część naprawy grafiki; uzasadnienie w `data/zrodla/figury-sens.json:3210` („zestaw zgodny z rysunkiem”) jest do poprawy razem z rysunkiem.

## Źródła (przeczytane 06.12.2026)
- Patent US 6802800 B1 (Pendulum Fitness Inc., 2004) — https://patents.google.com/patent/US6802800B1/en — opis wykonania, akapity „FIG. 1 shows…”, „In the preferred embodiment 10, a shaft 30…”, „…a work arm 50…” — 4 (dokument producenta; do potwierdzenia w tabeli).
- Fitness Volt, Pendulum Squat (P. Dale) — https://fitnessvolt.com/pendulum-squat/ — „What is Pendulum Squat?”, „How to Do the Pendulum Squat” — 4.
- Generation Iron, Pendulum Squat (T. Ramos) — https://generationiron.com/pendulum-squat-exercise-guide/ — Setup, Execution — 4 (warunkowo, spełniony).
- StrengthLog, Pendulum Squat — https://www.strengthlog.com/pendulum-squat/ — „How to Do Pendulum Squats”, kroki 1–5 — 5 (bez autora, spoza tabeli).
- BodyKore, How to Use a Pendulum Squat Machine — https://www.bodykore.com/blog/how-to-use-a-pendulum-machine — opis łuku — 5 (blog sprzedawcy bez autora).
- Nautilus Pendulum Squat, karta produktu — https://www.corehandf.com/cdn/shop/files/Product_Pendulum_Squat_Leverage_Nautilus_Product_Sheet.pdf — s. 1, rysunek — obserwacja, nie liczona.
- Kim i in. 2014 — https://pmc.ncbi.nlm.nih.gov/articles/PMC4155224 — „Subjects and Methods” — 3.
- Kim i in. 2015 — https://pmc.ncbi.nlm.nih.gov/articles/PMC4433971 — „Subjects and Methods” — 3 (ten sam zespół).
- free-exercise-db — https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lower_Back_Curl.json i …/Dumbbell_Seated_Box_Jump.json — `instructions` — 5.
- ACE Cobra #16 — https://www.acefitness.org/resources/everyone/exercise-library/16/cobra/ — Step 1–2 — 4 (analogia).
- NASM Floor Prone Cobra — https://www.nasm.org/resource-center/exercise-library/floor-prone-cobra — Step 2, Common Mistakes — 4 (analogia).
- UMass Memorial Health, Prone Multifidus Activation (WebMD Ignite) — https://www.ummhealth.org/health-library/prone-multifidus-activation-strength — krok 3 — 5 (brak daty).
- Catalyst Athletics, Seated Box Jump — https://www.catalystathletics.com/exercise/552/Seated-Box-Jump/ — opis — 4.
- Healthline, Box jump — https://www.healthline.com/health/fitness-exercise/box-jump — sekcje o ciężarze i wersji siedzącej — 4 (warunkowo, spełniony).
- Coach, How To Do Box Jumps — https://www.coachweb.com/leg-exercises/6458/how-to-do-box-jumps — wersja siedząca — 5 (autor bez kwalifikacji).
- Niedostępne: powerliftingtechnique.com (403), ExRx (403), muscleandstrength (403), barbend pendulum squat (404).

## Otwarte pytania
- [OTWARTE] Pendulum Squat: drugie niezależne źródło szczebla ≤ 4 dla położenia osi (instrukcja producenta maszyny z opisem tekstowym); składowa przód/tył łuku barków.
- [OTWARTE] Lower Back Curl: liczba (cm/stopnie) uniesienia — żadne przeczytane źródło jej nie podaje; drugie źródło szczebla ≤ 4 dla samego ćwiczenia (ręce bez podparcia).
- [OTWARTE] Dumbbell Seated Box Jump: drugie źródło (szczebel ≤ 4 albo niezależne 5) dla wariantu z hantlem przy klatce; ocena „ustalone” w `docs/research/acg-010-015-technika-2026-10-31.md:73–74` do przeglądu, bo opiera się na free-exercise-db liczonym wtedy jako szczebel 4.
- Szczebel patentu producenta (dokument techniczny, nie instrukcja ćwiczenia) — do potwierdzenia przez koordynatora.
