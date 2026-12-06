# 55. Pokrycie katalogu ćwiczeń (generowane — nie edytować ręcznie)

Wygenerowano z runtime aplikacji poleceniem `node scripts/pokrycie-katalogu.mjs --write` (te same moduły co ekran karty ćwiczenia i eksport strony). Decyzja właściciela 28.10.2026 (M-B): katalog ma być
regularnie powiększany do pełnego — licznik jest generowany z kodu, zapadka `tests/pokrycie-katalogu.test.ts` (część `npm run verify`) nie pozwala, by „dobre” liczby spadły poniżej `tests/fixtures/pokrycie-katalogu-min.json`
(obniżka tylko świadomie, z polem `powod`; podniesienie po fali prac: `node scripts/pokrycie-katalogu.mjs --podnies-minimum`), a lista kontrolna wydania (`docs/39`) wymaga celu wersji z sekcji „Cele”. Dane ćwiczeń, figur i tekstów skrypt tylko liczy.

Dwa standardy publikacji ćwiczenia (decyzja właściciela 02.11.2026 ~15:30): **Pełna karta** = wskazówki (własne albo zrecenzowany zestaw ogólny wzorca ruchu) + figura v2 w aplikacji + role mięśni; **Pełna karta + błąd** = pełna karta + częste błędy (tekst) + animowany błąd. Dla ćwiczeń mobilności (rozciąganie) pełna karta jest bez ról mięśni (04.11.2026). **Komplet tekstów w języku** = wszystkie zdania karty (wskazówki, animowane błędy, role mięśni) są w słowniku tego języka;
angielski tekst zastępczy nie liczy się jako przekład.

## Sumy

Ćwiczeń w katalogu: **708**.

| Co | Ćwiczeń | Udział |
|---|---:|---:|
| Figura v2 w aplikacji (rodzina gotowa) | 209 | 29,5% |
| Figura v1 w aplikacji (bez v2) | 3 | 0,4% |
| Bez figury w aplikacji | 496 | 70,1% |
| — z czego: dane póz v2 są, rodzina jeszcze niewłączona | 268 | 37,9% |
| — z czego: wyjątek bez animacji (brak źródła techniki, powód w danych) | 186 | 26,3% |
| Animowany błąd | 120 | 16,9% |
| Własne wskazówki (źródłowe) | 310 | 43,8% |
| — z czego z częstymi błędami | 198 | 28% |
| Zestaw ogólny wskazówek wzorca ruchu | 123 | 17,4% |
| Bez tekstu wskazówek | 275 | 38,8% |
| Częste błędy (własne albo zestaw ogólny) | 313 | 44,2% |
| Role mięśni | 513 | 72,5% |
| **Pełna karta** | 187 | 26,4% |
| **Pełna karta + błąd** | 114 | 16,1% |
| Figura z aktualną recenzją ruchu (bramka 4) | 209 | 29,5% |

## Cele wersji

Źródło: `docs/research/pokrycie-cele.json`. Krok listy kontrolnej wydania (`docs/39`): cel wersji osiągnięty albo zgoda właściciela z datą; sprawdzenie: `node scripts/pokrycie-katalogu.mjs --cel <wersja>`.

### Wersja 1.1 — potwierdzony przez właściciela 31.10.2026 (decyzja 2 = A, docs/18); od 09.11.2026 cel każdej metryki = stan końcowy linii 1.1 bez „ciężkich” (decyzja właściciela 09.11.2026, docs/18; symulacja scripts/pokrycie-symulacja.mjs): pelnaKarta 457 (8.11.2026 standard 1 wg decyzji 02.11.2026 ~15:30: 465, po przeniesieniu 9 ćwiczeń do 1.2 — 456)

