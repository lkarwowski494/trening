# RH1 / RH2 — pozycje „do sprawdzenia” (<70%) z recenzji wzrokowej KO-182 (decyzja właściciela 06.12.2026, KO-188)
Rola: programista (.claude/agents/programista.md). Repo trening. Baza: `figury/anatomia-scalenie` @ 669d9745 (scalone naprawy RA/RB/RE/RF/RG; RC jeszcze może dopisać commity — nie szkodzi). Gałąź: RH1 → `figury/anatomia-rh1`, RH2 → `figury/anatomia-rh2`.
Koordynator: session_01BM51ogvGoECA4D56kkmQ8J (raporty i pytania STOP tylko tam).
Wspólne zasady: `git fetch origin koordynacja && git show origin/koordynacja:docs/koordynacja/polecenia/RA-RB-wspolne.md` — obowiązują w całości (test przed poprawką, arkusze w powiększeniu, pozy błędu, karta ćwiczenia, bramka 4, pliki generowane w osobnych commitach, przed pushem testy zmienionych plików `--runInBand` + `npm run verify:lekkie`). Źródło opisów: `docs/koordynacja/ko-182/rw1.md…rw4.md` (gałąź koordynacja).

Decyzja właściciela (06.12.2026): każdą pozycję niepewną rozstrzygamy przed recenzją RD — nie zostawiamy w zawieszeniu.
Dla KAŻDEJ pozycji z Twojej listy werdykt:
- **BŁĄD** → naprawa wg wspólnych zasad (test odtwarzający z datą 06.12.2026, poprawka, arkusz przed/po);
- **NIE BŁĄD** → jedno zdanie, co widać na kadrze w powiększeniu (kadr, widok, u) i dlaczego to poprawne; jeśli automat ma wpis w tests/figury-anatomia-wyjatki.json — powód tam;
- **PYTANIE MERYTORYCZNE** (karta milczy, a wynik zależy od techniki) → nie zgaduj; opisz pytanie (zleci je koordynator badaczowi);
- **WADA ARKUSZA/AUTOMATU** (nie grafiki) → popraw narzędzie, jeśli małe i w Twoim zakresie, inaczej opisz.
Zapis werdyktów: `docs/research/figury-ko182-niepewne-rh1.md` / `-rh2.md` (tabela: ćwiczenie | zgłoszenie RW | werdykt | dowód/kadr | commit). Bez długich cytatów (tests/research-quotes).
Nie dotykaj rodzin drugiej sesji. Wspólne lib/figures/v2/*.ts tylko gdy konieczne — wtedy opisz i sprawdź, że inne ćwiczenia są bajtowo bez zmian (test).

## RH1 — nogi, maszyny, olimpijskie, plyo, rozciąganie
Rodziny: squat (rig), leg_machine, leg_isolation, lunge, calf_raise, back_extension, plyo, olympic, thruster, strongman, mobility_floor, mobility_stand.
1. Reguła „kolano nad palcami” (próg ~45°): Back Squat 50°, Goblet 38° — czy grafiki są poprawne, czy reguła automatu do korekty (RW1).
2. Hack Squat, Lying Machine Squat, Pendulum Squat — szyna maszyny ukośnie (55%) (RW2).
3. Lower Back Curl — amplituda ~0 (60%) (RW2).
4. Brak sprzętu: Belt Squat (pas), Band Calf Raise (guma), Slider Reverse Lunge (slider), Standing Leg Curl (maszyna) (RW2).
5. Siedzące wspięcia — stopa tylko palcami na krawędzi (50%) — po naprawie RG obejrzyj na nowo (RW2).
6. Dumbbell Seated Box Jump — hantle nad głową w locie (RW3).
7. Side-Lying Quad Stretch nieczytelny (50%); Gastrocnemius Stretch widok z przodu (40%) (RW4).
8. Clean and Press — start z kolan (50%); Thruster (hantle) — zmienia rzut (50%); Yoke — talerz na wysokości głowy (40%) (RW4).
9. Single Leg Hip Thrust — znacznik toru pod ciałem (kosmetyka arkusza) (RW2).
10. Luka pokrycia RW2: ostatnia klatka u=1 widoku z przodu przy szerokich kadrach sztangi — obejrzyj te klatki w rodzinach z listy RH1 (sztanga szeroko).

## RH2 — górna część ciała, przedramiona, core
Rodziny: row, cable_row, pulldown, triceps, curl, forearm, delt_raise, overhead_press, core_standing, core_floor (i rig/gear tylko gdy konieczne).
1. Cable Rope Rear-Delt Rows — dłonie szeroko (60%) (RW1).
2. Machine High Row, Leverage High Row — szerokość chwytu zmienia się w ruchu (55%) (RW1).
3. Lat Pulldown, Underhand Pulldown — łokcie w bok zamiast w dół (55%; w backlogu docs/21 — rozstrzygnij i zaktualizuj wpis) (RW1/RF).
4. Incline Barbell Triceps Extension — ławka ~10°; Kneeling Cable Triceps Extension — klęk na ławce; Triceps Kickback — wolna ręka bez oparcia (RW2).
5. High Cable Curl — rzut nieczytelny (RW2).
6. Barbell Wrist Curl, Cable Wrist Curl — przedramiona nad udami (60%); Dumbbell Lying Pronation / Supination — siad zamiast leżenia (50%) (RW4).
7. Bent Press — łokieć (55%; wpis w wyjątkach i backlog docs/21 — rozstrzygnij i zaktualizuj) (RW3).
8. Bosu Ball Cable Crunch With Side Bends — siedzi pionowo (RW3).
9. Alternating Deltoid Raise — ślad toru przesunięty (wada arkusza) (RW3).

Kontekst: powyżej ok. 30% okna kończ (commit, STAN-AGENTA.md, push, raport). Po pushu: send_message do koordynatora — PRZEKAZANIE (gałąź, SHA, tabela werdyktów z liczbami BŁĄD/NIE BŁĄD/PYTANIE/WADA, rodziny ukryte do recenzji RD, zmienione pliki wspólne, nowe czerwone testy) i ZAKOŃCZ turę.
