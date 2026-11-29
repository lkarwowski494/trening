# Sesja CA: 33 języki do Google — strona (techniqueatlas)
Koordynator: session_01T66VBzThnXikLhgMY71EzY (raporty, STOP i PRZEKAZANIE tylko przez send_message do tego ID).

1. Rola: 08-programista, tryb build. Bez promptu roli z biblioteki (WG-25); działaj wg tego polecenia, docs/56-plan-jezykow.md i CLAUDE.md repo. Tożsamość commitów jak w historii, trailery Co-Authored-By i Claude-Session.
2. Start: gałąź `strona/jezyki-33` od `main` @ d6b770c (sprawdź FETCH_HEAD = d6b770cf…). Dociągnij `git fetch origin strona/plan-jezykow` i cherry-pick a2b82f2 (docs/56 — plan sesji BY; idzie w tym samym PR). `npm ci && npm run dane`.
3. Decyzje właściciela 29.11.2026 (pytania AskUserQuestion koordynatora, cytaty dosłowne; zapis KO-163…KO-169):
   - KO-163 (F1): „Tak, AI wystarcza (Rekomendowane)” — przegląd API Claude spełnia „przegląd” z D3.
   - KO-164 (F3): „Najpierw ponowne sprawdzenie (Rekomendowane)” — hu, nb, sv, uk, vi: ponowny przegląd API przed włączeniem; włączamy 33 razem.
   - KO-165 (F4): „Tak, najpierw podłączyć (Rekomendowane)”; opis opcji: „Wymaga rozszerzenia jednego testu szablonów z pl/en na wszystkie języki”.
   - KO-168 (F6): „Test sam podaje podzbiór języków (Rekomendowane)”; opis: „Test dalej sprawdza, że język spoza listy jest ukryty i że dodanie języka działa, ale na własnej, testowej liście języków zamiast prawdziwego ustawienia. Do tego nowe sprawdzenie, że w ustawieniu strony jest wszystkie 35.”
   - KO-169 (koszt): „Tak, do 41 USD (Rekomendowane)” — zgoda_koszt=tak dla przebiegów planu; Twoja część: przegląd ui+prawne (górna ≤ 12,2 USD) + ponowny przegląd 5 języków (≈1 USD). Limit 80 USD łącznie bez zmian.
   - KO-160 (zgoda ogólna): test czytający stan z plików może dostać stan jawnie bez osłabiania asercji. Usunięcie/osłabienie asercji poza powyższymi — STOP i pytanie przez koordynatora.
4. Kroki (kolejność; numeracja jak docs/56 pkt e):
   a) Krok 1: szablony 33 języków w buildzie (src/szablony.mjs:7 JEZYKI → języki z plikami src/szablony/<kod>.json; pages.mjs:96/131/163/175/278 korzystają z listy). Rozszerz tests/szablony.test.mjs na wszystkie języki (KO-165, cytat w komentarzu). Zmierz LIMITY (tytul ≤60, opis 50–160, odpowiedz ≤320) we wszystkich językach; przekroczenia — napraw w mechanizmie szablonu (nie w tekstach), a jeśli się nie da, wypisz w raporcie. Dodaj strażnik rozmiaru dist (budżet z docs/54:365) z testem.
   b) Krok 2a: przegląd API `ui` i `prawne` (opus) dla 33 języków: workflow „Przegląd tłumaczeń strony” z main, `galaz_tekstow=strona/jezyki-33`; najpierw `tylko_szacuj=tak`, potem płatny z `zgoda_koszt=tak` (KO-169). Nałóż uwagi (wzorzec 28.11: wszystkie, z kontrolą zmiennych `{…}`; odrzucone z powodem w docs/przeklad/przeglad-<data>.md). Zaksięguj wydatek (`--zapisz-wydatek`, commit docs/przeklad/wydatki.json).
   c) Krok 3: ponowny przegląd hu, nb, sv, uk, vi (wszystkie źródła strony, `jezyki=hu,nb,sv,uk,vi`), nałożenie, księgowanie (KO-164). Jeśli zostaną uwagi krytyczne — STOP z listą.
   d) Krok 5: config.json `indeksujJezyki` = wszystkie 35 z `jezyki`; tests/jezyki-podglad.test.mjs:24/:39/:57 wg KO-168 (cytat w komentarzu). docs/54 D3: dopisek z datą 29.11.2026 i cytatem KO-163. docs/56: stan kroków.
   e) Testy celowane (WG-26: grep po indeksujJezyki|szablon|JEZYKI|hreflang|sitemap|rozmiar) + build lokalny; jeden push (lub jeden na koniec każdego kroku a–d, z anulowaniem zastąpionych przebiegów tests.yml), zielony tests.yml na końcowym SHA, PRZEKAZANIE: SHA, przebieg, liczba stron indeksowanych i rozmiar dist, koszty API rzeczywiste, odrzucone uwagi.
5. Zakazy: nie scalasz do main, nie otwierasz PR, nie zmieniasz pages.yml ani workflowów, nigdy --no-verify ani force-push, bez pytań do właściciela (pytania przez koordynatora), bez pełnego `npm test` lokalnie (WG-24). Koszt API ponad 13,2 USD łącznie dla tej sesji — STOP.
6. Pułap sesji 15 USD (STOP 19). Od 30% okna: stan w pliku, PRZEKAZANIE częściowe.
