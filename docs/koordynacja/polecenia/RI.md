# RI — scalenie tury RH (KO-188…193) do `figury/anatomia-scalenie`, generowane, docs/18, klasyfikacja czerwonych
Rola: programista. Repo trening. Koordynator: session_01BM51ogvGoECA4D56kkmQ8J (raporty i STOP tylko tam).
Wzór pracy: `git fetch origin koordynacja && git show origin/koordynacja:docs/koordynacja/polecenia/RC.md` (to samo zadanie dla poprzedniej tury — przeczytaj w całości; raport RC w `docs/koordynacja/stan.md`, wpis 18:40 UTC 06.12). Decyzje: `docs/koordynacja/decyzje.md` KO-187…KO-193. Ustalenia badacza: `docs/koordynacja/ko-182/pytania-rh1.md`, `pytania-rh1c.md`, `pytania-rh2.md`.

Baza: `figury/anatomia-scalenie` @ 3c77109e (scalenie RA/RB/RE/RF/RG przez RC). Pracuj na tej samej gałęzi (push fast-forward, bez force).
Gałęzie do scalenia (każda zawiera swoje poprzedniczki):
- `figury/anatomia-rh1` @ 885aa78e (od 669d9745; Lying Machine Squat, arkusz, werdykty RH1),
- `figury/anatomia-rh1d` @ a6c24410 (⊃ rh1c 91946be7: shrug/Block Power Clean, Lower Back Curl, Box Jump, Clean and Press, Thruster, Side-Lying Quad widok z góry),
- `figury/anatomia-rh1e` (⊃ rh1b 394a6ed4: Hack/Belt/Pendulum/siedzące wspięcia + testy; SHA przyśle koordynator — scal ją jako ostatnią z rh1),
- `figury/anatomia-rh2b` @ 7fd08c16 (⊃ rh2 c37bff67: Wrist Curl, Kickback, High Cable Curl, pulldown, Kneeling Cable Triceps, Lying Pronation/Supination),
- `figury/anatomia-rh2c` (⊃ rh2: Rope Rear-Delt Rows, Bent Press, Bosu; SHA przyśle koordynator).
Jeśli rh1e/rh2c jeszcze nie przyszły — scal resztę, przelicz i wypchnij; ostatnie dwie dołóż po wiadomości.

Zadania:
1. Scalenia. Konflikty spodziewane: lib/figures/v2/families.ts (EXERCISE_VIEWS: rh1d dodaje 'top' Side-Lying Quad, rh2 usuwa 'side' High Cable Curl — zachowaj oba), lib/figures/v2/gear.ts/contract.ts/draw.ts/scene.ts (rh1b — tylko po jednej stronie), tests/fixtures/figury-v2-zlote.json i nagłówek tests/figures-v2-zgodnosc-wsteczna.test.ts (wpisy zmian celowych ze wszystkich stron), tests/figury-anatomia-wyjatki.json (scalenie po kluczach jak RC), docs/21 (wszystkie wpisy backlogu), tests/figury-p2-r3.test.ts (lista rozszerzeń widoków z obu stron). Generowane przeliczaj, nie scalaj ręcznie.
2. Generowane w osobnych commitach (jak RC): data.json, pokrycie katalogu, README, docs/19, docs/55, schematy, raport kontroli anatomii.
3. Wzorzec zgodności wstecznej: przelicz i przypisz KAŻDĄ zmianę odcisku do naprawy (RA/RB/RE/RF/RG/RH1…RH2c) w nagłówku testu; zmiana bez przypisania = STOP.
4. docs/18: wpis decyzji KO-191 (06.12.2026, High Cable Curl — tylko widok z przodu) ze znacznikiem `[usuwa]`, `[wdrożenie: kod]` i `[test: …]` pilnującym BRAKU widoku z boku (test z datą 06.12.2026); `npm run check:decyzje` zielony. Sprawdź też, czy usunięcie nieruchomego oparcia w Pendulum (KO-193) zostało — jeśli tak, ten sam tryb `[usuwa]`.
5. Pełne Jest na scaleniu (jedno naraz), czerwone pliki powtórzone pojedynczo; tabela klas A/B/C/D jak RC. Klasa C naprawiaj z testem; D opisz.
6. Lista rodzin ukrytych do recenzji RD z liczbą ćwiczeń oraz zbiorcza lista „do potwierdzenia przez RD” z werdyktów rh1/rh1b/rh1c/rh1d/rh2/rh2b/rh2c (uproszczenia, przybliżenia, „jedno źródło”, ExRx nieprzeczytany ponownie, uwagi typu „talerz nakłada się na tułów”) — zapisz w `docs/research/figury-ko182-do-rd.md` (bez długich cytatów).
7. Nie zmieniaj statusów rodzin ani docs/research/figury-recenzja.json. Nie scalaj do integracja-1-1.
Przed pushem `npm run verify:lekkie`. Kontekst > ok. 30% → kończ z „Zostało” (commit, STAN-AGENTA.md, push). Po pushu PRZEKAZANIE (gałąź, SHA, konflikty i rozwiązania, tabela A–D, rodziny do RD, ścieżka listy do RD) i koniec tury.
