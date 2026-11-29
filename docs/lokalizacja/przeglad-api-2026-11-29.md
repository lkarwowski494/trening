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

Górna granica przebiegu płatnego (warunek koordynatora): skrypt ustawił `max_tokens` = 52 340 na język, tak że wejście × 1,02 + 34 × max_tokens po cenie Batch Opus = 28,00 USD (27,80 USD bez zapasu na wejście). Zmiany skryptu w tej gałęzi: zapis zużycia i kosztu rzeczywistego (fca25f77) oraz twarda górna granica kosztu (8ea9bc98, 2ce3880f), testy w `tests/przeglad-tlumaczen.test.ts`. W przebiegu 46251135884 granica 28 USD działała jako wartość domyślna; po recenzji (koordynator, KO-176, 29.11.2026) granica włącza się już tylko jawnie (`--gorna-granica <USD>`). Plik workflowu bez zmian, a jego zachowanie domyślne jest takie jak przed tą gałęzią: `max_tokens` 64 000, limit 50 USD na przebieg i `zgoda_koszt` działają jak dotąd; nowe jest tylko zapisywanie zużycia i kosztu rzeczywistego w raporcie.

Trwała kopia artefaktu CI (artefakt wygasa po 7 dniach): `docs/lokalizacja/raport-api-2026-11-29/` — `podsumowanie.md` (tabela), `<język>.json` (uwagi modelu), `szacunek.json`.

## Wyniki (33 języki, bez en)

| waga | uwag | nałożone | odrzucone |
|---|---|---|---|
| krytyczne | 0 | 0 | 0 |
| średnie | 170 | 119 | 51 |
| niskie | 148 | 137 | 11 |
| razem | 318 | 256 | 62 |

Rodzaje uwag: 172 we wskazówkach techniki, 143 w tekstach UI, 3 w treści krytycznej: tr „raf” → „squat sehpası (rack)” w dwóch zdaniach o asekuracji („raf” to półka) — nałożone; hu „Asekuracja” → „Biztosítás és biztonság” — odrzucone (decyzja recenzji 01.11.2026, niżej). Kontrola lokalna (zmienne `{…}`, braki tłumaczeń): 0.

Najczęstsze grupy nałożonych poprawek: niespójna nazwa kettlebella we wskazówkach (bg, et, lt, lv, pt, vi), błędne formy rozkazujące i literówki (lv, lt, et, sk), rolowanie wałkiem (cs, hr, id, lt, lv, sk, sr, tr), „modlitewnik” / ławka Scotta (bg, de, es-419, id, ja, ms, nb, ro, sl, sv, tr, vi), hr „uže” → „sajla”, sl liczba podwójna („vsaj {n}-krat na teden”), nazwy faz ruchu odróżnione od nazw ćwiczeń, gdzie słownik terminów tego nie rozstrzyga.

Słownik terminów (`docs/lokalizacja/slownik-terminow.json`, strażnik `tests/slownik-terminow.test.ts`) i wcześniejsze decyzje po recenzji (31.10 i 01.11.2026, pilnowane testami) mają pierwszeństwo przed propozycją modelu, więc propozycje sprzeczne z nimi odrzucono; pojęcia słownika zgłoszono niżej do przeglądu. Pierwsze nałożenie bez tej kontroli zatrzymał `npm run verify` (strażniki niżej) — drugie nałożenie od czystej bazy `integracja-1-1` z poprawioną listą decyzji. Rejestr twierdzeń: zmienione są tylko tłumaczenia, brzmienie pl bez zmian — `npm run check:claims` zgodny. Teksty naturalne: przyjęte poprawki usuwają głównie kalki i niespójności; żadna nie dodaje treści merytorycznej.

Wariant regionalny: poprawki es i pt zmieniają też es-419 i pt-BR tam, gdzie nakładka regionalna nie ma własnego tekstu (np. es `wb.mis.shallow`); es-419 dostał własną wersję „Sentadilla muy poco profunda.” w nakładce, a wpisy nakładki es-419 równe nowemu tekstowi es („Bokiem”, „Koci grzbiet”) usunięto (nakładka zawiera tylko różnice). fr `plyo.pushoff.setup` nałożono z niełamliwą spacją przed „:” (A11N-03). Plik skrótów przekładu (`docs/lokalizacja/skroty-przekladu.json`) i el `whatsNew` w `store/app-store-metadata.json` przegenerowane.

## Odrzucone uwagi (62)