Cel startowy 1.1 = stan bieżący na dzień wprowadzenia licznika (28.10.2026, integracja-1-1 @ 55ba40cb); wartości docelowe ustali właściciel (ma być więcej niż stan bieżący — katalog jest powiększany do pełnego). 31.10.2026 (scalenie wersja-1-0-1-r2): 33 liczb kompletu kart języków podniesione 524 → 525 do minimum zapadki (przekład bp.elbowsMid z 1.0.1) — nadal cel startowy, liczby docelowe w decyzji 2 właściciela. 01.11.2026 (ZB-025 a): pełna karta liczona wg Z3 (wskazówki własne albo zrecenzowany zestaw ogólny + częste błędy tekst + figura v2 + animowany błąd + role mięśni); symulacja stanu docelowego (4 rodziny z recenzją ruchu, wszystkie 538 zestawów ogólnych zrecenzowanych) daje pełną kartę 90 (stara definicja: 17), więc cel 17 jest spójny (nie za wysoki), ale po Z3 nie jest już wartością oczekiwaną — podniesienie celu (np. do 90) wymaga decyzji właściciela. 02.11.2026 (wpis v2 pull_up i 7 zestawów ogólnych rodziny po próbnej partii recenzji): liczby celu niższe od minimum zapadki podniesione do minimum (jak 31.10.2026) — nadal cel startowy, bez zmiany decyzji 2. 02.11.2026 (P0 integracji): cele figura.zDanymiV2, roleMiesni i komplet tekstów karty w 33 językach obniżone o 1 (532 → 531, 536 → 535, 509 → 508) — ukrycie Wide-Grip Pulldown Behind The Neck zmniejszyło katalog do 708 (decyzja właściciela 02.11.2026); nie jest to spadek jakości. 04.11.2026 (scalenie przekładu P1 i P2, koordynator): 33 liczb kompletu kart języków podniesionych do minimum zapadki — nadal cel startowy, liczby docelowe w decyzji właściciela. 04.11.2026 (T1, przekład API 52 zdań kart delt_raise): 33 liczb kompletu kart języków podniesione do 572 (stan po przekładzie) — nadal cel startowy. 08.11.2026 (Z0, C-1/C-2; decyzja właściciela 02.11.2026 ~15:30 „dwa standardy publikacji”, ~17:00 „pełna karta dla każdego ćwiczenia, dla którego mamy dane” + lista obowiązkowych, 04.11.2026 (4) B mobilność bez ról): pelnaKarta = standard 1 (wskazówki + figura v2 + role mięśni; mobilność bez ról), cel pelnaKarta 465 = 452 ćwiczeń z danymi póz v2 i rolami mięśni albo mobilnością (bez 2 wstrzymanych w V2_WSTRZYMANE) + 13 spośród 51 obowiązkowych (docs/research/pokrycie-1-1-obowiazkowe.json), których ten warunek nie obejmuje (9 bez danych póz: Inverted Row, Nordic Curl, Side Plank, Sissy Squat, Calf Press (leg press), Ab Wheel, Cable Crunch, Meadows Row, Handstand Push Up; 4 z danymi, ale bez ról mięśni: Dead Bug, Hollow Hold, Bird Dog, Medicine Ball Slam — role i pozy dochodzą w D-7); stan w chwili ustalenia: 179 w standardzie 1, 125 w standardzie 2. Pozostałe liczby bez zmian (cel startowy). 09.11.2026 (ZB-053, decyzja właściciela 09.11.2026, docs/18): 9 ćwiczeń bez danych póz wypada z celu 1.1 do 1.2 (lista `poza11`), zostają 4 bez ról mięśni; cel pelnaKarta 456 = 465 − 9 (liczba wynika z listy `poza11`, pilnuje tego test). 09.11.2026 (decyzja właściciela 09.11.2026, docs/18: „Obniżmy próg wyciągając z niego ciężkie.”): cel każdej metryki = wartość w symulowanym stanie końcowym, który nie wymaga nowych badań ani treści (scripts/pokrycie-symulacja.mjs; zgodność celu z symulacją pilnuje tests/cel-1-1-bez-ciezkich.test.ts) — (b) wszystkie rodziny z danymi póz v2 włączone i zrecenzowane (poza V2_WSTRZYMANE) z zestawami ogólnymi zrecenzowanymi, (a) wszystkie karty z tekstem w data/zrodla/cues.json odsłonięte i przetłumaczone w każdym języku, (c) role mięśni dla ćwiczeń, którym dziś brakuje tylko ról; cel nie jest niższy niż minimum zapadki. „Ciężkie” (poza celem, backlog 1.2): ćwiczenia bez tekstu wskazówek w źródłach i bez zestawu ogólnego, bez danych póz v2 albo wymagające nowego ruchu silnika. Zmiany celu (stare → nowe): figura.v2 98 → 533, figura.wAplikacji 151 → 535, animowanyBlad 92 → 264, wskazowki.wlasne 102 → 285, wskazowki.wlasneZBledami 43 → 176, wskazowki.zTekstem 640 → 572, czesteBledyTekst 557 → 451, roleMiesni 508 → 516, pelnaKarta 456 → 457, recenzjaFigur 98 → 533, jezyk.pl i jezyk.en 671 → 631, pozostałe języki 574 (es-419: 572) → 631; figura.zDanymiV2 535 i nazwaLokalna.razem 0 bez zmian. 09.11.2026 (koordynator, tryb nocny, wariant B, do weta właściciela): symulacja nie liczy kart z werdyktem „do poprawy” w figury-recenzja.json (karty; dziś Front Incline Dumbbell Raise i Barbell Incline Shoulder Raise) — pelnaKarta zostaje 457 (karta nie jest pełna do czasu poprawki fidr.move), a metryki zależne od karty własnej spadają o 2 (wskazowki.wlasne 285 → 283, wskazowki.wlasneZBledami 176 → 174, wskazowki.zTekstem 572 → 570, czesteBledyTekst 451 → 449, komplet kart każdego języka 631 → 630); figura.v2, figura.wAplikacji, figura.zDanymiV2 i recenzjaFigur rosną o 1 (rysunek Front Incline Dumbbell Raise po włączeniu delt_raise). Naprawa karty (wariant A) podniosłaby pelnaKarta do 458 — osobne zadanie. 09.11.2026 (lead partii 2, scalenie integracji): Machine Hip Thrust wstrzymany (V2_WSTRZYMANE, recenzja r1 hip_bridge — WYSOKIE prowadnica dźwigni) wypada ze stanu końcowego — figura.v2, figura.wAplikacji, recenzjaFigur, animowanyBlad, wskazowki.zTekstem, czesteBledyTekst i pelnaKarta niższe o 1 (wynik symulacji; wraca po poprawce prowadnicy, backlog docs/21). 09.11.2026 (scalenie integracji 34838fa6 — partia 2 — z partią 3, do weta koordynatora): symulacja na wspólnym stanie po wstrzymaniu Machine Hip Thrust (partia 2) i marszów z gumą Lateral Band Walk, Monster Walk (partia 3, P3-MARSZ w docs/21) — figura.v2 533 → 531, figura.wAplikacji 535 → 533, figura.zDanymiV2 536 → 534, animowanyBlad 263 → 262, wskazowki.zTekstem 569 → 568, czesteBledyTekst 448 → 447, roleMiesni 516 → 517, pelnaKarta 456 → 455, recenzjaFigur 533 → 531; pelnaKarta wraca o 1 po każdej z tych poprawek (ta sama symulacja). 10.11.2026 (scalenie P1 squat/hinge do scal/pociag-2): 9 kart własnych odsłoniętych — cele metryk zależnych od kart własnych podniesione do wyniku symulacji (wynik symulacji, nie zmiana decyzji). 10.11.2026 (scalenie integracji do figury/partia-1, programista scalenia): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie partii 1 (calf_raise, row, curl, chest_fly, overhead_press ready; Standing i Seated Calf Raise w V2_WSTRZYMANE; kb_ballistic planned) i partii 2/3 (Machine Hip Thrust wstrzymany, marsze z gumą wstrzymane) — figura.v2 529, figura.wAplikacji 532, animowanyBlad 259, wskazowki.zTekstem 571, czesteBledyTekst 444, roleMiesni 517, pelnaKarta 453, recenzjaFigur 529, figura.zDanymiV2 534; wskazówki własne i języki (300, 188, 632) z integracji bez zmian. 10.11.2026 (scalenie partii 4 z integracją, do weta koordynatora): symulacja na wspólnym stanie po wstrzymaniu Triceps Dips (ławka) (partia 4, P4-DIP-1, docs/18) — figura.v2 531 → 530, pelnaKarta 455 → 454, recenzjaFigur 531 → 530 (rodziny dip, chest_press_machine, cable_press, back_extension były już w celu jako włączone; wraca o 1 po powrocie ławki). 10.11.2026 (thruster włączony po recenzji r2, partia 4, do weta koordynatora): symulacja na wspólnym stanie — animowanyBlad 257 → 258 (poza błędu oly.mis Clean and Press z rysunku v2 thruster; rodzina była już w celu jako włączona, inne metryki bez zmian: pelnaKarta 454, figura.v2 530). (zdania partii 4 przywrócone 10.11.2026 po przeglądzie scalenia, docs/research/recenzje/pociag-4-scalenie.md) 10.11.2026 (scalenie partii 4 z partiami 1–3 na scal/pociag-4, do weta koordynatora): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie (partie 1–4; wstrzymane: Machine Hip Thrust, Standing i Seated Calf Raise, Triceps Dips (ławka), wzruszenia olympic) — figura.v2 529 → 528, animowanyBlad 259 → 260, pelnaKarta 453 → 452, recenzjaFigur 529 → 528; zmiana wynika z symulacji, nie ze zmiany decyzji. 10.11.2026 (lead partii 2): Plyo Push-Up wstrzymany (V2_WSTRZYMANE, PP-W1) — figura.v2, figura.wAplikacji, recenzjaFigur, animowanyBlad, wskazowki.zTekstem, czesteBledyTekst i pelnaKarta niższe o 1 (wynik symulacji). 10.11.2026 (scalenie partii 2 z partiami 1, 3 i 4 na scal/pociag-4, sesja A2, do weta koordynatora): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie (partie 1–4 + 2; wstrzymane: Machine Hip Thrust, Standing i Seated Calf Raise, Triceps Dips (ławka), Plyo Push-Up, wzruszenia olympic) — figura.v2: 528 -> 527, figura.wAplikacji: 532 -> 531, animowanyBlad: 260 -> 259, czesteBledyTekst: 444 -> 443, pelnaKarta: 452 -> 458, recenzjaFigur: 528 -> 527; zmiana wynika z symulacji, nie ze zmiany decyzji. 10.11.2026 (sesja B partii 5, scalenie figury/partia-5 — forearm, carry, core_hang, kneeling_hinge, rotator_cuff po recenzjach niezależnych — z integracja-1-1 @ dfaeeefe): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie: animowanyBlad 259 → 269, roleMiesni 517 → 524, pelnaKarta 453 → 460; ciężkich 248, (c) 11 (wynik symulacji, nie zmiana decyzji). 10.11.2026 (scalenie partii 5 z partiami 1–4 i 2 na scal/pociag-5, do weta koordynatora): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie (partie 1–5; wstrzymane: Machine Hip Thrust, Standing i Seated Calf Raise, Triceps Dips (ławka), Plyo Push-Up, wzruszenia olympic) — roleMiesni: 524 → 531, pelnaKarta: 458 → 465; zmiana wynika z symulacji, nie ze zmiany decyzji. 10.11.2026 (partia 6, plyo po recenzji r3, scalenie integracji z partią 5 na figury/partia-6, sesja C2, do weta koordynatora): 27 skoków plyo z rysunkiem v2 i wskazówkami — brakuje tylko ról mięśni (grupa (c) symulacji 18 → 45) — roleMiesni: 531 → 558, pelnaKarta: 465 → 492; wynik symulacji, nie zmiana decyzji. 10.11.2026 (partia 7: core_floor i glute_floor włączone po recenzji r2; scalenie integracji 649b0504 do figury/partia-7, sesja D2, do weta koordynatora): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie partii 5 i 7 — animowanyBlad 269 → 274 (5 póz błędu hext.mis.arch glute_floor), roleMiesni 531 → 537 i pelnaKarta 465 → 471 (6 ćwiczeń core_floor z figurą i zestawem zrecenzowanym, którym brakuje tylko ról mięśni, część (c): Dead Bug, Bird Dog, Hollow Hold, Alternate Heel Touchers, Oblique Crunches - On The Floor, Scissor Kick); wynik symulacji, nie zmiana decyzji. 10.11.2026 (scalenie partii 7 — core_floor, glute_floor — z integracją po partii 6 na scal/pociag-6, sesja H, do weta koordynatora): cele = wynik scripts/pokrycie-symulacja.mjs na wspólnym stanie (partie 1–7; grupa (c) 45 + 6 = 51) — roleMiesni: 558 → 564, pelnaKarta: 492 → 498, animowanyBlad 274 (z partii 7); zmiana wynika z symulacji, nie ze zmiany decyzji. 11.11.2026 (W-02, sesja L; karta Front Incline Dumbbell Raise po poprawce fidr.move zrecenzowana niezależnie — werdykt „wyswietlana”, docs/research/recenzje/w02-delt_raise-roznica-audytor-2026-11-11.md): cele = wynik scripts/pokrycie-symulacja.mjs — wskazowki.wlasne 309 → 310, wskazowki.wlasneZBledami 197 → 198, wskazowki.zTekstem 569 → 570, czesteBledyTekst 442 → 443, pelnaKarta 520 → 521; komplet kart języków bez zmian (przekład fidr.move w W-03); wynik symulacji, nie zmiana decyzji. 11.11.2026 (W-02, sesja L; Standing Calf Raise i Seated Calf Raise zdjęte z V2_WSTRZYMANE po recenzji różnicy audytora, docs/research/recenzje/w02-calf_raise-roznica-audytor-2026-11-11.md): cele = wynik scripts/pokrycie-symulacja.mjs — figura.v2 526 → 528, figura.wAplikacji 530 → 531, animowanyBlad 273 → 274, pelnaKarta 521 → 523, recenzjaFigur 526 → 528; wynik symulacji, nie zmiana decyzji. 11.11.2026 (W-02, decyzja KO-042 koordynatora: karta Front Incline Dumbbell Raise ukryta do przekładu fidr.move w 33 językach — W-03; analogia A1, docs/18 08.11.2026): cele = wynik scripts/pokrycie-symulacja.mjs — wskazowki.wlasne 310 → 309, wskazowki.wlasneZBledami 198 → 197, wskazowki.zTekstem 570 → 569, czesteBledyTekst 443 → 442, pelnaKarta 523 → 522 (karta z werdyktem „do poprawy” nie liczy się do zysku); wynik symulacji, nie zmiana decyzji. 11.11.2026 (W-03, sesja T2): przekład fidr.move w 33 językach nałożony, karta Front Incline Dumbbell Raise odsłonięta (odwrócenie KO-042) — cele = wynik symulacji: wskazowki.wlasne 309 → 310, wskazowki.wlasneZBledami 197 → 198, wskazowki.zTekstem 569 → 570, czesteBledyTekst 442 → 443, pelnaKarta 522 → 523.

