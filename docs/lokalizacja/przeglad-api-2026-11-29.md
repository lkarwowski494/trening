# Przegląd tłumaczeń przez API — 29.11.2026 (wskazówki linii 1.1, 33 języki strony)

Zlecenie: koordynator, sesja CB (decyzje właściciela 29.11.2026: KO-166 „przegląd teraz, włączenie języków na stronie nie czeka”, KO-167 model Opus, KO-169 koszt tej części do ok. 28 USD).
Plan strony: repo techniqueatlas, `docs/56-plan-jezykow.md` (pkt b, krok 4, F5). Poprawki trafią na stronę z najbliższym wydaniem aplikacji (eksport wskazówek z tagu wydania).

## Zakres

- Baza: `integracja-1-1` (15b17422; zawiera tag `v1.1.1-b1042`, z którego strona bierze eksport wskazówek). `main` ma tylko 306 wskazówek z 1.0, bez treści 1.1 — odstępstwo od polecenia przyjęte przez koordynatora 29.11.2026.
- Zdania (z kodu: `scripts/i18n/przeglad-api.mjs`, `zbierzZdania`): 1102 = 6 zdań treści krytycznej + 277 tekstów UI dodanych lub zmienionych od `8273448` + 819 wskazówek techniki (`lib/cues/text/pl.json`; w 1.0 było 306, czyli 513 nowych od 1.0 — „ok. 420 bez osobnego przeglądu” z polecenia mieści się w tym zakresie).
- Języki: 33 języki strony (wszystkie poza pl i en) + en przeglądany przez skrypt; uwagi do en nie są nakładane (treść źródłowa pl/en bez zmian) — są niżej jako otwarte pytania.
- Pełny przegląd zamiast zawężenia do ok. 420 zdań: koszt mieścił się w granicy (decyzja koordynatora 29.11.2026).

## Przebiegi i koszt