| język | klucz | powód |
|---|---|---|
| fr | `jarda`, `mili` | forma ułamkowa (`spokenNoun`, `lib/live.ts`) obejmuje też wartości ≥ 2 (np. 2,5), gdzie po francusku jest liczba mnoga — zostaje „yards”/„miles” |
| bg, sr | `{n} mi`, `{n} yd` | słownik terminów, jednostki w piśmie lokalnym (decyzja właściciela 10a, 28.10.2026) |
| bg, uk | `imperialny (lb, mi, yd)` | spójnie z odrzuceniem symboli jednostek |
| el | `{n} kg` | słownik terminów, `jednostka_masy_kg` el „κιλά” (decyzja 10a) |
| uk | `{n} mi` | słownik terminów „ми” (decyzja 10a) |
| fr, hu, bg, it, da, hr, ms, tr | `Podciąganie` (faza) | słownik terminów `faza_ruchu` (Traction / Felhúzás / Набиране / Trazione / Optræk / Povlačenje / Menarik / Çekme); hr, ms, tr cofnięte po recenzji 29.11.2026 (dopisek kierunku „prema gore / ke atas / Yukarı” omijał strażnik słownika, bo termin zostawał w tekście) |
| vi, ja, ko, zh-Hant | `Pauza` (faza) | słownik terminów `faza_pauza` (Tạm dừng / 一時停止 / 일시정지 / 暫停) |
| fr | 15 opisów funkcji mięśni („Permet de …” → „Lève/Ramène/Garde …”) | A11N-02 (`tests/audit-k1-bl-mer.test.tsx`): 3. osoba bez podmiotu czyta się jak tryb rozkazujący „tu”, a rejestr fr to „vous” |
| pt | 9 wskazówek z kettlebellem (rodzaj) | decyzja recenzji 01.11.2026: pt-PT „a kettlebell”, pt-BR męski (`tests/lokalizacja-niskie-2026-11-01.test.ts`) |
| hu | `Asekuracja` (treść krytyczna) | decyzja recenzji 01.11.2026: „Biztosítás” zostaje; zmiana treści krytycznej tylko jej ścieżką (docs/16) |
| zh-Hant | `Zmniejsz/Zwiększ powtórzenia o 1` | decyzja recenzji 01.11.2026: etykiety w trybie rozkazującym |
| sk | `skull.depth`, `skull.depthFree` | decyzja recenzji 01.11.2026: oba zdania spójne (liczba pojedyncza) |
| ru | `gcalf.set` | decyzja recenzji 01.11.2026 |
| ko, ro, it | `Jesteśmy z Ciebie dumni!`, `Bujanie się i wymachy nogami.`, `+ {n} {w}` | decyzje recenzji 31.10.2026 (`tests/lokalizacja-srednie-2026-10-31.test.ts`) |
| ro | 3 zdania z „do upadku” | słownik terminów ro „până la epuizare” (pewność niska) — kandydat do przeglądu słownika („eșec muscular”) |
| ko | `{n} mi`, `{n} yd` (spacja) | decyzja: „{n}mi/{n}yd” na liście LATIN_OK (`tests/matrix-i18n.test.tsx`) |
| pt, pt-BR | `+ {n} {w}` | tekst byłby równy polskiemu kluczowi (strażnik `tests/i18n-wave4.test.ts`) |

## Poprawka po recenzji (29.11.2026, KO-176)

- sl `olympic.splitCatch`: „pri običajnem potegu” → „pri običajnem potegu na prsi” — samo „poteg” to po słoweńsku rwanie, a pl mówi „zarzut” (en „clean”); spójnie z `cdl.setup`. Uwaga modelu proponowała „potegu”, poprawka recenzenta je doprecyzowała. Test: `tests/lokalizacja-przeglad-2026-11-29.test.ts`.

## Kandydaci do przeglądu słownika terminów (nie merytoryka — decyzja koordynatora albo tłumacza)

- `faza_ruchu` (Podciąganie): znaczenie w słowniku mówi „NIE nazwa ćwiczenia”, a zalecane fr „Traction”, it „Trazione”, da „Optræk”, bg „Набиране” to nazwy ćwiczenia; hu „Felhúzás” to też nazwa martwego ciągu; w hr, ms, tr ten sam termin ma faza „Przyciąganie” (i w ms „Ściąganie” przed poprawką), więc fazy są nierozróżnialne. Model proponuje: fr „Montée”, it „Salita”, da „Træk op”, bg „Изтегляне нагоре”, hu „Felhúzódás”, hr „Povlačenje prema gore”, ms „Menarik ke atas”, tr „Yukarı çekme”.
- `faza_pauza`: vi, ja, ko (pewność niska, uwagi w słowniku same wskazują problem „przycisku pauzy”) i zh-Hant. Propozycje: vi „Giữ”, ja „止める”, ko „멈춤”, zh-Hant „停頓”.
- `do upadku` ro: „până la epuizare” (pewność niska) — model wskazuje „eșec muscular” jako termin dla upadku mięśniowego, a „epuizare” = wyczerpanie (w zdaniu „zmęczenie, ale nie wyczerpanie” oba słowa się zlewają).
- Jednostki (pewność niska, pytanie otwarte od 28.10): bg „мили”/„ярд”, sr „миља”/„јарда” — model wskazuje błędną odmianę przy liczbach; uk „ми” czyta się jak zaimek „my” (propozycja „мил.”); el „κιλά” to liczba mnoga przy 1.

## Otwarte pytania merytoryczne (treść źródła pl/en — bez zmian w tej gałęzi)

1. `lp.noLock` — pl „Na górze nie blokuj kolan w przeproście.”, en „Don’t lock your knees out at the top.” (en nie mówi o przeproście; tłumaczenia es-419, id, ko poprawiono według pl). Do rozstrzygnięcia: czy en ma brzmieć jak pl.
2. `jump.drive` — pl „Wybij się, prostując biodra, kolana i kostki, z zamachem rąk.”, en „Swing your arms and drive through your hips, knees and ankles.” — en pomija samo wybicie.
3. `olympic.msMove` — en dodaje „turn the bar over”, którego nie ma w pl.
4. `mobility_stand.s.xbodyMove` — en pomija kierunek „do klatki”.
5. Treść krytyczna, en: „safety equipment is recommended — a rack with safety arms, plus a spotter” — „safety equipment” nie obejmuje osoby asekurującej, którą lista wymienia (pl „zalecana asekuracja”). Zmiana zdania krytycznego wymaga ścieżki treści krytycznej (docs/16).
6. UI en (nie merytoryka, styl): „Stronger/weaker colour”, „set list scrolls”, „On the drawing”, „Remove/Add one rep” wobec „Decrease/Increase … by {n}”, „General fitness” (pl „Ogólny (dla zdrowia i sprawności)”), „other exercises” zamiast „accessory”, „during the last launches” — 15 uwag do en w `raport-api-2026-11-29/en.json`.
