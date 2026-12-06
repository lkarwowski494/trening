# Kontrola anatomii grafik ćwiczeń — grudzień 2026 (KO-182)

> Wygenerowane: `node scripts/figures/kontrola-anatomii.mjs --raport` (nie edytować ręcznie). Pierwszy przebieg (03.12.2026): kod figur z `integracja-1-1` (02ad5ee) = wydanie 1.1.1 (tag `v1.1.1-b1042`, d9382db), przypięte też na stronie z ćwiczeniami.

Bieżący stan: po naprawach KO-183 (gałąź `figury/anatomia-scalenie`, 06.12.2026) — rodziny ze zmienionymi pozami czekają na recenzję niezależną (bramka 4).

## Decyzja i zakres

- Decyzja właściciela KO-182 (03.12.2026): wariant A (automatyczna kontrola geometrii + przegląd wzrokowy) dla wszystkich ćwiczeń z grafiką; powód — zgłoszenie z TestFlight o wywiniętych rękach w Hip Thrust, także w innych ćwiczeniach. Zakres napraw: KO-183 (wszystko z listy zbiorczej).
- Zakres: każda grafika, którą pokazuje aplikacja (figura v2 z rodziny `ready` z aktualną recenzją, bez `V2_WSTRZYMANE`; figura v1 tylko tam, gdzie nie ma v2) i strona z ćwiczeniami (eksport strony = te same rodziny v2 co aplikacja, sprawdzone `scripts/strona/recenzja-figur.mjs --skroty`: 40 = 40; v1 strona nie eksportuje). Od wariantu C (KO-183, 03.12.2026) kontrola obejmuje też figury v2 rodzin ukrytych do recenzji (`kontrolowanaSpec`) — inaczej poprawione grafiki nie byłyby sprawdzane.
- Naprawy (KO-183) wykonane osobnymi zleceniami; znaleziska uznane w przeglądzie wzrokowym za fałszywe alarmy zostają jako wyjątki z powodem (`tests/figury-anatomia-wyjatki.json`).

## Jak działa kontrola

- Na **gotowych punktach rysunku** (szkielet v2 po IK, punkty v1 po kinematyce), nie na liczbach pozy; w każdej próbce animacji co 5% pętli (z interpolacją), dla pozy poprawnej i każdej pozy błędu.
- (a) kierunek zgięcia łokcia i kolana względem przodu ciała w tej klatce. Rotacja ramienia/uda nie wynika z punktów, więc kierunek anatomiczny ma dwa przybliżenia (przód tułowia przeniesiony obrotem segmentu i rzutowany na płaszczyznę prostopadłą do segmentu); znalezisko, gdy **oba** wskazują złą stronę o więcej niż 120° (łokieć) / 90° (kolano), przy zgięciu > 10°.
- (b) zakres: przeprost > 10° (zgięcie w złą stronę), zgięcie łokcia > 160°, kolana > 160°, biodra > 150°.
- (c–e) przenikanie ciała i sprzętu, podłoga, dłonie na chwycie, stałe długości kości, zasięg — istniejące sprawdzenie klatki v2 (`checkFrame`, lib/figures/v2/colliders.ts) uruchomione w każdej próbce (dotąd walidator danych sprawdzał je w siatce faz, rigi w testach rodzin).
- Progi: `PROGI_ANATOMII` w lib/figures/kontrolaAnatomii.ts — **konwencja** (uproszczenie ilustracyjne), z odwołaniem do zakresów v2 (lib/figures/data.json `rom`, `CONTRACT` w lib/figures/v2/contract.ts). Rozkład odchyleń łokcia jest ciągły (brak naturalnej przerwy między pozami poprawnymi a wygiętymi), dlatego automat oznacza tylko wyraźne przypadki, a strefę 100–120° wypisuje niżej do przeglądu wzrokowego.
- Przypadki kontrolne (test `tests/figury-anatomia.test.ts`): Hip Thrust (sztanga) — oznaczony (łokcie); Biceps Curl (hantle) — bez znalezisk.

## Inwentarz

- Ćwiczenia z grafiką: **532** (v2: 529, v1: 3); unikalne grafiki: **525** (v2: 522, v1: 3); próbek sprawdzonych: 15290.
- Grafiki ze znaleziskami: **10** (ćwiczeń: 10).

| Źródło | Unikalne grafiki | Ćwiczenia | Ze znaleziskami |
|---|---:|---:|---:|
| v2 back_extension | 3 | 3 | 0 |
| v2 bench_press | 29 | 30 | 0 |
| v2 cable_press | 4 | 4 | 0 |
| v2 cable_row | 9 | 9 | 0 |
| v2 calf_raise | 12 | 12 | 0 |
| v2 carry | 7 | 7 | 0 |
| v2 chest_fly | 17 | 17 | 0 |
| v2 chest_press_machine | 5 | 5 | 0 |
| v2 core_floor | 21 | 21 | 1 |
| v2 core_hang | 3 | 3 | 0 |
| v2 core_standing | 15 | 15 | 3 |
| v2 curl | 34 | 34 | 0 |
| v2 delt_raise | 31 | 31 | 0 |
| v2 dip | 4 | 4 | 0 |
| v2 forearm | 11 | 11 | 0 |
| v2 glute_floor | 7 | 7 | 0 |
| v2 hinge | 30 | 32 | 1 |
| v2 hip_abd_add | 4 | 4 | 0 |
| v2 hip_bridge | 9 | 9 | 0 |
| v2 kb_ballistic | 16 | 16 | 0 |
| v2 kneeling_hinge | 1 | 1 | 0 |
| v2 leg_isolation | 8 | 8 | 0 |
| v2 leg_machine | 6 | 6 | 0 |
| v2 lunge | 21 | 24 | 0 |
| v2 mobility_floor | 9 | 9 | 3 |
| v2 mobility_stand | 8 | 8 | 0 |
| v2 olympic | 22 | 22 | 0 |
| v2 overhead_press | 21 | 21 | 1 |
| v2 plyo | 27 | 27 | 0 |
| v2 pull_up | 10 | 11 | 0 |
| v2 pulldown | 8 | 8 | 0 |
| v2 pushup_plank | 17 | 17 | 0 |
| v2 rotator_cuff | 7 | 7 | 0 |
| v2 row | 12 | 12 | 0 |
| v2 shrug | 8 | 8 | 0 |
| v2 sled_throw | 8 | 8 | 0 |
| v2 squat | 25 | 25 | 1 |
| v2 strongman | 1 | 1 | 0 |
| v2 thruster | 3 | 3 | 0 |
| v2 triceps | 29 | 29 | 0 |
| v1 (data.json) | 3 | 3 | 0 |

## Znaleziska

Gdzie widać: v2 — aplikacja i strona (oba), v1 — tylko aplikacja. Klatki = liczba próbek pętli z tym znaleziskiem (z 21 na pętlę wahadła, 42 na cykl z lustrem). Poza = poprawna albo poza błędu (`data:N` = N-ty błąd z danych, nazwa = błąd rigu).

