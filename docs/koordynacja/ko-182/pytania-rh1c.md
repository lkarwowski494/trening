# Pytania merytoryczne RH1c — Clean and Press (start), Thruster (hantle) (chwyt) (badacz, 06.12.2026)
Zgłoszenie: sesja RH1c/RH1d (`docs/koordynacja/polecenia/RH.md:24` pkt 8, `docs/koordynacja/polecenia/RH1-dalej.md:27` pkt 4; uwagi recenzji `docs/koordynacja/ko-182/rw4.md:13`). Karta milczy o miejscu startu i o chwycie.
Szczeble: tabela organizacji w `docs/research/27-wskazowki-zrodla.md:21–146` (plik `docs/research/szczeble-organizacji-2026-11-02.md` nie istnieje w tej kopii repo). Serwis spoza tabeli bez autora z kwalifikacjami → 5.
Reguła (CLAUDE.md, wyjątek dla wskazówek techniki): ustawienie i przebieg ruchu ustalone przy 2 niezależnych źródłach szczebla 4; przy sprzeczności wygrywa wyższy szczebel; jedno źródło szczebla 3 → „jedno źródło”; same źródła szczebla 5 → „otwarte” (praktyka tylko przy 2 niezależnych i recenzji). Opisy innych aplikacji treningowych pominięte (nie są źródłem).

## 1. Clean and Press (sztanga) — skąd startuje ruch
Karta (`lib/figures/v2/cue-sets.json:874`): `oly.back` („Na starcie plecy proste, klatka do góry.”), `oly.close` („Sztanga blisko ciała przez cały ciąg.”), `ohp.tall`, błąd `oly.mis` (`lib/cues/text/pl.json:280–284`) — o miejscu startu milczy. Katalog: `fedb: "Clean and Press"` (`docs/research/equipment/catalog.json:13818`). Reguły rysunku: `data/zrodla/figury-sens.json:4618–4626`.

| Twierdzenie | Zgodne źródła (szczebel) | Sprzeczne | Ocena |
|---|---|---|---|
| Sztanga startuje z podłogi: stopy pod sztangą (nad śródstopiem), goleń blisko sztangi, biodra nieco wyżej niż kolana, plecy proste | Fitness Volt (4; M. Magnante, ACE; 03.08.2020, akt. 12.07.2026), „Setup” krok 5: „Pull the slack from the bar before it leaves the floor.”; BarBend (4; M. Dewar, CSCS; akt. 19.11.2024), „How to Do the Clean & Press Step By Step”, krok 2: „Push through the floor to get the load moving upwards.”; Torokhtiy (4; O. Torokhtiy; 19.10.2026), „2. First Pull”: „pushing against the floor rather than pulling it up” | brak | ustalone (3× szczebel 4, różne firmy) |
| Zgodnie także szczebel 5 | free-exercise-db `Clean_and_Press.json` (5), `instructions` (start: sztanga przy goleniach); Generation Iron (5 — autor bez kwalifikacji), Instructions 1: „a barbell placed on the floor”; Coach (5 — autor dziennikarz), Steps: „the bar on the floor in front of you” | brak | zgodne |
| Start z zawisu (sztanga nad kolanami) | Fitness Volt (4), „Hang clean option”: „The hang clean starts with the bar held above the knees, removing the floor-to-knee portion.” — jako uproszczenie do nauki („Regressions and Learning Progression”); BarBend (4), FAQ: „It may be easier to learn this movement from starting the lift from the hang” | — | odmiana/regresja, **nie** wersja bazowa ćwiczenia |
| Start z wysokości kolan (sztanga nieruchomo na wysokości kolan) | brak źródła | wszystkie wyżej | nie rysować |
| Powrót sztangi na podłogę między powtórzeniami | Generation Iron (5), Instructions 11: „lower the bar to your shoulders and back to the floor”; Coach (5), Steps 4 | Fitness Volt (4) i BarBend (4) — milczą (opisują jedno powtórzenie) | otwarte (tylko szczebel 5) |

Wniosek dla grafiki: obecny start z wysokości kolan nie ma źródła. **Pierwsza klatka: sztanga na podłodze** (talerze na ziemi, sztanga nad śródstopiem, goleń przy sztandze, biodra nieco wyżej niż kolana, plecy proste, ręce wyprostowane), potem ciąg blisko ciała → odbiór na barkach → wyciskanie nad głowę. Start z zawisu to osobna, nazwana odmiana do nauki, nie ta karta. Koniec pętli: z góry do barków (Fitness Volt, „Clean and Push Press Finish”: „lowering the bar to the shoulders”), a z barków na podłogę — tylko szczebel 5 ([OTWARTE] jako twierdzenie; dla zamknięcia pętli animacji powrót na podłogę to przybliżenie rysunku zgodne z miejscem startu, bez tekstu w karcie). Ocena: **ustalone**.

