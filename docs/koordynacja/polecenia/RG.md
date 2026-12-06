# RG — hantel przy siedzących wspięciach na palce (KO-186, dawny RE pkt 4)
Rola: programista (.claude/agents/programista.md). Repo trening. Baza: `figury/anatomia-olimp` (2e4ea868, przekazanie RE). Nowa gałąź: `figury/anatomia-hantel`.
Wspólne zasady: `git fetch origin koordynacja && git show origin/koordynacja:docs/koordynacja/polecenia/RA-RB-wspolne.md` — obowiązują w całości, Z JEDNĄ ZMIANĄ: koordynator to teraz session_01BM51ogvGoECA4D56kkmQ8J (raport tylko tam).

Źródło ustaleń: `git show origin/koordynacja:docs/koordynacja/ko-182/hantel-wspiecia.md` (badacz 03.12.2026, ustalone na 4–5 źródłach szczebla 4).
Ćwiczenia: Dumbbell Seated One-Leg Calf Raise, Seated Calf Raise (hantle) — rodzina calf_raise (lib/figures/v2/rodziny/calf_raise.ts, poses/calf_raise.json, ew. scripts/figures/agent-pozy/rodziny/calf_raise*.mjs).
Cel (tylko grafika): hantel oparty na udzie tuż nad kolanem, dłoń na hantlu; hantel porusza się razem z udem w całym cyklu (nie wisi, nie przenika uda). Ułożenie pionowe/płaskie — zostaw obecne (OTWARTE w źródłach). Jednonóż: przodostopie na podwyższeniu, jeśli grafika już to ma — nie zmieniaj; jeśli nie ma, opisz w PRZEKAZANIU (nie dorysowuj bez potrzeby).
Karta ćwiczenia (cue-sets.json) BEZ ZMIAN (KO-186: tekst → backlog, wpisze RC).

Kolejność: test odtwarzający przed poprawką (data decyzji 03.12.2026 w opisie; np. odległość hantla od uda < progu i hantel nad kolanem w każdej klatce) → poprawka → usuń odpowiadające wpisy z tests/figury-anatomia-wyjatki.json (jeśli są) → arkusz przed/po w powiększeniu (8 klatek + ślad toru + pozy błędu) → `node scripts/zrodla-runtime.mjs --write` (rodzina ukryta do recenzji RD — oczekiwane) → pliki generowane w osobnym commicie „generowane”.
Nie ruszaj innych rodzin. Testy czerwone poza zakresem (ukrycie rodzin, odciski, research-quotes) — nie zmieniaj, wypisz nowe czerwone.
Przed pushem: testy zmienionych plików pojedynczo (`npx jest <plik> --runInBand`) + `npm run verify:lekkie`. Nigdy --no-verify ani force-push.
Kontekst: powyżej ok. 30% okna kończ (commit, STAN-AGENTA.md, raport). Po pushu: send_message do koordynatora — PRZEKAZANIE (gałąź, SHA, co widać na arkuszu przed/po, testy, zmienione pliki wspólne, backlog) i ZAKOŃCZ turę.
