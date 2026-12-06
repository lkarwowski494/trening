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

## RH1d — dokończenie RH1c (po przekazaniu RH1c 91946be7, limit kontekstu)
Baza: `figury/anatomia-rh1c` @ 91946be7. Gałąź: `figury/anatomia-rh1d`. Werdykty: `docs/research/figury-ko182-niepewne-rh1d.md` (pliki rh1/rh1c bez zmian). Rodziny: back_extension, plyo, mobility (tylko konfiguracja widoku), olympic/thruster (tylko pkt 4, gdy przyjdzie wynik badacza). Nie ruszaj leg_machine ani calf_raise (RH1b).
1. Lower Back Curl (back_extension) — BŁĄD (KO-190, `docs/koordynacja/ko-182/pytania-rh1.md` pkt 2 na gałęzi koordynacja): tułów unosi się wyraźnie (mostek i barki nad podłogą, głowa w linii tułowia), biodra i nogi na podłodze, ręce wzdłuż boków, bez forsowania przeprostu (cobra.mis); dziś pochylenie 90→83°. Liczby kąta źródła nie podają — przybliżenie nazwij w werdykcie. Generator scripts/figures/agent-pozy/back_extension.mjs → `run.mjs --rodzina back_extension --zastosuj`, `odtwarzanie-poz.mjs back_extension`; pozy błędu mają się różnić.
2. Dumbbell Seated Box Jump (plyo) — BŁĄD (KO-190, pytania-rh1.md pkt 3): hantel trzymany oburącz przy klatce przez cały ruch, bez zamachu — nazwane UPROSZCZENIE z wersji bazowej (potwierdzi RD). Generator scripts/figures/agent-pozy/plyo.mjs (dziś hantle nad głową w u≈0,57–0,71 z przodu). Tekstu karty jump.drive NIE zmieniaj (backlog); gdy test spójności karta–rysunek zaprotestuje — opisz, nie osłabiaj.
3. Side-Lying Quad Stretch — WADA RZUTU (RH1c): podudzie zgina się wzdłuż osi kamery; dodaj widok z góry, jeśli konfiguracja widoków na to pozwala (wzór: The Straddle na liście rozszerzeń widoków, commit 51095a06 z RB); jeśli wymaga zmian silnika — opisz i zostaw.
4. (Gdy koordynator przyśle wynik badacza) Clean and Press — miejsce startu; Thruster (hantle) — chwyt. Do tego czasu nie ruszaj.
Uwaga RH1c: tests/figures-v2-zgodnosc-wsteczna.test.ts ma 73 czerwone odciski już na bazie — `ZLOTE_ZAPISZ=1` przepisze cudze; uaktualniaj tylko wpisy swoich zmienionych póz.

## RH1e — domknięcie RH1b (po przekazaniu RH1b 394a6ed4, limit kontekstu)
Baza: `figury/anatomia-rh1b` @ 394a6ed4. Gałąź: `figury/anatomia-rh1e`. Werdykty RH1b: `docs/research/figury-ko182-niepewne-rh1b.md` (nie zmieniaj werdyktów; dopisz tylko commity). Rodziny: leg_machine, calf_raise (i ich testy). Pułapka RH1b: leg_machine.json / calf_raise.json zapisuj `JSON.stringify(o,null,1)+"\n"`.
Nowe czerwone po celowych naprawach RH1b (KO-188/189/190, 06.12.2026). Zasada CLAUDE.md: decyzja odwracająca stan pilnowany testem zmienia ten test w tym samym commicie — opis zmiany w teście z datą i numerem KO; NIE osłabiaj (nowa asercja ma pilnować nowego stanu równie ostro, np. podstawa palców na krawędzi zamiast czubka).
1. tests/figury-generator-odtwarza.test.ts — calf_raise `generuj()` ≠ plik póz: generator ma stare pozy siedzące → popraw GENERATOR (scripts/figures/agent-pozy/calf_raise*.mjs), żeby odtwarzał nowe pozy (to błąd, nie zmiana testu).
2. tests/figures-v2-planned-acg-calf-raise.test.ts — 4 siedzące: stara miara „palce na podeście / pięta ≥ 2 cm pod krawędzią” → dopasuj do nowej, poprawnej pozy (podstawa palców na krawędzi, pięta ~7 cm niżej w u=0).
3. tests/figures-v2-slad-dzwignia.test.ts — Hack Squat: punkt miednica → barki (zmiana celowa KO-189).
4. tests/figury-p2-r2.test.ts, tests/figury-p2-r4.test.ts — Pendulum: nogi oparcia (oparcia już nie ma, KO-190 — sprawdź na arkuszu, czy brak oparcia jest poprawny wg ko-182/pytania-rh1.md; jeśli ćwiczący „wisi” bez podparcia pleców, a w maszynie oparcie jedzie z ramieniem — narysuj oparcie ruchome zamiast usuwać, jeśli silnik pozwala); Hack Squat: widok z przodu bez dźwigni (punkt barki).
Czerwone już na bazie 709db147/669d9745 (shrug, skrot-v2-wynik, strona-eksport, cel-1-1, spojnosc-karta-rysunek, recenzja-wyjatki, zgodnosc-wsteczna 73…) — nie ruszaj (zrobi scalenie RI).
Przed pushem: zmienione testy pojedynczo `--runInBand` + `npm run verify:lekkie`. Kontekst > ok. 30% → kończ z „Zostało”. Po pushu PRZEKAZANIE do koordynatora i koniec tury.