| Grafika | Ćwiczenia | Poza | Reguła | Klatki | Wartość | Opis | Ocena | Gdzie |
|---|---|---|---|---:|---:|---|---|---|
| v2-b8bfd203 | Bent Press | poprawna | lokiec-kierunek/R | 3 | 36,2° | łokieć R zgięty o 36° w złą stronę (odchylenie od przodu ramienia 149°) | realne (do przeglądu wzrokowego) | oba |
| v2-a6fd393e | Butterfly Stretch | poprawna | kolano-kierunek/L | 1 | 131,4° | kolano L zgięte o 131° w złą stronę (odchylenie od tyłu uda 143°) | realne (do przeglądu wzrokowego) | oba |
| v2-a6fd393e | Butterfly Stretch | poprawna | kolano-kierunek/R | 1 | 131,4° | kolano R zgięte o 131° w złą stronę (odchylenie od tyłu uda 143°) | realne (do przeglądu wzrokowego) | oba |
| v2-ca949218 | Child's Pose | poprawna | kolano-kierunek/L | 1 | 151,8° | kolano L zgięte o 152° w złą stronę (odchylenie od tyłu uda 109°) | realne (do przeglądu wzrokowego) | oba |
| v2-ca949218 | Child's Pose | poprawna | kolano-kierunek/R | 1 | 151,8° | kolano R zgięte o 152° w złą stronę (odchylenie od tyłu uda 109°) | realne (do przeglądu wzrokowego) | oba |
| v2-777c2700 | Double Kettlebell Windmill | poprawna | lokiec-kierunek/R | 5 | 13,4° | łokieć R zgięty o 13° w złą stronę (odchylenie od przodu ramienia 130°) | brzegowe (przeprost ≤ 20°, do przeglądu) | oba |
| v2-c30d19f5 | Frog Sit-Ups | poprawna | kolano-kierunek/L | 19 | 130,1° | kolano L zgięte o 130° w złą stronę (odchylenie od tyłu uda 91°) | realne (do przeglądu wzrokowego) | oba |
| v2-c30d19f5 | Frog Sit-Ups | poprawna | kolano-kierunek/R | 19 | 130,1° | kolano R zgięte o 130° w złą stronę (odchylenie od tyłu uda 91°) | realne (do przeglądu wzrokowego) | oba |
| v2-495b1ef2 | Front Squat | heels | lokiec-zakres/L | 21 | 162,1° | łokieć L zgięty 162° (> 160°) | realne (do przeglądu wzrokowego) | oba |
| v2-495b1ef2 | Front Squat | heels | lokiec-zakres/R | 21 | 162,1° | łokieć R zgięty 162° (> 160°) | realne (do przeglądu wzrokowego) | oba |
| v2-495b1ef2 | Front Squat | kneesIn | lokiec-zakres/L | 21 | 162,1° | łokieć L zgięty 162° (> 160°) | realne (do przeglądu wzrokowego) | oba |
| v2-495b1ef2 | Front Squat | kneesIn | lokiec-zakres/R | 21 | 162,1° | łokieć R zgięty 162° (> 160°) | realne (do przeglądu wzrokowego) | oba |
| v2-495b1ef2 | Front Squat | poprawna | lokiec-zakres/L | 21 | 162,1° | łokieć L zgięty 162° (> 160°) | realne (do przeglądu wzrokowego) | oba |
| v2-495b1ef2 | Front Squat | poprawna | lokiec-zakres/R | 21 | 162,1° | łokieć R zgięty 162° (> 160°) | realne (do przeglądu wzrokowego) | oba |
| v2-6ba5add7 | Kettlebell Windmill | poprawna | lokiec-kierunek/R | 5 | 13,4° | łokieć R zgięty o 13° w złą stronę (odchylenie od przodu ramienia 130°) | brzegowe (przeprost ≤ 20°, do przeglądu) | oba |
| v2-5a937c29 | Seated Floor Hamstring Stretch | poprawna | kolano-kierunek/L | 1 | 136,2° | kolano L zgięte o 136° w złą stronę (odchylenie od tyłu uda 134°) | realne (do przeglądu wzrokowego) | oba |
| v2-7f5a5351 | Single Arm Overhead Press (hantel) | poprawna | lokiec-kierunek/L | 4 | 87,5° | łokieć L zgięty o 87° w złą stronę (odchylenie od przodu ramienia 120°) | realne (do przeglądu wzrokowego) | oba |
| v2-4168b80b | Single Arm RDL (hantel/linka) | roundBack | lokiec-kierunek/L | 4 | 82,1° | łokieć L zgięty o 82° w złą stronę (odchylenie od przodu ramienia 120°) | realne (do przeglądu wzrokowego) | oba |

## Strefa przeglądu wzrokowego (poniżej progu automatu: łokieć > 100°, kolano > 70°)

Nie są znaleziskami strażnika; przegląd wzrokowy arkuszy rozstrzyga, czy to realna rotacja w stawie, czy wygięcie.

| Grafika | Ćwiczenia | Odchylenie łokcia | Odchylenie kolana |
|---|---|---:|---:|
| v2-26eafbe4 | Concentration Curl (hantle) | 119° | 87° |
| v2-e0210546 | Kettlebell Press | 119° | 7° |
| v2-bf9f4c9f | Wide-Grip Pulldown Behind The Neck | 116° | 0° |
| v2-2359b3a1 | Push Press - Behind the Neck | 116° | 7° |
| v2-2d03b927 | Kettlebell Overhead Triceps Extension | 116° | 7° |
| v2-7576a52a | Overhead Triceps Extension (hantel) | 116° | 7° |
| v2-06d303e5 | Barbell Step Up | 115° | 11° |
| v2-5ad748d7 | Barbell Walking Lunge, Lunges (sztanga) | 115° | 27° |
| v2-1f740edf | Elevated Back Lunge | 115° | 20° |
| v2-b9b7fe8d | Seated Good Mornings | 115° | 5° |
| v2-fdd8a66d | Kettlebell Seated Press | 115° | 23° |
| v2-ad419fc0 | Barbell Side Split Squat | 115° | 27° |
| v2-718664b2 | Band Good Morning | 115° | 19° |
| v2-2e6baa2c | Good Morning | 115° | 19° |
| v2-e65801a2 | Good Morning off Pins | 115° | 19° |
| v2-3a4d27e0 | Back Squat | 115° | 61° |
| v2-2ddea06a | Box Squat | 115° | 50° |
| v2-7910c1ca | Box Squat with Bands | 115° | 50° |
| v2-28d782f8 | Box Squat with Chains | 115° | 50° |
| v2-3efa49f5 | Reverse Band Box Squat | 115° | 50° |
| v2-dc5107cc | Reverse Band Power Squat | 115° | 61° |
| v2-fe6ab1c5 | Squat with Bands | 115° | 61° |
| v2-05cc8c13 | Squat with Chains | 115° | 61° |
| v2-c857fea0 | Calf Raise (sztanga) | 115° | 0° |
| v2-14eabdc2 | Smith Machine Calf Raise | 115° | 0° |
| v2-64bcd5a4 | Smith Machine Squat | 115° | 43° |
| v2-2e01d7ba | Bulgarian Split Squat (sztanga) | 115° | 12° |
| v2-1678441f | Smith Machine Bulgarian Split Squat | 115° | 12° |
| v2-2aa4c788 | Snatch Balance | 115° | 72° |
| v2-d2fadfcb | Smith Machine Pistol Squat | 115° | 8° |
| v2-0b386bfb | Weighted Jump Squat | 115° | 10° |
| v2-30483bf5 | Yoke Walk | 114° | 11° |
| v2-81fd80fd | Cable Rope Rear-Delt Rows | 114° | 4° |
| v2-d1e11dd1 | Slider Hamstring Curl | 114° | 4° |
| v2-262c4979 | Glute Bridge | 114° | 4° |
| v2-f10e14cb | Single Leg Glute Bridge | 114° | 4° |
| v2-43296e18 | Squat Jerk | 113° | 8° |
| v2-cc415a52 | Power Jerk | 113° | 9° |
| v2-cc7ca140 | Frog Pump | 113° | 30° |
| v2-a3ac1eba | Kettlebell Arnold Press | 111° | 7° |
| v2-60955f49 | Single-Arm Linear Jammer | 111° | 6° |
| v2-29e62403 | Dumbbell Scaption | 111° | 7° |
| v2-ba28b4c1 | Reverse Flyes With External Rotation | 111° | 0° |
| v2-918f18f1 | Wide-Grip Rear Pull-Up | 110° | 20° |
| v2-5833bdb4 | Supine Hamstring Stretch | 110° | 13° |
| v2-5e5a4706 | Standing Barbell Press Behind Neck | 110° | 7° |
| v2-2fb9b29c | Overhead Triceps Stretch | 110° | 7° |
| v2-a38ad1c6 | Y Raise (hantle) | 110° | 0° |
| v2-d7697fc4 | Single Arm Cable Chest Press | 109° | 7° |
| v2-a7859761 | Block Snatch | 107° | 11° |
| v2-0f2b4967 | Barbell Snatch | 107° | 20° |
| v2-6fb2804f | Hang Snatch | 107° | 9° |
| v2-87247bfc | Muscle Snatch | 107° | 9° |
| v2-2d9a9798 | Block Power Snatch | 106° | 11° |
| v2-8837441b | Bosu Ball Cable Crunch With Side Bends | 106° | 34° |
| v2-1f8c0252 | Power Snatch | 106° | 20° |
| v2-10dcd835 | Alternate Heel Touchers | 106° | 23° |
| v2-9bb8bc43 | Single Arm Cable Fly | 104° | 7° |
| v2-5cf0c868 | Pullover (hantel) | 104° | 2° |
| v2-e82c4646 | Machine Row | 104° | 2° |
| v2-c60597ee | Crunch - Hands Overhead | 101° | 5° |
| v2-e6ed87d2 | Cocoons | 101° | 15° |
| v2-6623b008 | One-Arm Flat Bench Dumbbell Fly | 100° | 2° |
| v2-14e16c41 | Sumo Squat (hantel) | 96° | 76° |
| v2-80992396 | Snatch (hantel) | 89° | 89° |
| v2-1d5a3bde | Reverse Band Sumo Deadlift | 0° | 84° |
| v2-28aec372 | Sumo Deadlift | 0° | 84° |
| v2-090a4146 | Sumo Deadlift with Bands | 0° | 84° |
| v2-66687887 | Sumo Deadlift with Chains | 0° | 84° |
| v2-7e402027 | Sumo Deadlift (kettlebell) | 0° | 77° |
| v2-f71cbb03 | Seated Close-Grip Concentration Barbell Curl | 24° | 76° |
| v2-6a5ce85d | Backward Medicine Ball Throw | 47° | 74° |

