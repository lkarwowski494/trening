# Sesja CC: eksperyment opisów w wynikach wyszukiwania (techniqueatlas)
Koordynator: session_01T66VBzThnXikLhgMY71EzY (raporty, STOP i PRZEKAZANIE tylko przez send_message do tego ID).

1. Rola: 08-programista, tryb build. Bez promptu roli z biblioteki (WG-25); działaj wg tego polecenia i CLAUDE.md repo. Tożsamość commitów jak w historii, trailery Co-Authored-By i Claude-Session.
2. Start: gałąź `strona/eksperyment-opisy` od `main` @ 34b4944 (sprawdź). `npm ci && npm run dane`.
3. Decyzja właściciela 02.12.2026 (KO-179), cytat dosłowny: „1 i 2 zgodnie z rekomendacja” — (1) zmiana dla wybranych ćwiczeń we wszystkich 35 językach, (2) wdrożenie teraz, ocena w styczniu 2027. Propozycja właściciela: „Wyselekcjonujesz pary odpowiadajacych sobie zapytan … 6 z nich zmienimy a 6 zostawimy po staremu i poobserwujemy”.
4. Co zmienić. Opis meta ćwiczenia powstaje w `src/szablony.mjs` (kolejka0, ok. :81): `[cue('move',0), miesnie, sprzet, cue('setup',0), cue('tips',0), …]`. Ćwiczenia bez `cues.move` mają dziś opis zaczynający się od mięśni („Main muscles: …”). Eksperyment: dla 6 slugów z grupy ZMIANA kolejność początku to `cue('move',0), cue('setup',0), cue('tips',0), miesnie, sprzet, …` (najpierw wskazówka ruchu/ustawienia, potem mięśnie i sprzęt) — bez nowego tekstu, tylko kolejność. Reszta algorytmu (limity, powtórzenia słów tytułu, bliźniacy) bez zmian.
   - ZMIANA: single-arm-dumbbell-row, preacher-curl, dumbbell-curl, cable-lateral-raise, single-arm-dumbbell-lateral-raise, clean-and-jerk.
   - KONTROLA (bez zmian): leg-extension, barbell-curl, ez-bar-curl, power-clean, box-jump, face-pull.
   - Pary i losowanie (seed 20261202) — dziennik koordynacji 02.12. Lista w jednym pliku danych (np. `src/eksperymenty.json`: nazwa, data startu 2026-12-02, decyzja KO-179, pary zmiana/kontrola, seed), czytanym przez szablony; bez list w kodzie.
5. Testy (nowe, przed kodem):
   a) dla każdego z 6 slugów ZMIANA i każdego z 35 języków: opis zaczyna się od zdania wskazówki (część `zrodlo` z `cues.`), jeśli ćwiczenie ma wskazówkę w tym języku; w limitach długości;
   b) NIEZMIENNIK: opisy i tytuły WSZYSTKICH innych ćwiczeń (w tym 6 kontrolnych) we wszystkich 35 językach identyczne jak na `main` 34b4944 — porównanie wyniku funkcji szablonów (bez pełnego buildu, jeśli się da) z zapisanym odciskiem z main; to pilnuje, że kontrola i reszta strony się nie zmieniły (rozdzielanie bliźniaków może przenosić zmiany — wtedy STOP z listą);
   c) plik eksperymentu: rozłączne grupy, 6+6, slugi istnieją.
   Zmiana istniejącej asercji testu poza oczekiwanym opisem 6 slugów ZMIANA — STOP i pytanie przez koordynatora (WG-27).
6. Dokumenty: docs/54 — wpis „Eksperyment opisów (02.12.2026, KO-179)”: hipoteza (opis zaczynający się od wskazówki ruchu daje wyższy CTR niż opis od listy mięśni), pary, metryka (CTR i kliknięcia stron, różnica zmiana−kontrola w GSC od dnia wdrożenia vs okres 29.11–02.12), ocena styczeń 2027 (ZB-058), zamrożenie szablonów opisów do oceny, ograniczenia (mało danych, Google może przepisać opis). Bez nazw firm w treściach strony.
7. Testy celowane lokalnie (WG-26: grep po szablon|opis|description|eksperyment), bez pełnego `npm test` (WG-24). Jeden push, zielony tests.yml na końcowym SHA. Raport: lista 6×35 nowych opisów (przynajmniej en pełne brzmienie przed/po), dowód niezmiennika.
8. Zakazy: nie scalasz do main, nie otwierasz PR, nie zmieniasz workflowów, nigdy --no-verify ani force-push, bez pytań do właściciela, bez kosztów API.
9. Pułap sesji 8 USD (STOP 10). Od 30% okna: stan w pliku, PRZEKAZANIE częściowe. PRZEKAZANIE: SHA, run tests.yml, wyniki testów, przykłady przed/po.
