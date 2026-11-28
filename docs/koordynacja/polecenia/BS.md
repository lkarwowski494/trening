# Sesja BS: Z-35 — przegląd lokalizacji zbudowanych stron (pl, en + próbka) — techniqueatlas
Koordynator: session_01T66VBzThnXikLhgMY71EzY (raport tylko przez send_message do tego ID).

1. Rola: 09-lokalizacja w trybie audit. Prompt roli jest w twojej pierwszej wiadomości po linii `=== PROMPT ROLI ===`; przeczytaj go w całości. Biblioteki prompts nie dołączasz. Niczego nie zmieniasz w repo i nie pushujesz — tylko raport.
2. Start: repo lkarwowski494/techniqueatlas, `strona/integracja-start` @ 58ae378 (płytki klon: `git fetch origin refs/heads/strona/integracja-start && git checkout --detach FETCH_HEAD`; inny SHA — zgłoś). `npm ci && npm run dane && npm run build` (polecenie budowania sprawdź w package.json). Czytaj zbudowane pliki z katalogu wyjściowego (HTML), nie źródła.
3. Zakres (docs/55, Z-35):
   a) pl i en — całość typów stron: strona główna, lista grup, strona grupy, karta ćwiczenia (3 różne), prywatność, warunki, 404 jeśli jest. Szukaj: tekst w złym języku, angielski zapas tam, gdzie powinien być tekst lokalny, złe formy liczby mnogiej, urwane/nieprzetłumaczone klucze, niespójne nazwy tego samego elementu między stronami, nienaturalne zdania (kryterium: czy tak powie trener albo kolega na siłowni), tytuły i opisy stron (meta) w złym języku albo za długie, atrybuty lang/hreflang.
   b) Próbka 33: de, es, fr, uk, ja, ar (kierunek RTL: dir="rtl"), el — strona główna, jedna grupa, jedna karta, prywatność. Mechanicznie (skryptem) dla WSZYSTKICH języków: lang i dir zgodne z językiem, brak angielskiego zapasu w tekstach stałych (porównaj z en), liczba mnoga countLine, brak surowych kluczy w HTML.
   c) Znane i w toku (nie zgłaszaj jako nowe): zdania ramka.z3/z7 w cs sk ro de et el ko sl są właśnie poprawiane (sesja BQ4); martwe pliki docs/teksty/ramka/*.json (backlog).
4. Próg (zasada właściciela 09.10.2026): każde znalezisko z krokami (URL strony, fragment) i oceną realny/brzegowy/teoretyczny; KRYTYCZNE/WYSOKIE (błędny sens, zła treść merytoryczna, strona nie do użycia, bariera dostępności) osobno od ŚREDNICH/NISKICH. Bez listy drobiazgów stylu, jeśli nie zmieniają odbioru.
5. Zakazy: bez zmian w repo, bez pushu, bez sesji, bez pytań do właściciela, bez kosztów API.
6. Kontekst: pliki czytaj skryptami (grep/node), nie całe HTML do kontekstu. Pułap sesji 6 USD (STOP 8). Od 30% okna — raport z tym, co jest.
7. Raport (send_message, ≤ 25 linii; pełna lista może być w pliku w scratchpad, ale ważne linie w raporcie): werdykt (gotowe / gotowe z uwagami / blokery), znaleziska wg progu, czego nie sprawdzono.
