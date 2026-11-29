# Sesja CB: przegląd API wskazówek ćwiczeń w 33 językach — aplikacja (trening)
Koordynator: session_01T66VBzThnXikLhgMY71EzY (raporty, STOP i PRZEKAZANIE tylko przez send_message do tego ID).

1. Rola: tlumacz + 08-programista, tryb build. Bez promptu roli z biblioteki (WG-25); działaj wg tego polecenia i CLAUDE.md repo trening (repo PUBLICZNE: zero sekretów i danych osobowych w commitach, logach, artefaktach). Trailery Co-Authored-By i Claude-Session.
2. Kontekst: strona techniqueatlas.com włącza 33 języki do Google (decyzje właściciela 29.11.2026). Teksty wskazówek ćwiczeń (ustawienie, ruch, wskazówki, błędy) strona bierze z eksportu aplikacji z tagu wydania (PIN v1.1.1-b1042). Plan: repo techniqueatlas, gałąź strona/plan-jezykow, docs/56-plan-jezykow.md (pkt b, krok 4, F5): ok. 420 z 516 zdań nowych od 1.0 nie miało osobnego przeglądu API (W-12 z 12.11 przejrzał 96); R-010 zamknięte przeglądem API 22/28/31.10 (K-P4-2).
3. Decyzje właściciela (cytaty dosłowne, AskUserQuestion koordynatora 29.11.2026, KO-166, KO-167, KO-169):
   - „Tak, przed włączeniem” + „Przegląd teraz, włączenie nie czeka (Rekomendowane)” — przegląd od razu; poprawki trafią na stronę z najbliższym wydaniem aplikacji; włączenie języków na stronie nie czeka.
   - Model: „Najlepszy, do ok. 28 USD” (opus).
   - Koszt: „Tak, do 41 USD (Rekomendowane)” — Twoja część: górna granica ≤ 28 USD (zgoda_koszt dla tego przebiegu).
4. Kroki:
   a) Gałąź `claude/przeglad-wskazowek-33` od `main`. Ustal źródło 420 zdań (docs: W-12, R-010, K-P4-2; klucze wskazówek w lib/locales / słownikach) i listę języków (33 języki strony = wszystkie poza pl, en).
   b) Workflow „Przegląd tłumaczeń (API, ręcznie)” (.github/workflows/przeglad-tlumaczen.yml) przegląda całe słowniki. Najpierw `tylko_szacuj` dla całości. Jeśli górna granica pełnego przeglądu ≤ 28 USD — możesz przejrzeć całość (lepsze pokrycie). Jeśli > 28 USD — zawęź do 420 zdań: filtr w skrypcie (wejście przez istniejący parametr albo nowa opcja skryptu z testem). Zmiana pliku workflowu — NIE sam: STOP i opis zmiany dla koordynatora (CLAUDE.md: workflowy wypycha koordynator po przebiegu dowodowym).
   c) Przebieg płatny (opus), odbiór wyników; koszt rzeczywisty zapisz w raporcie (docs/lokalizacja/…, wzorem istniejących).
   d) Nałóż poprawki wg reguł repo (słownik terminów `docs/lokalizacja/slownik-terminow.json`, strażnik tests/slownik-terminow.test.ts; rejestr twierdzeń, jeśli dotyczy; teksty naturalne). Krytyczne i średnie — nałóż; niskie — wg oceny, odrzucone z powodem w raporcie. Wskazówki techniki: tylko tłumaczenia; treść merytoryczna (pl/en) bez zmian — gdy uwaga dotyczy merytoryki źródła, wpisz ją do raportu jako otwarte pytanie.
   e) Przed pushem `npm run verify` (CLAUDE.md, znacznik verify dla haka pre-push). Push, zielony tests.yml, PRZEKAZANIE: SHA, przebiegi, koszt rzeczywisty, liczby uwag (krytyczne/średnie/niskie, nałożone/odrzucone), lista otwartych pytań merytorycznych.
5. Zakazy: nie scalasz do main, nie otwierasz PR (zrobi koordynator), nie tworzysz tagów ani buildów TestFlight, nie zmieniasz workflowów, nigdy --no-verify ani force-push, bez pytań do właściciela. Koszt API ponad 28 USD — STOP.
6. Pułap sesji 15 USD (STOP 19). Od 30% okna: stan w pliku, PRZEKAZANIE częściowe.