## 2. Thruster (hantle) — chwyt
Karta (`lib/figures/v2/cue-sets.json:4646`, zestaw własny): `thruster.dbSetup` („Hantle przy barkach, stopy na szerokość bioder do barków.”, `lib/cues/text/pl.json:491`), `thruster.move`, `thruster.fullExt` — o ułożeniu dłoni milczy. Reguły rysunku: `data/zrodla/figury-sens.json:4604–4610`.

| Twierdzenie | Zgodne źródła (szczebel) | Sprzeczne | Ocena |
|---|---|---|---|
| Przy barkach chwyt neutralny: dłonie zwrócone do siebie, hantle przed barkami, łokcie blisko ciała / lekko przed tułowiem | ACE Squat to Overhead Press #357 (4), krok 1: „Grip one dumbbell in each hand with the palm facing each other and hold them in front of each shoulder”; Healthline „What are thrusters?” (4 warunkowo — recenzent D. Bubnis, M.S., NASM-CPT; 24.07.2018), „How to modify with dumbbells”: „Your palms should be facing each other” | Coach „Dumbbell Squat To Press” (5 — autor bez kwalifikacji; 20.09.2022), form guide: „your palms facing forwards” | ustalone (2× szczebel 4; sprzeczność tylko szczebla 5 — wygrywa wyższy) |
| Zgodnie, niezależnie | Yahoo Health, R. MacPherson, CSCS (04.02.2026; serwis spoza tabeli — nie liczony do pary), Setup: „palms facing inward or angled toward each other”; Oxygen „Dumbbell Squat to Press” (5, bez autora): „palms facing each other” | — | zgodne |
| W wyciskaniu i u góry chwyt dalej neutralny (bez obrotu) | Oxygen (5), wprost: press overhead „keeping your core tight and palms facing each other”; ACE (4) krok 3 i Healthline (4) — opisują wyciskanie bez żadnej zmiany chwytu (milczenie, nie twierdzenie) | brak przeczytanego źródła szczebla ≤ 4 | [OTWARTE] jako twierdzenie (wprost tylko szczebel 5) |
| Hantle obracają się do nachwytu (dłonie do przodu) przy wyciskaniu | **brak źródła** dla tego ćwiczenia (obrót występuje w innych ćwiczeniach — wyciskanie typu „Arnold”, wyciskanie w przysiadzie — analogie, nie liczone; opisy z aplikacji treningowych pominięte) | — | nie rysować |
| Hantle pozwalają na indywidualne ustawienie nadgarstka nad głową | BarBend „Dumbbell Thrusters” (4; M. Dewar, CSCS; 08.08.2023), „Individualized Wrist and Shoulder Positioning”: dumbbells allow „a wide array of wrist angle and overhead positionings” | — | kontekst: brak jednej obowiązkowej orientacji u góry |

Milczą o chwycie (przeczytane): CrossFit „The Thruster” i „The Dumbbell Thruster” (4), Experience Life „How to Do the Thruster” (4), Fitness Volt „Thrusters” (4), BarBend porównanie odmian thrustera (4), Torokhtiy „Thrusters Exercise” (4), Coach „Thruster” (5).

Wniosek dla grafiki: **chwyt neutralny (dłonie do siebie, hantle równolegle do osi barków-przód/tył) przez cały ruch, bez obrotu** — start neutralny jest ustalony (2× szczebel 4), a obrót do nachwytu nie ma żadnego przeczytanego źródła, więc płynny obrót hantli w trakcie ruchu jest do usunięcia. Utrzymanie chwytu neutralnego u góry to wprost tylko szczebel 5 (Oxygen) przy milczeniu źródeł szczebla 4 → w grafice jako nazwane **uproszczenie** (stała orientacja = jedyna wersja niesprzeczna z żadnym przeczytanym źródłem), bez tekstu o chwycie u góry w karcie. Ocena: start — **ustalone**; brak obrotu u góry — **[OTWARTE] jako twierdzenie / uproszczenie w rysunku** → recenzja niezależna.

