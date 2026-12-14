# RM — tytuły i opisy stron rodzin ćwiczeń „Jak robić” (KO-202)
Rola: programista. Repo **techniqueatlas** (nie trening). Baza: `main` @ 2e4246d. Gałąź: `strona/rodziny-jak-robic`. Koordynator: session_01T66VBxKphtY8cD18r5UiXt (raporty, pytania i STOP tylko tam, przez send_message).

## Po co (dane z Search Console, 27.11–14.12.2026)
Strony rodzin (`/{lang}/movements/{rodzina}/`) stoją na 1. stronie wyników (pozycja 7–9) na frazy „how to do X correctly”, „X workout plan” i mają 0 kliknięć. Przykład: `/en/movements/overhead-press/` — tytuł „Exercises: Overhead press”, opis „23 entries, including Handstand Push-Up, Landmine Linear Jammer, Pike Push-Up.” — nie odpowiada na pytanie.
Decyzja właściciela 14.12.2026 (KO-202): zmienić teraz tytuły i opisy **tylko stron rodzin**, brzmienie „Jak robić” (wybór w AskUserQuestion, wzór niżej).

## Wzór (wybrany przez właściciela; liczby zawsze z danych)
- Tytuł: `How to do {rodzina}: {n} variations` — PL: `Jak robić {rodzina}: {n} odmiany/odmian` (liczba mnoga przez istniejący mechanizm `rzeczownik`).
- Opis: `{Rodzina} technique: setup, movement and common mistakes for {n} variations, {f} with a movement drawing. Start with: {A}, {B}.`
  - **Prawdziwość (twarde):** „setup, movement and common mistakes” tylko gdy co najmniej jedno ćwiczenie rodziny ma te sekcje na swojej stronie; jeśli liczba ćwiczeń ze wskazówkami `c` < n — użyj liczby `c` zamiast `n` w tej części albo wariantu bez obietnicy (zaproponuj; nigdy nie obiecuj treści, której nie ma). „{f} with a movement drawing” pomiń, gdy f = 0.
  - „Start with”: najpierw ćwiczenia indeksowane (pełna karta, S6), potem reszta; kolejność deterministyczna; nazwy jak w h1 (`nazwaLokalna ?? name`).
  - Limity z `LIMITY` (`src/szablony.mjs:14`: tytuł ≤ 60, opis 50–160) — dla długich języków skracaj według istniejącego wzorca (odpadają przykłady, potem fraza o rysunku); tytuł za długi → wariant krótszy bez liczby (zaproponuj w PRZEKAZANIU).
  - Unikalność tytułów i opisów oraz „bez powtórzeń z tytułem” jak dziś (`tests/szablony.test.mjs:111`) — jeśli reguła „bez powtórzeń” koliduje z celem (nazwa rodziny ma być w tytule i opisie), zmień ją tylko dla rodzin, z testem i komentarzem z datą i KO-202.
- Mięśnie i sprzęt (`/muscles/`, `/equipment/`) — **bez zmian** („Exercises: …” zostaje). H1 strony rodziny — bez zmian (decyzja dotyczy wyniku w Google, nie wyglądu strony).

## Granice
- **Eksperyment opisów KO-179/KO-180 (docs/54, sekcja „Eksperyment opisów”, zamrożenie do oceny w styczniu):** strony ćwiczeń nie mogą się zmienić ani o znak. `tests/eksperyment-opisow.test.mjs` (odcisk `tests/dane/odcisk-opisow-main.json`) musi przejść **bez odświeżania odcisku**. Jeśli przejść nie może (np. wspólny klucz w `src/szablony/<lang>.json` albo `src/ui/<lang>.json`) → nowe klucze zamiast zmiany starych; gdy i to niemożliwe → STOP i pytanie.
- W docs/54, sekcja eksperymentu: dopisek „14.12.2026 (KO-202): zmienione tytuły i opisy stron rodzin; strony ćwiczeń bez zmian; ryzyko kanibalizacji fraz rodzina ↔ ćwiczenie z pary — rodziny par (delt_raise, olympic, curl i in. — wylicz z par) do oznaczenia przy ocenie”.
- Nie zmieniaj config.json, PIN.json, slugów. Nie scalaj. Repo PUBLICZNE: bez sekretów i danych osobowych.
- Języki: piszesz **en i pl** (naturalnie, jak trener — bez „przewodnik”, „kompleksowy”). Pozostałe 33 języki: przez API — workflow `przeklad-tlumaczen.yml` startuje tylko z `main`, z polem `galaz_tekstow` = Twoja gałąź; **uruchamia koordynator** (najpierw `tylko_szacuj`). Przygotuj teksty tak, żeby skrypt `scripts/przeklad/przeklad-api.mjs` je zobaczył (źródło `szablony`) — sprawdź, jak wybiera nowe klucze; w PRZEKAZANIU podaj dokładne wejścia workflowu. Do czasu przekładu pozostałe języki zostają na starym brzmieniu (nowe klucze z fallbackiem na stare — test, że żaden język nie ma pustego/angielskiego tytułu).

## Kroki
1. `npm ci`, `npm run dane`; przeczytaj `src/szablony.mjs` (szablonyKategorii, rzeczownik, LIMITY), `src/pages.mjs` (filterPage), `tests/szablony.test.mjs`, `tests/z34-zasieg.test.mjs`, docs/54 (eksperyment, Z-22, Z-34).
2. Test przed kodem: tytuł/opis rodziny (en, pl) wg wzoru, limity, unikalność, prawdziwość (c, f z danych), strony mięśni/sprzętu i ćwiczeń bez zmian (porównanie z main dla wszystkich 35 języków).
3. Kod + teksty en/pl. `node src/szablony.mjs --strony | grep movements`-podobny wydruk: tabela przed/po dla wszystkich rodzin en i pl do PRZEKAZANIA.
4. `npm test` cały + `npm run build` zielone. Push (`git -c push.negotiate=true push -u origin strona/rodziny-jak-robic`), PR do `main` (bez scalania), zielony `tests.yml` PR-a.
5. PRZEKAZANIE (send_message do koordynatora): gałąź, SHA, PR, CI, tabela en/pl przed/po, liczba rodzin skróconych przez limit, wejścia workflowu przekładu, odstępstwa od wzoru z powodem.

## Kontekst sesji
Limit kontekstu ok. 30% (przy ok. 30% domknij krok, commit, `STAN-AGENTA.md` w katalogu głównym, PRZEKAZANIE). Recenzję niezależną zleca koordynator innej sesji — nie recenzuj własnej pracy.