## Arkusze do przeglądu

- Nie są w repozytorium (repo publiczne, rozmiar). Odtworzenie: `node scripts/figures/kontrola-anatomii.mjs --out <katalog> --arkusze` (grafiki ze znaleziskami; `--wszystkie` — każda unikalna grafika). Arkusz rodziny: 8 klatek cyklu w każdym widoku z nałożonym śladem toru (L-050) i osobny wiersz dla pozy błędu ze znaleziskiem; `kontrola.json` — pełny inwentarz (ćwiczenie → grafika → źródło → widoki → klatki) i znaleziska.


## Hip Thrust — przyczyna

- W 1.1 Hip Thrust (sztanga) pokazuje figurę v2 (rodzina `hip_bridge`, dane pozy), nie v1. Figura v1 (`el: 83`, lib/figures/geom.ts) nie jest pokazywana i kontrola v1 jej nie oznacza.
- Łokieć wygina się przy rysowaniu: dane pozy `lib/figures/v2/poses/hip_bridge.json` podają `biegunLokcia: [0.2, 0.8, 0.5]` (kierunek zgięcia łokcia ku sufitowi), a IK (lib/figures/v2/skeleton.ts, `solveSkeleton`) kładzie łokieć po tej stronie — przedramię schodzi do gryfu od strony grzbietu ramienia. Walidator danych sprawdza zakres zgięcia łokcia bez znaku, więc tego nie łapał.

## Załącznik: inwentarz unikalnych grafik

Klatki kluczowe: liczba klatek danych pozy (v2 dane) albo pozycji v1; „rig” = ruch liczony funkcją rigu (ciągły). Próbki = sprawdzone pozycje pętli (bez póz błędów).