## Źródła (przeczytane 06.12.2026)
- Fitness Volt, Barbell Clean and Press (M. Magnante, ACE) — https://fitnessvolt.com/barbell-clean-and-press/ — „Setup” kroki 1, 3, 5; „Clean and Push Press Finish”; „Regressions and Learning Progression — Hang clean option” — 4.
- BarBend, Master the Clean & Press (M. Dewar, CSCS) — https://barbend.com/clean-and-press/ — „How to Do the Clean & Press Step By Step” kroki 1–3; „Frequently Asked Questions” — 4.
- BarBend, Clean and Jerk vs Clean and Press (M. Dewar) — https://barbend.com/clean-jerk-vs-clean-press/ — „The Clean and Press” — 4 (o starcie milczy).
- Torokhtiy, Clean and Press: How To, Benefits and Variations (O. Torokhtiy, 19.10.2026) — https://store.torokhtiy.com/blogs/guides/clean-and-press-exercise — „1. Starting Position”, „2. First Pull”, „3. Second Pull” — 4 (artykuł z autorem i datą; ta sama ścieżka `blogs/guides` liczona już w `data/zrodla/cues.json:2597`).
- Generation Iron, Clean and Press (V. Saini, bez kwalifikacji) — https://generationiron.com/clean-press-exercise-guide/ — Instructions 1, 11 — 5.
- Coach, How To Do The Barbell Clean And Press (N. Harris-Fry, dziennikarz; 22.07.2022) — https://coachweb.com/races-events/friday-challenge/2539/clean-and-press — Steps 1–4 — 5.
- free-exercise-db — https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Clean_and_Press.json — `instructions` — 5.
- Experience Life, How to Power Clean (A. Heffernan, CSCS) — https://experiencelife.lifetime.life/?p=20896 — przeczytane, dotyczy power clean (start z podłogi, zawis jako alternatywa) — analogia, nie liczone.
- ACE, Squat to Overhead Press #357 — https://www.acefitness.org/resources/everyone/exercise-library/357/squat-to-overhead-press/ — kroki 1–4 — 4.
- Healthline, What are thrusters? (E. Cronkleton; recenzja D. Bubnis, M.S., NASM-CPT; 24.07.2018) — https://www.healthline.com/health/fitness-exercise/thrusters — „How to modify with dumbbells” — 4 (warunkowo, spełniony).
- BarBend, Dumbbell Thrusters (M. Dewar, CSCS; 08.08.2023) — https://barbend.com/dumbbell-thruster/ — „Individualized Wrist and Shoulder Positioning” — 4.
- BarBend, Dumbbell vs Barbell vs Kettlebell Thrusters (M. Dewar; 28.08.2023) — https://barbend.com/dumbbell-thrusters-vs-barbell-thrusters-vs-kettlebell-thrusters/ — milczy o chwycie — 4.
- CrossFit, The Thruster — https://www.crossfit.com/essentials/the-thruster — „Dumbbell or Kettlebell Thruster” (milczy o chwycie) — 4.
- CrossFit, The Dumbbell Thruster — https://www.crossfit.com/essentials/the-dumbbell-thruster — milczy o chwycie — 4.
- Experience Life, How to Do the Thruster (M. Fazeli Fard, RKC; 19.06.2024) — https://experiencelife.lifetime.life/article/how-to-do-the-thruster/ — „Instructions”, „Variations — Dumbbell Thruster” (milczy o chwycie) — 4.
- Fitness Volt, Thrusters (P. Dale) — https://fitnessvolt.com/thrusters/ — „How to Do Thrusters” (milczy o chwycie hantli) — 4.
- Torokhtiy, Thrusters Exercise (15.10.2026) — https://store.torokhtiy.com/blogs/guides/thrusters-exercise — milczy o chwycie hantli — 4.
- Yahoo Health, squat-to-press (R. MacPherson, BA, CPT, CSCS; 04.02.2026) — https://health.yahoo.com/wellness/fitness/exercise/articles/why-trainers-call-the-squat-to-press-the-ultimate-full-body-exercise-013618731.html — Setup — spoza tabeli (autor z kwalifikacjami; szczebel do potwierdzenia, nie liczony do pary).
- Oxygen, Dumbbell Squat to Press — https://www.oxygenmag.com/video/dumbbell-squat-to-press/?scope=anon — opis — 5 (bez autora).
- Coach, How To Do The Dumbbell Squat To Press (N. Hutchings, bez certyfikatów; 20.09.2022) — https://coachweb.com/2368/dumb-bell-squat-to-shoulder-press — form guide — 5.
- Coach, How To Do The Thruster (H. Bullmore, dziennikarz; 15.03.2024) — https://www.coachweb.com/exercises/full-body-workouts/3228/thruster — „Dumbbell Thruster” (dłonie „facing”, bez kierunku) — 5.
- Niedostępne: ExRx DBThruster (403, Wayback niedostępne dla narzędzia), MasterClass (403), Men's Health AU (odmowa dostępu); Rogue Fitness „Movement Demo: The Dumbbell Thruster” — tylko film, bez tekstu.

## Otwarte pytania
- [OTWARTE] Clean and Press: powrót sztangi na podłogę między powtórzeniami — tylko szczebel 5; szukać szczebla ≤ 4 (np. ExRx przez Wayback innym narzędziem).
- [OTWARTE] Thruster (hantle): orientacja hantli u góry (neutralna vs. dowolna) — wprost tylko szczebel 5; ExRx `Power/DBThruster` (403) do odczytu przez Wayback.
- Szczebel Yahoo Health (serwis spoza tabeli, autorka CSCS) — do decyzji koordynatora; nie zmienia oceny.
