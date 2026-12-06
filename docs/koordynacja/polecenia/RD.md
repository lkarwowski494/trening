# RD — recenzja niezależna ruchu (bramka 4, L-047, L-050) rodzin ukrytych po KO-182/183 (06.12.2026)
Rola: audytor (.claude/agents/audytor.md) — recenzent, NIE autor: nie zmieniasz grafik, generatorów, testów ani `docs/research/figury-recenzja.json`. Repo trening. Koordynator: session_01BM51ogvGoECA4D56kkmQ8J (raporty i STOP tylko tam).
Stan do recenzji: `figury/anatomia-scalenie` @ 1f025a92 (dla RD6 — SHA po RJ, przyśle koordynator). Twoja gałąź: `figury/recenzja-rd<N>` od tego SHA — dodajesz TYLKO własne pliki recenzji (bez konfliktów z innymi RD).
Punkt odniesienia (ostatni zrecenzowany stan rodzin): `figury/kontrola-anatomii` c75b527e (= integracja-1-1 z wpisami recenzji w `docs/research/figury-recenzja.json`). Zmiany od tamtej pory: naprawy RA/RB/RE/RF/RG (KO-182/183) i tura RH (KO-188…193) — `git log --oneline c75b527e..1f025a92`.

Czytaj najpierw: CLAUDE.md (bramka 4, L-047, L-050, merytoryczne podstawy — wyjątek dla wskazówek techniki), `docs/przekazanie/notatki/linia-1-1/plan-recenzji-rodzin-v2.md` pkt K4–K14 (na gałęzi), `scripts/recenzja-szkielet.mjs` (nagłówek), `docs/research/figury-ko182-do-rd.md` (lista „do potwierdzenia przez RD” — wiersze Twoich rodzin), `git show origin/koordynacja:docs/koordynacja/ko-182/zbiorczy.md` (znaleziska RW1–RW4, które naprawy miały usunąć), ustalenia badacza `git show origin/koordynacja:docs/koordynacja/ko-182/pytania-rh1.md`, `pytania-rh1c.md`, `pytania-rh2.md`, karty ćwiczeń (`data/zrodla/cues.json`, `cue-sets.json`).

Dla KAŻDEJ rodziny z Twojej listy:
1. `node scripts/recenzja-szkielet.mjs <rodzina> --out <scratch>` — komplet wymaganych wpisów i skróty (policz sam, `node scripts/zrodla-runtime.mjs --skroty`).
2. Recenzja różnicy: ćwiczenia, których ruch/styki/ślad są bajtowo równe stanowi c75b527e (md5 shapesAt+contactShapes+trailFor, u co 1/16, wszystkie widoki, stan poprawny i pozy błędu — wzór wpisu `squat` w figury-recenzja.json) — wypisz listą jako bez zmian. Ćwiczenia zmienione — pełna recenzja ruchu: arkusze `arkusz-slad.mjs` / `arkusz-nakladka` z nałożonym śladem toru (L-050), każdy widok z `views`, oglądane w pełnej rozdzielczości (kadr), styki co 0,05 (K7), zakres stawów na końcach z `frameAt` vs tekst karty (K8), orientacja sprzętu (K6), zgodność z kartą i z ustaleniami badacza; pozycje z listy „do potwierdzenia przez RD” — werdykt każdej (potwierdzam / znalezisko).
3. Czerwone testy rodziny na 1f025a92 (klasa A w przekazaniu RI: pokrycie-katalogu, strona-eksport-recenzja, figury-recenzja.tsx, figury-sens-*, spojnosc-karta-rysunek, figury-recenzja-p2/p4a/p4b, dzwignia-barki-uda, figury-styk, figures-v2-tor…): oceń, czy po wpisaniu recenzji znikną, czy wskazują błąd rysunku. Przeczytaj `git diff c75b527e..1f025a92 -- tests/` dla plików Twoich rodzin i oceń każde poluzowanie asercji (K14).
4. Znaleziska z progiem CLAUDE.md „Audyty i wydania” (KRYTYCZNE/WYSOKIE blokują; ŚREDNIE/NISKIE → backlog) i oceną realności; każde z miarą (liczba, kadr, u, widok).

Wynik (K13): plik `docs/research/recenzje/ko182-rd<N>-2026-12-06.json` — dla każdej rodziny wypełniony szkielet (werdykt „wyswietlana” tylko bez znalezisk KRYTYCZNYCH/WYSOKICH; `recenzent`: „audytor RD<N> (session …)”, `autor`: sesje napraw z listy commitów, ≠ recenzent; `slad`: jakie arkusze, md5, kadry) + `docs/research/recenzje/ko182-rd<N>-2026-12-06.md` (tabela: rodzina | ćwiczeń zmienionych/bez zmian | werdykt | znaleziska z progiem | potwierdzenia z listy do RD | ocena poluzowań testów). Bez długich cytatów (tests/research-quotes). Wpisów do figury-recenzja.json NIE przenosisz (przepisujący — inna sesja).
Przed pushem `npm run verify:lekkie` (dodajesz tylko dokumenty). Kontekst > ok. 30% → kończ: commit, STAN-AGENTA.md, push, przekazanie z „Zostało” (które rodziny niezrecenzowane). Po pushu PRZEKAZANIE do koordynatora (gałąź, SHA, werdykty rodzin, znaleziska KRYTYCZNE/WYSOKIE z miarą, ŚREDNIE/NISKIE, potwierdzenia) i koniec tury.

## Podział (rodziny)
- RD1: squat, hinge, lunge, leg_machine, back_extension, kneeling_hinge (+ Sumo Squat (hantel) — klasa D z RC: strażnik RA vs reguła kolano_w_linii_stopy; Lunge Pass Through tor 5,4 cm)
- RD2: calf_raise, hip_bridge, glute_floor, olympic, thruster, strongman, kb_ballistic (+ Sumo DL (KB), Slider Hamstring Curl: miednica nad podłogą przy wyproście)
- RD3: plyo, mobility_floor, mobility_stand, core_floor
- RD4: curl, triceps (+ Lying Cable Curl — test blokujący z RB)
- RD5: delt_raise, rotator_cuff, shrug, dip
- RD6 (po RJ): row, cable_row, pulldown, forearm, core_standing