| Grafika | Źródło | Widoki | Klatki kluczowe | Próbki | Pozy błędów | Ćwiczenia |
|---|---|---|---:|---:|---:|---|
| v2-64f29661 | v2 back_extension (dane pozy) | side | 5 | 21 | 0 | Back Extension |
| v2-328b2764 | v2 back_extension (dane pozy) | side | 5 | 21 | 0 | Lower Back Curl |
| v2-4eb10a3b | v2 back_extension (dane pozy) | side | 12 | 21 | 0 | Reverse Hyperextension |
| v2-940d95cc | v2 bench_press (rig) | side, top | rig | 21 | 1 | Band Bench Press |
| v2-762b754d | v2 bench_press (rig) | side, top | rig | 21 | 1 | Barbell Guillotine Bench Press |
| v2-2af7fc38 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Bench Press (hantle) |
| v2-c0c68216 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Bench Press (sztanga) |
| v2-7b8a6a02 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Bench Press with Chains |
| v2-4e7f8187 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Board Press |
| v2-262fa956 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Chain Press |
| v2-82b1ca3a | v2 bench_press (rig) | side, top | rig | 21 | 1 | Close Grip Bench Press, Close-Grip EZ-Bar Press |
| v2-a254a8da | v2 bench_press (rig) | side, top | rig | 21 | 1 | Close-Grip Dumbbell Press |
| v2-c2da85ca | v2 bench_press (rig) | side, top | rig | 21 | 1 | Decline Bench Press |
| v2-6fcc5358 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Decline Bench Press (hantle) |
| v2-8c90271e | v2 bench_press (rig) | side, top | rig | 21 | 1 | Decline Close-Grip Bench To Skull Crusher |
| v2-3371db57 | v2 bench_press (rig) | side, top | rig | 21 | 0 | Floor Press (hantle) |
| v2-d179628f | v2 bench_press (rig) | side, top | rig | 21 | 0 | Floor Press (sztanga) |
| v2-89e3af9b | v2 bench_press (rig) | side, top | rig | 21 | 0 | Floor Press with Chains |
| v2-09f6d2a1 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Incline Bench Press (hantle) |
| v2-27530540 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Incline Bench Press (sztanga) |
| v2-aad35a0a | v2 bench_press (rig) | side, top | rig | 21 | 0 | JM Press |
| v2-26caa5f7 | v2 bench_press (rig) | side, top | rig | 21 | 1 | One Arm Dumbbell Bench Press |
| v2-32584eb3 | v2 bench_press (rig) | side, top | rig | 21 | 0 | One-Arm Kettlebell Floor Press |
| v2-bf5e6972 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Pin Press |
| v2-1b3b4c96 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Reverse Band Bench Press |
| v2-3ad7bbf2 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Reverse Grip Bench Press |
| v2-639bfab6 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Smith Machine Bench Press |
| v2-1b3af522 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Smith Machine Close-Grip Bench Press |
| v2-c59e32d7 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Smith Machine Decline Press |
| v2-2dc0af3b | v2 bench_press (rig) | side, top | rig | 21 | 1 | Smith Machine Incline Press |
| v2-d4ea45c8 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Squeeze Press (hantle) |
| v2-9af6ed23 | v2 bench_press (rig) | side, top | rig | 21 | 1 | Wide-Grip Barbell Bench Press |
| v2-80f7e0f3 | v2 cable_press (dane pozy) | side, top | 9 | 21 | 1 | Incline Cable Chest Press |
| v2-994709f7 | v2 cable_press (dane pozy) | side, top | 9 | 21 | 0 | Seated Cable Chest Press |
| v2-d7697fc4 | v2 cable_press (dane pozy) | side, top | 9 | 21 | 0 | Single Arm Cable Chest Press |
| v2-892325a2 | v2 cable_press (dane pozy) | side, top | 9 | 21 | 0 | Wyciskanie na linkach (stojąc) |
| v2-81fd80fd | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Cable Rope Rear-Delt Rows |
| v2-ba370140 | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Face Pull |
| v2-715ee1f1 | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Kneeling High Pulley Row |
| v2-cca6d1be | v2 cable_row (dane pozy) | side, front | 9 | 21 | 0 | Leverage High Row |
| v2-e82c4646 | v2 cable_row (dane pozy) | side, front | 9 | 21 | 0 | Machine Row |
| v2-4ca0db47 | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Seated Cable Row |
| v2-7a6c8be8 | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Single Arm Cable Row |
| v2-dde6d2b2 | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Standing Cable Row |
| v2-18db71f9 | v2 cable_row (dane pozy) | side, front | 5 | 21 | 0 | Wiosłowanie na linkach (siedząc) |
| v2-277d5a12 | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Band Calf Raise |
| v2-f340acb6 | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Barbell Seated Calf Raise |
| v2-ecea792a | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Calf Raise (linki) |
| v2-c857fea0 | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Calf Raise (sztanga) |
| v2-2c9d923d | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Donkey Calf Raise |
| v2-f9465dbe | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Dumbbell Seated One-Leg Calf Raise |
| v2-55c636ca | v2 calf_raise (dane pozy) | side | 5 | 21 | 0 | Łydki na stopniu |
| v2-db45ca13 | v2 calf_raise (dane pozy) | side | 5 | 21 | 0 | Seated Calf Raise |
| v2-9cdf6502 | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Seated Calf Raise (hantle) |
| v2-23acd980 | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Single Leg Calf Raise |
| v2-14eabdc2 | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Smith Machine Calf Raise |
| v2-4903a2fa | v2 calf_raise (dane pozy) | side | 5 | 21 | 1 | Standing Calf Raise |
| v2-e662d311 | v2 carry (dane pozy) | side | 11 | 21 | 0 | Double Kettlebell Front Rack Carry |
| v2-9a79305c | v2 carry (dane pozy) | side | 11 | 21 | 0 | Farmer's Walk |
| v2-f6fb0985 | v2 carry (dane pozy) | side | 11 | 21 | 0 | Farmer's Walk (Farmers Handles) |
| v2-d36a2225 | v2 carry (dane pozy) | side | 11 | 21 | 0 | Farmer's Walk (trap bar) |
| v2-c961f745 | v2 carry (dane pozy) | side | 11 | 21 | 0 | Overhead Carry (hantle) |
| v2-74159450 | v2 carry (dane pozy) | side | 11 | 21 | 0 | Rickshaw Carry |
| v2-b021c635 | v2 carry (dane pozy) | side | 11 | 21 | 0 | Suitcase Carry |
| v2-41fc7648 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Band Chest Fly |
| v2-fdc0294b | v2 chest_fly (dane pozy) | top, side | 12 | 21 | 0 | Bent-Arm Barbell Pullover |
| v2-09d83b84 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Cable Fly |
| v2-cecea52a | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Cable Fly (high to low) |
| v2-6e3abf36 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Cable Fly (low to high) |
| v2-49e63824 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Chest Fly (hantle) |
| v2-cf30b4c3 | v2 chest_fly (dane pozy) | top, side | 2 | 1 | 0 | Crucifix |
| v2-8a677a65 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Decline Dumbbell Fly |
| v2-b6dc5be1 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Flat Bench Cable Fly |
| v2-219afdf9 | v2 chest_fly (dane pozy) | top, side | 12 | 21 | 0 | Front Raise And Pullover |
| v2-d6aec7af | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Incline Cable Fly |
| v2-8a3bd678 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Incline Chest Fly (hantle) |
| v2-6623b008 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | One-Arm Flat Bench Dumbbell Fly |
| v2-1187c935 | v2 chest_fly (dane pozy) | top, side | 12 | 21 | 0 | Pec Deck |
| v2-5cf0c868 | v2 chest_fly (dane pozy) | top, side | 12 | 21 | 0 | Pullover (hantel) |
| v2-9bb8bc43 | v2 chest_fly (dane pozy) | top, side | 9 | 21 | 0 | Single Arm Cable Fly |
| v2-f21f4214 | v2 chest_fly (dane pozy) | top, side | 12 | 21 | 0 | Wide-Grip Decline Barbell Pullover |
| v2-0b3803b2 | v2 chest_press_machine (dane pozy) | side | 9 | 21 | 0 | Leverage Decline Chest Press |
| v2-f290e68f | v2 chest_press_machine (dane pozy) | side | 9 | 21 | 0 | Leverage Incline Chest Press |
| v2-b56e0263 | v2 chest_press_machine (dane pozy) | side | 9 | 21 | 0 | Machine Chest Press |
| v2-eab5eb86 | v2 chest_press_machine (dane pozy) | side | 9 | 21 | 0 | Machine Shoulder Press |
| v2-7929c892 | v2 chest_press_machine (dane pozy) | side | 9 | 21 | 0 | Smith Machine Shoulder Press |
| v2-10dcd835 | v2 core_floor (dane pozy) | side | 9 | 21 | 0 | Alternate Heel Touchers |
| v2-6bc80ffb | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Bicycle Crunch |
| v2-882db52e | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Bird Dog |
| v2-e6ed87d2 | v2 core_floor (dane pozy) | side | 9 | 21 | 0 | Cocoons |
| v2-94451495 | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Cross-Body Crunch |
| v2-de60ba17 | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Crunch |
| v2-c60597ee | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Crunch - Hands Overhead |
| v2-1ddef111 | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Dead Bug |
| v2-c30d19f5 | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Frog Sit-Ups |
| v2-d566da16 | v2 core_floor (dane pozy) | side | 2 | 1 | 0 | Hollow Hold |
| v2-35d72309 | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Janda Sit-Up |
| v2-933b0bee | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Leg Pull-In |
| v2-b655cf04 | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Lying Leg Raise |
| v2-75788eea | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Oblique Crunches - On The Floor |
| v2-239ddd5e | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Reverse Crunch |
| v2-da8562fc | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Scissor Kick |
| v2-4254f863 | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Sit Up |
| v2-cb78d29f | v2 core_floor (dane pozy) | side | 5 | 21 | 0 | Superman |
| v2-af55c427 | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Toe Touchers |
| v2-068a1d76 | v2 core_floor (dane pozy) | side | 3 | 21 | 0 | Tuck Crunch |
| v2-2ab0f621 | v2 core_floor (dane pozy) | side | 9 | 21 | 0 | V-Up |
| v2-ba23b4a9 | v2 core_hang (dane pozy) | side | 8 | 21 | 0 | Hanging Knee Raise |
| v2-42f2cf39 | v2 core_hang (dane pozy) | side | 8 | 21 | 0 | Hanging Leg Raise |
| v2-0514bee7 | v2 core_hang (dane pozy) | side | 12 | 21 | 0 | Toes to Bar |
| v2-b8bfd203 | v2 core_standing (dane pozy) | front, side | 12 | 21 | 0 | Bent Press |
| v2-8837441b | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Bosu Ball Cable Crunch With Side Bends |
| v2-a02d73e2 | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Cable Judo Flip |
| v2-89e1c252 | v2 core_standing (dane pozy) | front, side | 9 | 21 | 0 | Cable Russian Twists |
| v2-645926ea | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Cable Woodchop |
| v2-777c2700 | v2 core_standing (dane pozy) | front, side | 9 | 21 | 0 | Double Kettlebell Windmill |
| v2-6ba5add7 | v2 core_standing (dane pozy) | front, side | 9 | 21 | 0 | Kettlebell Windmill |
| v2-9acfc5b5 | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Landmine Rotation |
| v2-4a70a62f | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Medicine Ball Full Twist |
| v2-6c16f1ce | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | One-Arm High-Pulley Cable Side Bends |
| v2-7c25f35e | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Pallof Press |
| v2-d642080c | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Pallof Press With Rotation |
| v2-b5b9a6ab | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Russian Twist |
| v2-149a3312 | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Side Bend (hantel) |
| v2-e633d5ad | v2 core_standing (dane pozy) | front, side | 5 | 21 | 0 | Weighted Ball Side Bend |
| v2-d72662c9 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Barbell Curl |
| v2-828c920d | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Barbell Preacher Curl |
| v2-f6fc0b5c | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Bayesian Curl |
| v2-ade5fd39 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Biceps Curl (hantle) |
| v2-05176b52 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Cable Curl |
| v2-fa42e70e | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Cable Curl (dwie linki) |
| v2-283ce1fd | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Cable Preacher Curl |
| v2-26eafbe4 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Concentration Curl (hantle) |
| v2-48ecad2c | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Cross Body Hammer Curl |
| v2-54178939 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Drag Curl |
| v2-9e48f97c | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | EZ Bar Curl |
| v2-931816e5 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Hammer Curl |
| v2-0ffcc61d | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Hammer Curl (linki) |
| v2-19719e31 | v2 curl (dane pozy) | front | 5 | 21 | 0 | High Cable Curl |
| v2-0b6bee7d | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Incline Curl (hantle) |
| v2-3035228f | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Incline Hammer Curl |
| v2-4449ad42 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Lying Cable Curl |
| v2-94c722f3 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Lying Close-Grip Bar Curl On High Pulley |
| v2-53dade7d | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Lying Supine Dumbbell Curl |
| v2-6f3cd13b | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Machine Biceps Curl |
| v2-2e059c30 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | One Arm Dumbbell Preacher Curl |
| v2-6ea774f4 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Preacher Curl |
| v2-5abc663b | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Preacher Curl (EZ) |
| v2-96b2a006 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Preacher Hammer Dumbbell Curl |
| v2-1a43eaa9 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Reverse Cable Curl |
| v2-615c2535 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Reverse Curl |
| v2-eb3d8feb | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Reverse EZ-Bar Preacher Curl |
| v2-f71cbb03 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Seated Close-Grip Concentration Barbell Curl |
| v2-f81faaef | v2 curl (dane pozy) | side, front | 9 | 21 | 0 | Spider Curl |
| v2-027fa89e | v2 curl (dane pozy) | side, front | 9 | 21 | 0 | Spider Curl (sztanga) |
| v2-5649bcf8 | v2 curl (dane pozy) | side, front | 5 | 21 | 0 | Standing Concentration Curl |
| v2-77946692 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Standing Dumbbell Reverse Curl |
| v2-6bc1d036 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Standing Inner-Biceps Curl |
| v2-cc4764d0 | v2 curl (dane pozy) | side, front | 5 | 21 | 1 | Standing One-Arm Cable Curl |
| v2-e4b81199 | v2 delt_raise (dane pozy) | front, side | 17 | 21 | 0 | Alternating Deltoid Raise |
| v2-eb9189a0 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Band Lateral Raise |
| v2-14014a9e | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Band Upright Row |
| v2-f3d3e148 | v2 delt_raise (dane pozy) | front, side | 12 | 21 | 0 | Barbell Front Raise to Overhead |
| v2-157844ea | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Cable Front Raise |
| v2-ddd2fe35 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Cable Lateral Raise |
| v2-350b98c4 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Cable Reverse Fly |
| v2-6593c159 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Cable Seated Lateral Raise |
| v2-7a91af94 | v2 delt_raise (dane pozy) | front, side | 12 | 21 | 0 | Cable Y Raise |
| v2-113130c1 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Car Drivers |
| v2-66f392e1 | v2 delt_raise (dane pozy) | front, side | 12 | 21 | 0 | Dumbbell Front Raise to Overhead |
| v2-f6a5c5e8 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Dumbbell Lying One-Arm Rear Lateral Raise |
| v2-274bfa88 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Dumbbell One-Arm Upright Row |
| v2-29e62403 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Dumbbell Scaption |
| v2-6b141da2 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Front Incline Dumbbell Raise |
| v2-01be1694 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Front Plate Raise |
| v2-fb3f5903 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Front Raise |
| v2-d18ca48a | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Lateral Raise (hantle) |
| v2-5a23e5a8 | v2 delt_raise (dane pozy) | front, side | 12 | 21 | 0 | Machine Lateral Raise |
| v2-829c1c7f | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | One-Arm Cable Rear Lateral Raise |
| v2-6651ad66 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | One-Arm Lateral Raise (hantel) |
| v2-c8a5557c | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Reverse Fly (hantle) |
| v2-98f66742 | v2 delt_raise (dane pozy) | front, side | 12 | 21 | 0 | Reverse Pec Deck |
| v2-6b34c3df | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Single Dumbbell Front Raise |
| v2-1e161b0f | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Smith Machine One-Arm Upright Row |
| v2-d95f2b19 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Smith Machine Upright Row |
| v2-05db322d | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Straight Raises on Incline Bench |
| v2-468dd5a8 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Upright Row (hantle) |
| v2-9b37e6ce | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Upright Row (linki) |
| v2-ca66fc00 | v2 delt_raise (dane pozy) | front, side | 9 | 21 | 0 | Upright Row (sztanga) |
| v2-a38ad1c6 | v2 delt_raise (dane pozy) | front, side | 12 | 21 | 0 | Y Raise (hantle) |
| v2-8cc24855 | v2 dip (dane pozy) | side, front | 5 | 21 | 0 | Chest Dip |
| v2-55ab9554 | v2 dip (dane pozy) | side, front | 5 | 21 | 0 | Dip Machine |
| v2-398f527c | v2 dip (dane pozy) | side, front | 5 | 21 | 0 | Ring Dips |
| v2-3080a8a5 | v2 dip (dane pozy) | side, front | 5 | 21 | 0 | Triceps Dip |
| v2-6be6485d | v2 forearm (dane pozy) | side | 5 | 21 | 1 | Barbell Reverse Wrist Curl |
| v2-d24dfb69 | v2 forearm (dane pozy) | side | 5 | 21 | 1 | Barbell Wrist Curl |
| v2-023a0431 | v2 forearm (dane pozy) | side | 9 | 21 | 0 | Behind-the-Back Barbell Wrist Curl |
| v2-b8b940ad | v2 forearm (dane pozy) | side | 5 | 21 | 1 | Cable Wrist Curl |
| v2-e27b83bb | v2 forearm (dane pozy) | side | 5 | 21 | 0 | Dumbbell Lying Pronation |
| v2-a59193ef | v2 forearm (dane pozy) | side | 5 | 21 | 0 | Dumbbell Lying Supination |
| v2-3c48e90b | v2 forearm (dane pozy) | side | 5 | 21 | 1 | One-Arm Dumbbell Reverse Wrist Curl |
| v2-54c92c27 | v2 forearm (dane pozy) | side | 5 | 21 | 1 | One-Arm Dumbbell Wrist Curl |
| v2-5f5eb316 | v2 forearm (dane pozy) | side | 5 | 21 | 1 | Reverse Plate Curls |
| v2-1b137346 | v2 forearm (dane pozy) | side | 5 | 21 | 1 | Reverse Wrist Curl (hantle) |
| v2-e2ee4e34 | v2 forearm (dane pozy) | side | 5 | 21 | 1 | Wrist Curl (hantle) |
| v2-d9d5cfdd | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 1 | Cable Kickback |
| v2-ad1883b4 | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 0 | Clamshell |
| v2-2bd3cc76 | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 1 | Donkey Kick |
| v2-9b36a90d | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 0 | Fire Hydrant |
| v2-9982ae8f | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 1 | Hip Extension with Bands |
| v2-a5a7f194 | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 1 | Machine Glute Kickback |
| v2-0d8471bb | v2 glute_floor (dane pozy) | side, front | 5 | 21 | 1 | Prone Flutter Kicks |
| v2-804bd32d | v2 hinge (rig) | side, front | rig | 21 | 2 | Axle Deadlift, Clean Deadlift, Deadlift (sztanga) |
| v2-718664b2 | v2 hinge (rig) | side, front | rig | 21 | 1 | Band Good Morning |
| v2-a44499f9 | v2 hinge (rig) | side, front | rig | 21 | 2 | Cable Deadlift |
| v2-4fbd359e | v2 hinge (rig) | side, front | rig | 21 | 1 | Cable Pull Through |
| v2-b28dc8f9 | v2 hinge (rig) | side, front | rig | 21 | 1 | Deadlift (hantle) |
| v2-abfdd101 | v2 hinge (rig) | side, front | rig | 21 | 2 | Deadlift with Bands |
| v2-6541a964 | v2 hinge (rig) | side, front | rig | 21 | 2 | Deadlift with Chains |
| v2-3ca19b10 | v2 hinge (rig) | side, front | rig | 21 | 2 | Deficit Deadlift |
| v2-2e6baa2c | v2 hinge (rig) | side, front | rig | 21 | 1 | Good Morning |
| v2-e65801a2 | v2 hinge (rig) | side, front | rig | 21 | 1 | Good Morning off Pins |
| v2-4ee10847 | v2 hinge (rig) | side, front | rig | 21 | 1 | Leverage Deadlift |
| v2-e675d4d5 | v2 hinge (rig) | side, front | rig | 21 | 2 | One-Arm Side Deadlift |
| v2-b92994f5 | v2 hinge (rig) | side, front | rig | 21 | 2 | Rack Pull |
| v2-3cc27530 | v2 hinge (rig) | side, front | rig | 21 | 2 | Rack Pull with Bands |
| v2-25e9d98a | v2 hinge (rig) | side, front | rig | 21 | 2 | RDL (hantle/linki) |
| v2-32f95f57 | v2 hinge (rig) | side, front | rig | 21 | 2 | RDL (sztanga) |
| v2-217066d5 | v2 hinge (rig) | side, front | rig | 21 | 2 | Reverse Band Deadlift |
| v2-1d5a3bde | v2 hinge (rig) | side, front | rig | 21 | 2 | Reverse Band Sumo Deadlift |
| v2-4f59679e | v2 hinge (rig) | side, front | rig | 21 | 1 | Rickshaw Deadlift |
| v2-4168b80b | v2 hinge (rig) | side, front | rig | 21 | 2 | Single Arm RDL (hantel/linka) |
| v2-98ba999a | v2 hinge (rig) | side, front | rig | 21 | 1 | Single Leg RDL (hantel) |
| v2-a16a274d | v2 hinge (rig) | side, front | rig | 21 | 1 | Single Leg RDL (linki) |
| v2-c8af5f3e | v2 hinge (rig) | side, front | rig | 21 | 2 | Smith Machine Stiff-Legged Deadlift |
| v2-cf25d93d | v2 hinge (rig) | side, front | rig | 21 | 2 | Snatch Deadlift |
| v2-c6699ce1 | v2 hinge (rig) | side, front | rig | 21 | 2 | Stiff-Legged Barbell Deadlift |
| v2-28aec372 | v2 hinge (rig) | side, front | rig | 21 | 2 | Sumo Deadlift |
| v2-7e402027 | v2 hinge (rig) | side, front | rig | 21 | 1 | Sumo Deadlift (kettlebell) |
| v2-090a4146 | v2 hinge (rig) | side, front | rig | 21 | 2 | Sumo Deadlift with Bands |
| v2-66687887 | v2 hinge (rig) | side, front | rig | 21 | 2 | Sumo Deadlift with Chains |
| v2-494374a7 | v2 hinge (rig) | side, front | rig | 21 | 1 | Trap Bar Deadlift |
| v2-d53b7667 | v2 hip_abd_add (dane pozy) | front | 5 | 21 | 0 | Cable Hip Abduction |
| v2-c2f274b4 | v2 hip_abd_add (dane pozy) | front | 5 | 21 | 0 | Cable Hip Adduction |
| v2-90d6a092 | v2 hip_abd_add (dane pozy) | front | 5 | 21 | 0 | Hip Abduction |
| v2-de8f435e | v2 hip_abd_add (dane pozy) | front | 5 | 21 | 0 | Hip Adduction |
| v2-cc7ca140 | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Frog Pump |
| v2-262c4979 | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Glute Bridge |
| v2-7a023caa | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Glute Bridge (sztanga) |
| v2-cbfd8741 | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Hip Thrust (hantel) |
| v2-73ee8f10 | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Hip Thrust (sztanga) |
| v2-f10e14cb | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Single Leg Glute Bridge |
| v2-7be95118 | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Single Leg Hip Thrust |
| v2-eb88274b | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Smith Machine Hip Thrust |
| v2-63d0ca02 | v2 hip_bridge (dane pozy) | side | 5 | 21 | 1 | Stability Ball Hip Bridge |
| v2-7dcf80db | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Bottoms-Up Clean From The Hang Position |
| v2-36ba65d2 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Double Kettlebell Clean |
| v2-85f51e6a | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Double Kettlebell Jerk |
| v2-6db9758c | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Double Kettlebell Push Press |
| v2-388a60ea | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Double Kettlebell Snatch |
| v2-5998a379 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Dumbbell Clean |
| v2-a3e1ec59 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Kettlebell Clean |
| v2-3032b523 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Kettlebell Snatch |
| v2-19fe0dac | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 1 | Kettlebell Sumo High Pull |
| v2-caf88e83 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Kettlebell Swing |
| v2-029e4120 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | One-Arm Kettlebell Clean and Jerk |
| v2-ac58891d | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | One-Arm Kettlebell Jerk |
| v2-4ac06fcb | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | One-Arm Kettlebell Push Press |
| v2-18984b01 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | One-Arm Kettlebell Split Jerk |
| v2-1f4e244d | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 1 | One-Arm Kettlebell Swings |
| v2-80992396 | v2 kb_ballistic (dane pozy) | side | 12 | 21 | 0 | Snatch (hantel) |
| v2-b9b7fe8d | v2 kneeling_hinge (dane pozy) | side | 5 | 21 | 1 | Seated Good Mornings |
| v2-6223d523 | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Leg Curl |
| v2-3571db19 | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Leg Extension |
| v2-82cce245 | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Lying Leg Curl |
| v2-a438d185 | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Seated Band Hamstring Curl |
| v2-0685f5eb | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Single-Leg Leg Extension |
| v2-d1e11dd1 | v2 leg_isolation (dane pozy) | side | 9 | 21 | 0 | Slider Hamstring Curl |
| v2-1fe1eb53 | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Standing Cable Leg Curl |
| v2-eb51a76a | v2 leg_isolation (dane pozy) | side | 5 | 21 | 0 | Standing Leg Curl |
| v2-a6db8890 | v2 leg_machine (dane pozy) | side, front | 5 | 21 | 2 | Belt Squat Machine |
| v2-738d30b8 | v2 leg_machine (dane pozy) | side, front | 5 | 21 | 0 | Hack Squat |
| v2-a13ebdd8 | v2 leg_machine (dane pozy) | side | 5 | 21 | 0 | Leg Press |
| v2-454877ba | v2 leg_machine (dane pozy) | side, front | 5 | 21 | 1 | Lying Machine Squat |
| v2-2587cc3d | v2 leg_machine (dane pozy) | side, front | 5 | 21 | 1 | Pendulum Squat |
| v2-f0898c65 | v2 leg_machine (dane pozy) | side | 5 | 21 | 0 | Single Leg Press |
| v2-ad419fc0 | v2 lunge (dane pozy) | side, front | 9 | 21 | 1 | Barbell Side Split Squat |
| v2-06d303e5 | v2 lunge (dane pozy) | side, front | 9 | 21 | 0 | Barbell Step Up |
| v2-5ad748d7 | v2 lunge (dane pozy) | side, front | 10 | 21 | 0 | Barbell Walking Lunge, Lunges (sztanga) |
| v2-a85c57f4 | v2 lunge (dane pozy) | side, front | 5 | 21 | 1 | Bulgarian Split Squat (hantle) |
| v2-2e01d7ba | v2 lunge (dane pozy) | side, front | 5 | 21 | 1 | Bulgarian Split Squat (sztanga) |
| v2-ca841221 | v2 lunge (dane pozy) | side, front | 9 | 21 | 1 | Cossack Squat |
| v2-dcf75493 | v2 lunge (dane pozy) | side, front | 10 | 21 | 0 | Crossover Reverse Lunge, Curtsy Lunge |
| v2-1f740edf | v2 lunge (dane pozy) | side, front | 10 | 21 | 1 | Elevated Back Lunge |
| v2-4d1f59c1 | v2 lunge (dane pozy) | side, front | 9 | 21 | 1 | Lateral Lunge |
| v2-8dbe287e | v2 lunge (dane pozy) | side, front | 10 | 21 | 1 | Lunge Pass Through |
| v2-1aafa33b | v2 lunge (dane pozy) | side, front | 10 | 21 | 0 | Lunges (hantle), Walking Lunges |
| v2-0d4f664f | v2 lunge (dane pozy) | side, front | 6 | 21 | 0 | Pistol Squat |
| v2-7750b8bc | v2 lunge (dane pozy) | side, front | 10 | 21 | 0 | Reverse Lunge |
| v2-8ed4a503 | v2 lunge (dane pozy) | side, front | 5 | 21 | 1 | Single-Leg High Box Squat |
| v2-221038a2 | v2 lunge (dane pozy) | side, front | 10 | 21 | 1 | Slider Reverse Lunge |
| v2-1678441f | v2 lunge (dane pozy) | side, front | 5 | 21 | 1 | Smith Machine Bulgarian Split Squat |
| v2-d2fadfcb | v2 lunge (dane pozy) | side, front | 6 | 21 | 1 | Smith Machine Pistol Squat |
| v2-5960cf49 | v2 lunge (dane pozy) | side, front | 5 | 21 | 0 | Split Squat |
| v2-257ed5fb | v2 lunge (dane pozy) | side, front | 5 | 21 | 1 | Split Squat (linki) |
| v2-a9aeeb9b | v2 lunge (dane pozy) | side, front | 9 | 21 | 0 | Step Up |
| v2-056c9a0a | v2 lunge (dane pozy) | side, front | 5 | 21 | 1 | Suspended Split Squat |
| v2-a6fd393e | v2 mobility_floor (dane pozy) | side | 2 | 1 | 0 | Butterfly Stretch |
| v2-3d27de04 | v2 mobility_floor (dane pozy) | side | 3 | 21 | 0 | Cat-Cow |
| v2-ca949218 | v2 mobility_floor (dane pozy) | side | 2 | 1 | 0 | Child's Pose |
| v2-2c9eacfd | v2 mobility_floor (dane pozy) | side | 2 | 1 | 0 | Kneeling Hip Flexor Stretch |
| v2-3c98ea27 | v2 mobility_floor (dane pozy) | side | 2 | 1 | 0 | Seated Calf Stretch |
| v2-5a937c29 | v2 mobility_floor (dane pozy) | side | 2 | 1 | 0 | Seated Floor Hamstring Stretch |
| v2-0b5e1bd5 | v2 mobility_floor (dane pozy) | side, top | 2 | 1 | 0 | Side-Lying Quad Stretch |
| v2-5833bdb4 | v2 mobility_floor (dane pozy) | side | 2 | 1 | 0 | Supine Hamstring Stretch |
| v2-e7d01e90 | v2 mobility_floor (dane pozy) | side, front | 2 | 1 | 0 | The Straddle |
| v2-29c3db7f | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Chin To Chest Stretch |
| v2-2fb9b29c | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Overhead Triceps Stretch |
| v2-22927156 | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Side Neck Stretch |
| v2-0685b66e | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Standing Chest Stretch |
| v2-b30f6817 | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Standing Gastrocnemius Calf Stretch |
| v2-4f0f1495 | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Standing Lateral Stretch |
| v2-09f2e17a | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Standing Soleus And Achilles Stretch |
| v2-065e8416 | v2 mobility_stand (dane pozy) | side, front | 2 | 1 | 0 | Wall Calf Stretch |
| v2-0f2b4967 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Barbell Snatch |
| v2-23f30da5 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Block Clean |
| v2-9b96755c | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Block Power Clean |
| v2-2d9a9798 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Block Power Snatch |
| v2-a7859761 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Block Snatch |
| v2-5a68d83e | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Clean |
| v2-a0d2e907 | v2 olympic (dane pozy) | side | 20 | 21 | 0 | Clean and Jerk |
| v2-ccec6da7 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Clean Pull |
| v2-8bfb662b | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Hang Clean |
| v2-6fb2804f | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Hang Snatch |
| v2-62c9cd55 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Jerk Balance |
| v2-5f8093c1 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Jerk Dip Squat |
| v2-87247bfc | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Muscle Snatch |
| v2-6b72194a | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Power Clean |
| v2-cc415a52 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Power Jerk |
| v2-1f8c0252 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Power Snatch |
| v2-2aa4c788 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Snatch Balance |
| v2-f10a3c31 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Snatch Pull |
| v2-44cf51bf | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Split Clean |
| v2-e6b33cba | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Split Jerk |
| v2-e5302b2e | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Split Snatch |
| v2-43296e18 | v2 olympic (dane pozy) | side | 12 | 21 | 0 | Squat Jerk |
| v2-be95f0f2 | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Arnold Press |
| v2-848824de | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Band Shoulder Press |
| v2-cefdef6e | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Double Kettlebell Press |
| v2-a3ac1eba | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Kettlebell Arnold Press |
| v2-e0210546 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Kettlebell Press |
| v2-fdd8a66d | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Kettlebell Seated Press |
| v2-cb39fedf | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Landmine Linear Jammer |
| v2-ef8fe1ba | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Landmine Press |
| v2-22950c94 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Overhead Press (hantle) |
| v2-24b3b770 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Overhead Press (sztanga) |
| v2-3341088c | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 1 | Pike Push Up |
| v2-bcc39342 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Push Press |
| v2-2359b3a1 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Push Press - Behind the Neck |
| v2-cdbd2f82 | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Seated Barbell Military Press |
| v2-724a80f3 | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Seated Cable Shoulder Press |
| v2-5d048e7f | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Seated Shoulder Press (hantle) |
| v2-5a53ddc7 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | See-Saw Press (Alternating Side Press) |
| v2-7f5a5351 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Single Arm Overhead Press (hantel) |
| v2-60955f49 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Single-Arm Linear Jammer |
| v2-5e5a4706 | v2 overhead_press (dane pozy) | side, front | 9 | 21 | 0 | Standing Barbell Press Behind Neck |
| v2-2b4c40a8 | v2 overhead_press (dane pozy) | side, front | 12 | 21 | 0 | Wyciskanie nad głowę (linki) |
| v2-91a27706 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Alternate Leg Diagonal Bound |
| v2-a15a3af6 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Alternate Leg Push-Off |
| v2-28de54ca | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Bench Jump |
| v2-19b9b156 | v2 plyo (dane pozy) | side, front | 12 | 21 | 1 | Box Jump |
| v2-0d051610 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Box Skip |
| v2-180c6270 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Broad Jump |
| v2-2b03274b | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Depth Jump |
| v2-5d133db6 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Double Leg Butt Kick |
| v2-422511d4 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Dumbbell Seated Box Jump |
| v2-6a47a192 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Frog Hops |
| v2-76043073 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Front Cone Hops |
| v2-1a13ae62 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Jump Squat |
| v2-b3f843e8 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Lateral Bound |
| v2-c8f0a98b | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Lateral Box Jump |
| v2-55f6465c | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Lateral Cone Hops |
| v2-db0b1521 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Side Hop-Sprint |
| v2-b178bf10 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Side Standing Long Jump |
| v2-9d1f8250 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Side to Side Box Shuffle |
| v2-65e9e46e | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Single Leg Butt Kick |
| v2-cc1bcae5 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Single Leg Push-Off |
| v2-c834ca8d | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Single-Leg Hop Progression |
| v2-790ce712 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Single-Leg Lateral Hop |
| v2-b484cbc1 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Single-Leg Stride Jump |
| v2-1e092851 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Split Jump |
| v2-80c181e4 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Star Jump |
| v2-865b4a39 | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Tuck Jump |
| v2-0b386bfb | v2 plyo (dane pozy) | side, front | 12 | 21 | 0 | Weighted Jump Squat |
| v2-bdab3821 | v2 pull_up (dane pozy) | side, front | 6 | 21 | 1 | Chin Up, Neutral Grip Pull Up |
| v2-069ea788 | v2 pull_up (dane pozy) | side, front | 2 | 1 | 1 | Dead Hang |
| v2-c4732439 | v2 pull_up (dane pozy) | side, front | 5 | 21 | 1 | Gironda Sternum Chins |
| v2-025703ab | v2 pull_up (dane pozy) | side, front | 6 | 21 | 0 | Gorilla Chin/Crunch |
| v2-94a47dda | v2 pull_up (dane pozy) | side, front | 6 | 21 | 1 | Mixed Grip Chin |
| v2-d95724e7 | v2 pull_up (dane pozy) | side, front | 6 | 21 | 1 | One Arm Chin-Up |
| v2-46c07f32 | v2 pull_up (dane pozy) | side, front | 6 | 21 | 1 | Pull Up |
| v2-606cb12f | v2 pull_up (dane pozy) | side, front | 3 | 21 | 1 | Scapular Pull-Up |
| v2-98389761 | v2 pull_up (dane pozy) | side, front | 6 | 21 | 1 | Side To Side Chins |
| v2-918f18f1 | v2 pull_up (dane pozy) | side, front | 6 | 21 | 1 | Wide-Grip Rear Pull-Up |
| v2-13a17ec1 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Close-Grip Front Lat Pulldown |
| v2-cc52c176 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Full Range-Of-Motion Lat Pulldown |
| v2-6b18b2d4 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Lat Pulldown |
| v2-51b2ddc0 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Single Arm Lat Pulldown |
| v2-f99e9812 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Straight Arm Pulldown |
| v2-beafaa84 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Underhand Lat Pulldown |
| v2-12d67923 | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | V-Bar Pulldown |
| v2-bf9f4c9f | v2 pulldown (dane pozy) | side, front | 9 | 21 | 0 | Wide-Grip Pulldown Behind The Neck |
| v2-580a7697 | v2 pushup_plank (dane pozy) | side, front | 9 | 21 | 1 | Barbell Rollout from Bench |
| v2-5eaf293f | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 1 | Close-Grip Push-Up |
| v2-33728590 | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 0 | Decline Push Up |
| v2-6934b700 | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 0 | Diamond Push Up |
| v2-5ae966a2 | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 0 | Incline Push Up |
| v2-fbddec36 | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 1 | Incline Push-Up Close-Grip |
| v2-0688050d | v2 pushup_plank (dane pozy) | side, front | 12 | 21 | 0 | Inverted Row |
| v2-99f6005e | v2 pushup_plank (dane pozy) | side, front | 9 | 21 | 0 | Mountain Climbers |
| v2-823951c9 | v2 pushup_plank (dane pozy) | side, front | 2 | 1 | 1 | Plank |
| v2-9c2273eb | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 1 | Plank Shoulder Taps |
| v2-3787c00b | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 1 | Push Up |
| v2-23d0c175 | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 2 | Push-Up Wide |
| v2-d9b3db60 | v2 pushup_plank (dane pozy) | side, front | 9 | 21 | 0 | Rollout (sztanga) |
| v2-47c56b5d | v2 pushup_plank (dane pozy) | side, front | 12 | 21 | 1 | Single-Arm Push-Up |
| v2-3f3ac7dd | v2 pushup_plank (dane pozy) | side, front | 12 | 21 | 1 | Standing Barbell Rollout |
| v2-9b5dad48 | v2 pushup_plank (dane pozy) | side, front | 8 | 21 | 1 | Suspended Fallout |
| v2-02330f2e | v2 pushup_plank (dane pozy) | side, front | 5 | 21 | 0 | Suspended Push-Up |
| v2-b3aefaee | v2 rotator_cuff (dane pozy) | front, side | 12 | 21 | 0 | Band Pull Apart |
| v2-36493242 | v2 rotator_cuff (dane pozy) | front, side | 5 | 21 | 1 | Cable Internal Rotation |
| v2-f14036ec | v2 rotator_cuff (dane pozy) | front, side | 5 | 21 | 0 | External Rotation (hantel) |
| v2-63f41516 | v2 rotator_cuff (dane pozy) | front, side | 5 | 21 | 1 | External Rotation (linki) |
| v2-30c1e649 | v2 rotator_cuff (dane pozy) | front, side | 5 | 21 | 1 | External Rotation with Band |
| v2-ed8e5219 | v2 rotator_cuff (dane pozy) | front, side | 5 | 21 | 0 | Internal Rotation with Band |
| v2-ba28b4c1 | v2 rotator_cuff (dane pozy) | front, side | 9 | 21 | 0 | Reverse Flyes With External Rotation |
| v2-75c4c87a | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Barbell Rear Delt Row |
| v2-8bcf76c4 | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Bent Over Row (hantle) |
| v2-b2ff0599 | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Bent Over Row (linki) |
| v2-e62976fd | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Bent Over Row (sztanga) |
| v2-9b604160 | v2 row (dane pozy) | side, top | 5 | 21 | 0 | Chest Supported Row |
| v2-db028337 | v2 row (dane pozy) | side, top | 9 | 21 | 0 | Lying T-Bar Row |
| v2-c4226294 | v2 row (dane pozy) | side, top | 5 | 21 | 0 | One Arm Row (hantle) |
| v2-ecc11e6d | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Pendlay Row |
| v2-45178514 | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Reverse Grip Bent Over Row |
| v2-52011ca1 | v2 row (dane pozy) | side, top | 5 | 21 | 0 | Seal Row (sztanga) |
| v2-8765eb69 | v2 row (dane pozy) | side, top | 5 | 21 | 1 | Smith Machine Bent Over Row |
| v2-fa959a6c | v2 row (dane pozy) | side, top | 9 | 21 | 1 | T-Bar Row |
| v2-987d027e | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Barbell Shrug Behind The Back |
| v2-2559a5e0 | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Calf-Machine Shoulder Shrug |
| v2-eba97e0b | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Leverage Shrug |
| v2-4d3ceb15 | v2 shrug (dane pozy) | front, side | 5 | 21 | 0 | Middle Back Shrug |
| v2-cee78836 | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Shrugs (hantle) |
| v2-8282153c | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Shrugs (linki) |
| v2-dcbda816 | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Shrugs (sztanga) |
| v2-52cb0e5b | v2 shrug (dane pozy) | front, side | 3 | 21 | 0 | Smith Machine Behind the Back Shrug |
| v2-6a5ce85d | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | Backward Medicine Ball Throw |
| v2-2e99df89 | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | Medicine Ball Scoop Throw |
| v2-0bd096af | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | Medicine Ball Slam |
| v2-2b806c0a | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | One-Arm Medicine Ball Slam |
| v2-82ea9675 | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | Sled Drag (Harness) |
| v2-e25bc428 | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | Sled Push |
| v2-28bc4dba | v2 sled_throw (dane pozy) | side | 12 | 21 | 0 | Standing Two-Arm Overhead Throw |
| v2-910da2f0 | v2 sled_throw (dane pozy) | side, front | 12 | 21 | 0 | Wall Ball |
| v2-3a4d27e0 | v2 squat (rig) | side, front | rig | 21 | 2 | Back Squat |
| v2-cc0e992c | v2 squat (rig) | side, front | rig | 21 | 2 | Band Squat |
| v2-a8dd07f8 | v2 squat (rig) | side, front | rig | 21 | 3 | Barbell Hack Squat |
| v2-e37d174c | v2 squat (rig) | side, front | rig | 21 | 2 | Bodyweight Squat |
| v2-2ddea06a | v2 squat (rig) | side, front | rig | 21 | 2 | Box Squat |
| v2-7910c1ca | v2 squat (rig) | side, front | rig | 21 | 2 | Box Squat with Bands |
| v2-28d782f8 | v2 squat (rig) | side, front | rig | 21 | 2 | Box Squat with Chains |
| v2-018d7b42 | v2 squat (rig) | side, front | rig | 21 | 2 | Cable Squat |
| v2-f46b5028 | v2 squat (rig) | side, front | rig | 21 | 2 | Dip Belt Squat |
| v2-c4a01441 | v2 squat (rig) | side, front | rig | 21 | 2 | Double Kettlebell Front Squat |
| v2-387c4787 | v2 squat (rig) | side, front | rig | 21 | 2 | Dumbbell Squat |
| v2-495b1ef2 | v2 squat (rig) | side, front | rig | 21 | 2 | Front Squat |
| v2-8102c598 | v2 squat (rig) | side, front | rig | 21 | 2 | Goblet Squat |
| v2-1b564ece | v2 squat (rig) | side, front | rig | 21 | 2 | Landmine Squat |
| v2-693fce9c | v2 squat (rig) | side, front | rig | 21 | 2 | One-Arm Overhead Kettlebell Squat |
| v2-f463b71c | v2 squat (rig) | side, front | rig | 21 | 2 | Overhead Squat |
| v2-fa3c435c | v2 squat (rig) | side, front | rig | 21 | 2 | Przysiad z pasem (linki) |
| v2-3efa49f5 | v2 squat (rig) | side, front | rig | 21 | 2 | Reverse Band Box Squat |
| v2-dc5107cc | v2 squat (rig) | side, front | rig | 21 | 2 | Reverse Band Power Squat |
| v2-64bcd5a4 | v2 squat (rig) | side, front | rig | 21 | 2 | Smith Machine Squat |
| v2-fe6ab1c5 | v2 squat (rig) | side, front | rig | 21 | 2 | Squat with Bands |
| v2-05cc8c13 | v2 squat (rig) | side, front | rig | 21 | 2 | Squat with Chains |
| v2-14e16c41 | v2 squat (rig) | side, front | rig | 21 | 1 | Sumo Squat (hantel) |
| v2-b5d21cbd | v2 squat (rig) | side, front | rig | 1 | 0 | Wall Sit |
| v2-bc41eb23 | v2 squat (rig) | side, front | rig | 21 | 2 | Zercher Squat |
| v2-30483bf5 | v2 strongman (dane pozy) | side | 12 | 21 | 0 | Yoke Walk |
| v2-dbd31918 | v2 thruster (dane pozy) | side | 12 | 21 | 1 | Clean and Press |
| v2-e0d1de86 | v2 thruster (dane pozy) | side | 12 | 21 | 1 | Kettlebell Thruster |
| v2-3dccbe98 | v2 thruster (dane pozy) | side | 12 | 21 | 1 | Thruster (hantle) |
| v2-b66bacf5 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Band Overhead Triceps Extension |
| v2-34e33921 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Band Skull Crusher |
| v2-7de751a9 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Cable Incline Triceps Extension |
| v2-052e02c5 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Cable Lying Triceps Extension |
| v2-0f5fb5ab | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Cable Overhead Extension |
| v2-d091ee3c | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Chain Handle Extension |
| v2-fc077226 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Decline Dumbbell Triceps Extension |
| v2-4619f8ca | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Decline EZ Bar Triceps Extension |
| v2-dc174045 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Dumbbell One-Arm Triceps Extension |
| v2-6a4b3743 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Incline Barbell Triceps Extension |
| v2-2d03b927 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Kettlebell Overhead Triceps Extension |
| v2-e5dbebee | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Kneeling Cable Triceps Extension |
| v2-6f87c933 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Lying Close-Grip Barbell Triceps Extension Behind The Head |
| v2-0dfdde29 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Machine Triceps Extension |
| v2-b69fa461 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | One-Arm Lying Dumbbell Triceps Extension |
| v2-f614a577 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Overhead Triceps Extension (EZ) |
| v2-7576a52a | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Overhead Triceps Extension (hantel) |
| v2-1088135c | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Reverse Grip Triceps Pushdown |
| v2-b5db3cdf | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Single Arm Triceps Pushdown |
| v2-d20f4581 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Skullcrusher (EZ) |
| v2-03fc4709 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Skullcrusher (hantle) |
| v2-4cbfe848 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Skullcrusher (sztanga) |
| v2-036183e5 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Standing Low-Pulley One-Arm Triceps Extension |
| v2-ebf8b033 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Standing Overhead Barbell Triceps Extension |
| v2-93f7f3b2 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Tate Press |
| v2-7ef2ed22 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Triceps Kickback |
| v2-5e67259e | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Triceps Kickback (linki) |
| v2-02b8c2e9 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Triceps Pushdown |
| v2-c2b5ebc6 | v2 triceps (dane pozy) | side | 5 | 21 | 0 | Two-Arm Dumbbell Kickback |
| v1-Calf Press (leg press) | v1 (lib/figures/data.json) | side | 2 | 21 | 0 | Calf Press (leg press) |
| v1-Rowing Machine | v1 (lib/figures/data.json) | side | 3 | 42 | 0 | Rowing Machine |
| v1-Triceps Dips (ławka) | v1 (lib/figures/data.json) | side | 2 | 21 | 0 | Triceps Dips (ławka) |
