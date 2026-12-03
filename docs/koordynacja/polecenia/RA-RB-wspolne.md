# RA / RB — naprawa grafik ćwiczeń po kontroli anatomii (KO-182, KO-183), wspólne zasady
Rola: programista (.claude/agents/programista.md). Repo trening. Baza: gałąź `figury/kontrola-anatomii` (c75b527e; od integracja-1-1 = kod 1.1.1). Koordynator: session_01T66VBzThnXikLhgMY71EzY (raport przez send_message).

Źródła znalezisk (czytaj najpierw): `git fetch origin koordynacja` → `git show origin/koordynacja:docs/koordynacja/ko-182/zbiorczy.md` oraz rw1.md…rw4.md (ten sam katalog) — opis błędu, klatki, widok, pewność. Arkusze: `node scripts/figures/kontrola-anatomii.mjs --out /tmp/ark --arkusze [--wszystkie]` (HTML + PNG; kadry powiększone zrzutem bloku z arkusz-<rodzina>.html, playwright deviceScaleFactor 2–3 — nie oceniaj z miniatury).

Decyzja właściciela (KO-183, 03.12.2026): „1B” — naprawiamy wszystko z listy zbiorczej (poważne + mniejsze + niskie), nie tylko poważne.

Zasady:
- Tylko Twój zakres plików (niżej). Druga sesja pracuje równolegle na innych rodzinach — nie dotykaj jej plików. Wspólne `lib/figures/v2/*.ts` (poza rigs) zmieniaj tylko gdy konieczne i opisz to w PRZEKAZANIU.
- Każda naprawa: (1) test odtwarzający PRZED poprawką (np. w tests/figury-anatomia.test.ts albo nowy plik: łokieć/kolano we właściwą stronę w danym widoku, sprzęt obecny, zakres ruchu > progu) — z datą decyzji 03.12.2026 w opisie; (2) poprawka pozy/rigu; (3) usuń naprawiony wpis z `tests/figury-anatomia-wyjatki.json` (strażnik wymaga zgodności 1:1); (4) arkusz przed/po obejrzany w powiększeniu (8 klatek + ślad toru + pozy błędu) — opisz w PRZEKAZANIU co widać.
- Pozy błędu (mis.*) muszą dalej pokazywać swój błąd i różnić się od pozy poprawnej.
- Fałszywych alarmów automatu NIE ruszasz (zrobi to sesja scalająca). Pozycje „do sprawdzenia” z Twoich rodzin obejrzyj: popraw tylko gdy błąd jest jednoznaczny (≥70%), inaczej wpisz do PRZEKAZANIA jako backlog.
- Twierdzenia o technice (np. kolano nad palcami w sumo, położenie hantla na udzie) — zgodne z kartą ćwiczenia w repo; jeśli karta milczy, nie wymyślaj: zapisz jako otwarte pytanie.
- Nie zmieniaj statusów rodzin (`ready`) ani `docs/research/figury-recenzja.json` — recenzję po naprawie robi inna sesja (L-047: autor ≠ recenzent; L-050: ślad toru).
- Nie regeneruj docs/19, README ani raportu `docs/research/figury-kontrola-anatomii-2026-12.md` — zrobi to sesja scalająca (pliki generowane raz po scaleniu).
- Przed pushem: `npm run test:fast` + `npm run verify:lekkie` (hak pre-push). Nigdy --no-verify, nigdy force-push. Repo publiczne: bez sekretów i danych osobowych; `git diff --cached` przed commitem.
- KO-181: po pushu wyślij koordynatorowi PRZEKAZANIE (gałąź, SHA, lista ćwiczeń: naprawione / nie + powód, testy, zmiany wspólnych plików, backlog) i ZAKOŃCZ turę — nie czekaj na CI.
