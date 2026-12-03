# RF — Wide-Grip Pulldown Behind The Neck: kolumna wyciągu (KO-183, 1B)
Rola: programista. Repo trening. Baza: `figury/anatomia-reszta` (3a0a62f, przekazanie RB). Nowa gałąź: `figury/anatomia-wyciag`.
Wspólne zasady: `git show origin/koordynacja:docs/koordynacja/polecenia/RA-RB-wspolne.md` (w całości).

Znalezisko (RW1, ŚREDNIA 70%): kolumna wyciągu rysowana za plecami ćwiczącego.
Diagnoza RB: sprzęt „wyciag” rysuje kolumnę w x bloczka; przeniesienie bloczka przed ćwiczącego (x≈37) → linka przecina głowę (drążek za karkiem) i udo wpada w kolumnę (walidacja odrzuca).
Kierunek (decyzja koordynatora, wariant A z przekazania RB, zgodny z 1B): oddzielić położenie kolumny od położenia bloczka — kolumna przed ćwiczącym, wysięgnik do bloczka nad głową; linka pionowo z bloczka do drążka. Pliki: lib/figures/v2/gear.ts, draw.ts, colliders.ts, schemat sprzętu (+ ich testy), rodzina pulldown. Inne ćwiczenia z „wyciag” muszą wyglądać bajtowo tak samo (pole opcjonalne, domyślnie = x bloczka) — test na to.
Limity: tests/architecture-limits (draw.ts ma ~48 KB z limitu 48 128 B — jeśli brak miejsca, wydziel funkcję do osobnego pliku, nie podnoś limitu).
Bramka 4: rodzina pulldown zostanie ukryta do recenzji RD — oczekiwane. Pliki generowane w osobnych commitach „generowane”.
Nie ruszaj rodzin olympic / core_standing / calf_raise (równolegle pracuje RE na figury/anatomia-olimp).