Cel osiągnięty: **nie** (38 z 47 liczb).

| Metryka | Cel | Stan | Brakuje |
|---|---:|---:|---:|
| figura v2 w aplikacji | 528 | 209 | 319 |
| figura w aplikacji (v2 albo v1) | 531 | 212 | 319 |
| ćwiczenia z danymi figury v2 (włączonymi albo nie) | 534 | 477 | 57 |
| animowany błąd | 274 | 120 | 154 |
| wskazówki (własne lub zestaw ogólny) | 570 | 433 | 137 |
| częste błędy (tekst) | 443 | 313 | 130 |
| role mięśni | 586 | 513 | 73 |
| pełna karta | 523 | 187 | 336 |
| figura z aktualną recenzją ruchu | 528 | 209 | 319 |

## Rodziny ruchu

| Rodzina | Stan | Ćwiczeń | Figura v2 | Dane v2 (niewłączone) | Figura v1 | Własne wsk. | Zestaw ogólny | Bez tekstu | Pełne karty | Recenzja |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `core_floor` | gotowa | 44 | 0 | 21 | 0 | 15 | 0 | 29 | 0 | 0 |
| `delt_raise` | gotowa | 38 | 0 | 31 | 0 | 32 | 0 | 6 | 0 | 0 |
| `curl` | gotowa | 36 | 34 | 0 | 0 | 8 | 28 | 0 | 34 | 34 |
| `mobility_stand` | gotowa | 36 | 0 | 8 | 0 | 10 | 0 | 26 | 0 | 0 |
| `hinge` | gotowa | 32 | 0 | 0 | 0 | 10 | 0 | 22 | 0 | 0 |
| `triceps` | gotowa | 32 | 29 | 0 | 0 | 26 | 3 | 3 | 29 | 29 |
| `bench_press` | gotowa | 30 | 30 | 0 | 0 | 5 | 25 | 0 | 30 | 30 |
| `pushup_plank` | gotowa | 30 | 17 | 1 | 0 | 12 | 8 | 10 | 10 | 17 |
| `plyo` | gotowa | 28 | 0 | 27 | 0 | 8 | 0 | 20 | 0 | 0 |
| `olympic` | gotowa | 25 | 0 | 24 | 0 | 21 | 0 | 4 | 0 | 0 |
| `squat` | gotowa | 25 | 0 | 0 | 0 | 11 | 0 | 14 | 0 | 0 |
| `lunge` | gotowa | 24 | 0 | 24 | 0 | 12 | 0 | 12 | 0 | 0 |
| `overhead_press` | gotowa | 23 | 21 | 0 | 0 | 11 | 10 | 2 | 21 | 21 |
| `mobility_floor` | gotowa | 22 | 0 | 9 | 0 | 9 | 0 | 13 | 0 | 0 |
| `chest_fly` | gotowa | 20 | 17 | 0 | 0 | 3 | 13 | 4 | 16 | 17 |
| `core_standing` | gotowa | 19 | 0 | 16 | 0 | 6 | 0 | 13 | 0 | 0 |
| `sled_throw` | gotowa | 19 | 8 | 0 | 0 | 7 | 3 | 9 | 0 | 8 |
| `kb_ballistic` | gotowa | 17 | 0 | 16 | 0 | 9 | 0 | 8 | 0 | 0 |
| `cardio` | do zrobienia | 16 | 0 | 0 | 1 | 5 | 0 | 11 | 0 | 0 |
| `leg_isolation` | gotowa | 14 | 8 | 0 | 0 | 6 | 3 | 5 | 8 | 8 |
| `calf_raise` | gotowa | 13 | 0 | 12 | 0 | 11 | 0 | 2 | 0 | 0 |
| `forearm` | gotowa | 13 | 11 | 0 | 0 | 1 | 9 | 3 | 9 | 11 |
| `pull_up` | gotowa | 13 | 11 | 0 | 0 | 3 | 8 | 2 | 10 | 11 |
| `row` | gotowa | 13 | 0 | 12 | 0 | 8 | 0 | 5 | 0 | 0 |
| `hip_bridge` | gotowa | 11 | 0 | 10 | 0 | 6 | 0 | 5 | 0 | 0 |
| `cable_row` | gotowa | 10 | 0 | 9 | 0 | 5 | 0 | 5 | 0 | 0 |
| `foam_roll` | do zrobienia | 10 | 0 | 0 | 0 | 8 | 0 | 2 | 0 | 0 |
| `strongman` | gotowa | 10 | 0 | 1 | 0 | 1 | 0 | 9 | 0 | 0 |
| `hip_abd_add` | gotowa | 8 | 4 | 0 | 0 | 1 | 4 | 3 | 4 | 4 |
| `leg_machine` | gotowa | 8 | 0 | 6 | 1 | 4 | 0 | 4 | 0 | 0 |
| `rotator_cuff` | gotowa | 8 | 0 | 7 | 0 | 6 | 0 | 2 | 0 | 0 |
| `shrug` | gotowa | 8 | 0 | 8 | 0 | 5 | 0 | 3 | 0 | 0 |
| `carry` | gotowa | 7 | 7 | 0 | 0 | 2 | 5 | 0 | 5 | 7 |
| `glute_floor` | gotowa | 7 | 0 | 7 | 0 | 5 | 0 | 2 | 0 | 0 |
| `pulldown` | gotowa | 7 | 0 | 7 | 0 | 6 | 0 | 1 | 0 | 0 |
| `chest_press_machine` | gotowa | 5 | 5 | 0 | 0 | 2 | 2 | 1 | 4 | 5 |
| `dip` | gotowa | 5 | 0 | 5 | 1 | 2 | 0 | 3 | 0 | 0 |
| `neck` | do zrobienia | 5 | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| `back_extension` | gotowa | 4 | 0 | 3 | 0 | 1 | 0 | 3 | 0 | 0 |
| `cable_press` | gotowa | 4 | 4 | 0 | 0 | 2 | 2 | 0 | 4 | 4 |
| `core_hang` | gotowa | 4 | 3 | 0 | 0 | 3 | 0 | 1 | 3 | 3 |
| `thruster` | gotowa | 3 | 0 | 3 | 0 | 2 | 0 | 1 | 0 | 0 |
| `kneeling_hinge` | gotowa | 2 | 0 | 1 | 0 | 0 | 0 | 2 | 0 | 0 |