| przebieg | rodzaj | wynik |
|---|---|---|
| [46245150161](https://github.com/lkarwowski494/trening/actions/runs/46245150161) | `tylko_szacuj`, ref `integracja-1-1` | przybliżenie bez klucza: Opus ≈ 20,14 USD; krok z kluczem: HTTP 401 (nieważny sekret `ANTHROPIC_API_KEY`; właściciel wstawił nowy klucz ok. 09:10 UTC), koszt 0 USD |
| [46245426300](https://github.com/lkarwowski494/trening/actions/runs/46245426300) | `tylko_szacuj` z kluczem (count_tokens, bezpłatny) | wejście 5 001 993 tokenów; wyjście z założeń 1 254 226; Opus ≈ 22,55 USD |
| [46251135884](https://github.com/lkarwowski494/trening/actions/runs/46251135884) | przebieg płatny, `claude-opus-5-5`, effort medium, batch `msgbatch_015SxMgiytsJjeNsTCfuFE5u`, ref `claude/przeglad-wskazowek-33` (e138e730) | 34/34 języki bez błędu i bez ucięcia; **koszt rzeczywisty ≈ 14,34 USD** (wejście 5 001 993, wyjście 433 486 tokenów, cena Batch −50%) |

Górna granica przebiegu płatnego (warunek koordynatora): skrypt ustawił `max_tokens` = 52 340 na język, tak że wejście × 1,02 + 34 × max_tokens po cenie Batch Opus = 28,00 USD (27,80 USD bez zapasu na wejście). Zmiany skryptu w tej gałęzi: zapis zużycia i kosztu rzeczywistego (fca25f77) oraz twarda górna granica `GORNA_GRANICA_USD` (8ea9bc98, 2ce3880f), testy w `tests/przeglad-tlumaczen.test.ts`. Workflow bez zmian.

Trwała kopia artefaktu CI (artefakt wygasa po 7 dniach): `docs/lokalizacja/raport-api-2026-11-29/` — `podsumowanie.md` (tabela), `<język>.json` (uwagi modelu), `szacunek.json`.

## Wyniki (33 języki, bez en)

| waga | uwag | nałożone | odrzucone |
|---|---|---|---|
| krytyczne | 0 | 0 | 0 |
| średnie | 170 | 152 | 18 |
| niskie | 148 | 147 | 1 |
| razem | 318 | 299 | 19 |

Rodzaje uwag: 172 we wskazówkach techniki, 143 w tekstach UI, 3 w treści krytycznej (hu „Asekuracja” → „Biztosítás és biztonság”, zgodnie z en „Spotting and safety”; tr „raf” → „squat sehpası (rack)” w dwóch zdaniach o asekuracji — „raf” to półka). Wszystkie trzy nałożone. Kontrola lokalna (zmienne `{…}`, braki tłumaczeń): 0.

Najczęstsze grupy nałożonych poprawek: niespójna nazwa kettlebella we wskazówkach (bg, et, lt, lv, pt, vi), błędne formy rozkazujące i literówki (lv, lt, et, sk), rolowanie wałkiem (cs, hr, id, lt, lv, sk, sr, tr), „modlitewnik” / ławka Scotta (bg, de, es-419, id, ja, ms, nb, ro, sl, sv, tr, vi), fr opisy funkcji mięśni bez „Permet de”, hr „uže” → „sajla”, sl liczba podwójna („vsaj {n}-krat na teden”), ro „upadek mięśniowy” = „eșec muscular”, nazwy faz ruchu odróżnione od nazw ćwiczeń, gdzie słownik terminów tego nie rozstrzyga.

Słownik terminów (`docs/lokalizacja/slownik-terminow.json`, strażnik `tests/slownik-terminow.test.ts`) obowiązuje, więc propozycje sprzeczne z nim odrzucono, a pojęcia zgłoszono niżej do przeglądu słownika. Rejestr twierdzeń: zmienione są tylko tłumaczenia, brzmienie pl bez zmian — `npm run check:claims` zgodny. Teksty naturalne: przyjęte poprawki usuwają głównie kalki i niespójności; żadna nie dodaje treści merytorycznej.

Wariant regionalny: poprawki es i pt zmieniają też es-419 i pt-BR tam, gdzie nakładka regionalna nie ma własnego tekstu (np. es `wb.mis.shallow`); es-419 dostał własną wersję „Sentadilla muy poco profunda.” w nakładce.

## Odrzucone uwagi (19)

| język | klucz | powód |
|---|---|---|
| fr | `jarda`, `mili` | forma ułamkowa (`spokenNoun`, `lib/live.ts`) obejmuje też wartości ≥ 2 (np. 2,5), gdzie po francusku jest liczba mnoga — zostaje „yards”/„miles” |
| bg, sr | `{n} mi`, `{n} yd` | słownik terminów, jednostki w piśmie lokalnym (decyzja właściciela 10a, 28.10.2026) |
| bg, uk | `imperialny (lb, mi, yd)` | spójnie z odrzuceniem symboli jednostek |
| el | `{n} kg` | słownik terminów, `jednostka_masy_kg` el „κιλά” (decyzja 10a) |
| uk | `{n} mi` | słownik terminów „ми” (decyzja 10a) |
| fr, hu, bg, it, da | `Podciąganie` (faza) | słownik terminów `faza_ruchu` (Traction / Felhúzás / Набиране / Trazione / Optræk) |
| vi, ja, ko, zh-Hant | `Pauza` (faza) | słownik terminów `faza_pauza` (Tạm dừng / 一時停止 / 일시정지 / 暫停) |

## Kandydaci do przeglądu słownika terminów (nie merytoryka — decyzja koordynatora albo tłumacza)

- `faza_ruchu` (Podciąganie): znaczenie w słowniku mówi „NIE nazwa ćwiczenia”, a zalecane fr „Traction”, it „Trazione”, da „Optræk”, bg „Набиране” to nazwy ćwiczenia; hu „Felhúzás” to też nazwa martwego ciągu. Model proponuje: fr „Montée”, it „Salita”, da „Træk op”, bg „Изтегляне нагоре”, hu „Felhúzódás”.
- `faza_pauza`: vi, ja, ko (pewność niska, uwagi w słowniku same wskazują problem „przycisku pauzy”) i zh-Hant. Propozycje: vi „Giữ”, ja „止める”, ko „멈춤”, zh-Hant „停頓”.
- Jednostki (pewność niska, pytanie otwarte od 28.10): bg „мили”/„ярд”, sr „миља”/„јарда” — model wskazuje błędną odmianę przy liczbach; uk „ми” czyta się jak zaimek „my” (propozycja „мил.”); el „κιλά” to liczba mnoga przy 1.

## Otwarte pytania merytoryczne (treść źródła pl/en — bez zmian w tej gałęzi)

1. `lp.noLock` — pl „Na górze nie blokuj kolan w przeproście.”, en „Don’t lock your knees out at the top.” (en nie mówi o przeproście; tłumaczenia es-419, id, ko poprawiono według pl). Do rozstrzygnięcia: czy en ma brzmieć jak pl.
2. `jump.drive` — pl „Wybij się, prostując biodra, kolana i kostki, z zamachem rąk.”, en „Swing your arms and drive through your hips, knees and ankles.” — en pomija samo wybicie.
3. `olympic.msMove` — en dodaje „turn the bar over”, którego nie ma w pl.
4. `mobility_stand.s.xbodyMove` — en pomija kierunek „do klatki”.
5. Treść krytyczna, en: „safety equipment is recommended — a rack with safety arms, plus a spotter” — „safety equipment” nie obejmuje osoby asekurującej, którą lista wymienia (pl „zalecana asekuracja”). Zmiana zdania krytycznego wymaga ścieżki treści krytycznej (docs/16).
6. UI en (nie merytoryka, styl): „Stronger/weaker colour”, „set list scrolls”, „On the drawing”, „Remove/Add one rep” wobec „Decrease/Increase … by {n}”, „General fitness” (pl „Ogólny (dla zdrowia i sprawności)”), „other exercises” zamiast „accessory”, „during the last launches” — 15 uwag do en w `raport-api-2026-11-29/en.json`.
