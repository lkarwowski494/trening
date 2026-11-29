# Przegląd tłumaczeń przez API — 29.11.2026 (wskazówki linii 1.1, 33 języki strony)

Zlecenie: koordynator, sesja CB (decyzje właściciela 29.11.2026: KO-166 „przegląd teraz, włączenie języków na stronie nie czeka”, KO-167 model Opus, KO-169 koszt tej części ≤ 28 USD).
Plan strony: repo techniqueatlas, `docs/56-plan-jezykow.md` (pkt b, krok 4, F5).

## Zakres

- Baza: `integracja-1-1` (15b17422; zawiera tag `v1.1.1-b1042`, z którego strona bierze eksport wskazówek). `main` ma tylko 306 wskazówek z 1.0, bez treści 1.1 — odstępstwo od polecenia przyjęte przez koordynatora 29.11.2026.
- Zdania (z kodu: `scripts/i18n/przeglad-api.mjs`, `zbierzZdania`): 1102 = 6 zdań treści krytycznej + 277 tekstów UI dodanych lub zmienionych od `8273448` + 819 wskazówek techniki (`lib/cues/text/pl.json`; 1.0: 306, czyli 513 nowych od 1.0).
- Języki: 33 języki strony (wszystkie poza pl i en) + en przeglądany przez skrypt; uwagi do en nie są nakładane (treść źródłowa pl/en bez zmian) — trafiają do otwartych pytań.
- Pełny przegląd zamiast zawężenia do ok. 420 zdań: szacunek mieścił się w ≤ 28 USD (decyzja koordynatora 29.11.2026).

## Przebiegi i koszt

| przebieg | rodzaj | wynik |
|---|---|---|
| [46245150161](https://github.com/lkarwowski494/trening/actions/runs/46245150161) | `tylko_szacuj`, ref `integracja-1-1` | przybliżenie bez klucza: Opus ≈ 20,14 USD; krok z kluczem: HTTP 401 (nieważny sekret `ANTHROPIC_API_KEY`), koszt 0 USD |
| [OTWARTE] | szacunek z kluczem (count_tokens) | |
| [OTWARTE] | przebieg płatny (Opus, effort medium, batch) | |

Koszt rzeczywisty: [OTWARTE — z `usage` wyników batcha].

## Wyniki

[OTWARTE — tabela z `podsumowanie.md`: język, zdań, ok, krytyczne, średnie, niskie.]

## Decyzje o uwagach

Reguły: krytyczne i średnie — nakładane (po sprawdzeniu słownika terminów `docs/lokalizacja/slownik-terminow.json` i zasady tekstów naturalnych); niskie — według oceny; odrzucone z powodem niżej. We wskazówkach techniki zmieniane są tylko tłumaczenia.

[OTWARTE]

## Otwarte pytania merytoryczne

[OTWARTE — uwagi dotyczące treści źródła pl/en.]
