# CD — kontrola anatomii wszystkich grafik ćwiczeń (KO-182, 03.12.2026)

Rola: programista (.claude/agents/programista.md). Repo: trening, gałąź `figury/kontrola-anatomii` od `main`. Koordynator: session_01T66VBzThnXikLhgMY71EzY (raporty przez send_message).

## Decyzja właściciela (cytat)
Na pytanie o kontrolę grafik (opcje A: automatyczna kontrola geometrii + przegląd wzrokowy, B: tylko automat, C: tylko przegląd) właściciel 03.12.2026: „A ale dla wszystkich cwiczen.” Zgłoszenie: Hip Thrust — „rece sa wywiniete. Nie tylko tam.”

## Cel
Lista podejrzanych grafik dla WSZYSTKICH ćwiczeń, które pokazują grafikę/animację w aplikacji lub na stronie techniqueatlas, plus stały strażnik w testach. BEZ poprawiania figur (poprawki — osobne zlecenie po decyzji właściciela).

## Kroki
1. Inwentarz: które ćwiczenia pokazują jaką grafikę (lib/figures/data.json — figury v1 i `open`; lib/figures/v2 — rodziny `ready`; ćwiczenia z figurą ogólną rodziny; co eksportuje strona — sprawdź eksport/sync w techniqueatlas `src/sync-dane.mjs` tylko do odczytu). Tabela: ćwiczenie → źródło grafiki → widoki → liczba klatek. Każda unikalna grafika liczona raz, z listą ćwiczeń, które ją pokazują.
2. Kontrola automatyczna na GOTOWYCH punktach rysunku (nie na liczbach pozy!), w każdej klatce animacji (interpolowanej, nie tylko kluczowe, np. co 5% cyklu): (a) łokieć i kolano zginają się w stronę zgodną z anatomią względem przodu ciała (przód liczony z orientacji tułowia/głowy w tej klatce — leżenie na plecach, na brzuchu, zwis, stanie); (b) kąty stawów w zakresie fizjologicznym (przeprost ≤ ok. 10°; wartości progów w jednym miejscu, oznaczone jako konwencja z odwołaniem do zakresów v2 `lib/figures/v2/contract.ts`); (c) kończyny/tułów nie przechodzą przez podłogę, ławkę, sprzęt (props); (d) dłonie na sztandze/uchwycie, gdy ćwiczenie ma taki sprzęt; (e) stałe długości segmentów. Przypadek kontrolny: Hip Thrust (sztanga) MUSI zostać oznaczony (łokcie wygięte — w danych `el: 83` wygląda poprawnie, błąd powstaje przy rysowaniu, `lib/figures/geom.ts:67-68`); zdrowy przypadek: Biceps Curl (hantle) — bez oznaczeń. Jeśli kontrola nie łapie Hip Thrust — popraw kontrolę, nie dane.
3. Arkusze: dla każdej unikalnej grafiki arkusz PNG klatek (np. 8 klatek cyklu + ślad toru ciężaru jak w L-050) w katalogu, który przejrzy niezależny recenzent; podaj ścieżkę. Nie commituj setek PNG do repo (repo publiczne, rozmiar) — zapisz je jako artefakt CI albo na gałęzi w jednym katalogu `tmp`-podobnym, uzgodnione w PRZEKAZANIU; preferuj skrypt generujący + artefakt.
4. Strażnik: test (np. `tests/figury-anatomia.test.ts`) uruchamia kontrolę na wszystkich grafikach; obecne znaleziska jako jawna lista wyjątków z powodem „do naprawy — KO-182” (plik w tests/), żeby test był zielony, a każda NOWA nieprawidłowość lub zniknięcie wpisu z listy wymagało przeglądu. Dopisz do macierzy/wyjątków zgodnie z CLAUDE.md (check:matrix).
5. Raport (plik `docs/research/figury-kontrola-anatomii-2026-12.md`, po polsku, bez nazw innych firm): tabela znalezisk: ćwiczenie, grafika, klatki, reguła, wartość, ocena realności (wszystkie publiczne → realne), gdzie widać (aplikacja/strona/oba).

## Zasady
- Testy celowane (WG-24/26): bez pełnego `npm test` lokalnie; przed pushem: `npm run test:fast` + nowe testy + `npm run check:matrix`; pełne `npm run verify` tylko jeśli hak pre-push tego wymaga (znacznik L-049) — wtedy jeden raz.
- KO-181: po pushu wyślij PRZEKAZANIE (SHA, liczby, ścieżka raportu i arkuszy) i ZAKOŃCZ turę; NIE czekaj na CI — CI sprawdza koordynator.
- Pułap kosztu sesji: 8 USD (STOP 10). API (płatne zapytania) 0 USD — żadnych wywołań API modeli.
- Nie scalaj, nie twórz PR, nie ruszaj main ani techniqueatlas (tylko odczyt). Repo publiczne: bez sekretów i danych osobowych.
- Bez `--no-verify`, bez force-push.