## Języki

Kart z tekstami (wskazówki albo role mięśni): **633**. „Komplet” = karta ma wszystkie teksty w słowniku języka (bez angielskiego zastępczego). Nazwy lokalne: pole jeszcze nie istnieje (nazwy biblioteki są angielskie poza polskim) — 0.

| Język | Kart kompletnych | Kart z brakiem | Brakujących tekstów | Nazwy lokalne |
|---|---:|---:|---:|---:|
| pl | 633 | 0 | 0 | 0 |
| en | 633 | 0 | 0 | 0 |
| cs | 633 | 0 | 0 | 0 |
| sk | 633 | 0 | 0 | 0 |
| hu | 633 | 0 | 0 | 0 |
| ro | 633 | 0 | 0 | 0 |
| bg | 633 | 0 | 0 | 0 |
| hr | 633 | 0 | 0 | 0 |
| sl | 633 | 0 | 0 | 0 |
| sr | 633 | 0 | 0 | 0 |
| lt | 633 | 0 | 0 | 0 |
| lv | 633 | 0 | 0 | 0 |
| et | 633 | 0 | 0 | 0 |
| uk | 633 | 0 | 0 | 0 |
| es | 633 | 0 | 0 | 0 |
| es-419 | 633 | 0 | 0 | 0 |
| pt | 633 | 0 | 0 | 0 |
| pt-BR | 633 | 0 | 0 | 0 |
| de | 633 | 0 | 0 | 0 |
| fr | 633 | 0 | 0 | 0 |
| it | 633 | 0 | 0 | 0 |
| nl | 633 | 0 | 0 | 0 |
| sv | 633 | 0 | 0 | 0 |
| da | 633 | 0 | 0 | 0 |
| nb | 633 | 0 | 0 | 0 |
| fi | 633 | 0 | 0 | 0 |
| tr | 633 | 0 | 0 | 0 |
| el | 633 | 0 | 0 | 0 |
| id | 633 | 0 | 0 | 0 |
| ms | 633 | 0 | 0 | 0 |
| vi | 633 | 0 | 0 | 0 |
| ru | 633 | 0 | 0 | 0 |
| ja | 633 | 0 | 0 | 0 |
| ko | 633 | 0 | 0 | 0 |
| zh-Hant | 633 | 0 | 0 | 0 |

## Ćwiczenia najbliżej pełnej karty

Pełnych kart: 187 (z błędem: 114). Poniżej ćwiczenia, którym brakuje jednego elementu pełnej karty (grupy dłuższe niż 25 — tylko liczba).

- Brakuje tylko: wskazówki (własne albo zrecenzowany zestaw ogólny) — 2: Crucifix, Smith Machine Shoulder Press
- Brakuje tylko: figura v2 w aplikacji — 194
- Brakuje tylko: role mięśni — 18: Backward Medicine Ball Throw, Barbell Rollout from Bench, Double Kettlebell Front Rack Carry, Medicine Ball Scoop Throw, Medicine Ball Slam, Mountain Climbers, One-Arm Medicine Ball Slam, Overhead Carry (hantle), Plank, Plank Shoulder Taps, Rollout (sztanga), Scapular Pull-Up, Sled Drag (Harness), Sled Push, Standing Barbell Rollout, Standing Two-Arm Overhead Throw, Suspended Fallout, Wall Ball

| Brakujących elementów pełnej karty | Ćwiczeń |
|---:|---:|
| 0 | 187 |
| 1 | 214 |
| 2 | 234 |
| 3 | 73 |
