# RH1b / RH1c — dokończenie RH1 (KO-188) po przekazaniu RH1 (709db147, limit kontekstu)
Rola: programista. Repo trening. Baza: `figury/anatomia-rh1` @ 709db147. Gałęzie: RH1b → `figury/anatomia-rh1b`, RH1c → `figury/anatomia-rh1c`.
Koordynator: session_01BM51ogvGoECA4D56kkmQ8J (raporty i STOP tylko tam).
Najpierw przeczytaj: `git show origin/koordynacja:docs/koordynacja/polecenia/RH.md` (zasady werdyktów i wspólne zasady RA-RB) oraz na swojej gałęzi `docs/research/figury-ko182-niepewne-rh1.md` (werdykty RH1 i „Zostało”), `tests/figury-ko182-rh1.test.ts`.
Werdykty zapisuj w osobnym pliku: `docs/research/figury-ko182-niepewne-rh1b.md` / `-rh1c.md` (ta sama tabela), plik RH1 zostaw bez zmian (uniknięcie konfliktu). Druga sesja pracuje równolegle — nie dotykaj jej rodzin.

## RH1b — trzy poprawki otwarte (rodziny leg_machine, squat-maszyny, calf_raise; wspólne gear.ts tylko jak niżej)
1. Hack Squat — prowadnica 65° wzdłuż oparcia (wzór: naprawa Lying Machine Squat 2e1fb35b). DECYZJA KOORDYNATORA (KO-189, 06.12.2026): wolno rozszerzyć zakres kąta dla dźwigni typu „prosta” OSOBNĄ stałą w lib/figures/v2/gear.ts (np. PROWADNICA_KAT), BEZ zmiany BENCH_KAT ławki; test, że ławki i inne dźwignie rysują się bajtowo tak samo. Wartości z przekazania RH1: x −36,5, y 122,1, z 19, długość 29,5, punkt barki, kąt −65.
2. Belt Squat Machine — dźwignia 33 cm z osią w powietrzu przecina udo, brak pasa, dłonie trzymają powietrze. Cel: pas na biodrach połączony z obciążeniem pod/za ćwiczącym (łańcuch/lina w dół), bez pręta przez udo; dłonie na uchwytach maszyny, jeśli schemat sprzętu je ma — inaczej opisz. Zgodnie z kartą ćwiczenia; jeśli karta milczy o szczegółach (np. gdzie jest obciążenie), wybierz rysunek najprostszy i opisz to w werdykcie jako uproszczenie.
3. Siedzące wspięcia (Seated Calf Raise (hantle), Dumbbell Seated One-Leg Calf Raise i inne siedzące z listy RH1) — przednia część stopy (podstawa palców) na podwyższeniu, nie czubek buta (karta calf.seatedEdge); w dole pięta poniżej palców (rozciągnięcie, karta calf.move). Hantel na udzie (naprawa RG 29dd9ce5, test tests/figury-anatomia-hantel.test.ts) musi zostać.

## RH1c — pozycje jeszcze nieobejrzane + regresje olimpijskie
4. Pkt 7 RH: Side-Lying Quad Stretch (nieczytelny, 50%), Gastrocnemius Calf Stretch (widok z przodu, 40%).
5. Pkt 8 RH: Clean and Press (start z kolan, 50%), Thruster (hantle) (zmienia rzut, 50%), Yoke Walk (talerz na wysokości głowy, 40%).
6. Pkt 9 RH: Single Leg Hip Thrust — znacznik toru pod ciałem (kosmetyka arkusza).
7. Pkt 10 RH: pozostałe rodziny RH1 z szeroką sztangą (olympic, lunge, calf_raise, thruster, plyo) — klatka u=1 z przodu na nowych arkuszach (arkusz poprawiony w 38c84546).
8. Regresje po RE (f1d5d97f), wykryte przez RC — BŁĄD do naprawy: tests/figury-olympic-przygotowanie (Clean Shrug / Snatch Shrug — uniesienie barków zaczyna się przed u=0,9: 1,4 cm przy u 0,898; 1,7 przy 0,866) oraz tests/figures-v2-olympic-petla (Block Power Clean — staw kąta knee zamiast hip). Założeń testów nie zmieniaj.
Nie ruszaj calf_raise ani leg_machine (RH1b).

Przed pushem: testy zmienionych plików pojedynczo `--runInBand` + `npm run verify:lekkie`. Kontekst: powyżej ok. 30% okna kończ (commit, STAN-AGENTA.md, push, raport z listą „Zostało”). Po pushu: send_message do koordynatora — PRZEKAZANIE (gałąź, SHA, tabela werdyktów, rodziny ukryte do RD, pliki wspólne, nowe czerwone) i ZAKOŃCZ turę.
