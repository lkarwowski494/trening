/*
 * Przegląd tłumaczeń przez API z 29.11.2026 (wskazówki linii 1.1, 33 języki; raport docs/lokalizacja/przeglad-api-2026-11-29.md) —
 * poprawki po niezależnej recenzji (koordynator, KO-176, 29.11.2026). Rodzaje (docs/20): języki, regresja.
 */
import * as fs from 'fs';
import * as path from 'path';

const root = path.join(__dirname, '..');
const czytaj = (p: string): Record<string, string> => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const slownik = JSON.parse(fs.readFileSync(path.join(root, 'docs/lokalizacja/slownik-terminow.json'), 'utf8')) as { pojecia: { id: string; jezyki: Record<string, { zalecany: string }> }[] };

describe('29.11.2026: poprawki po recenzji przeglądu API', () => {
  test('sl olympic.splitCatch: zarzut = „poteg na prsi” (samo „poteg” to rwanie), spójnie z cdl.setup', () => {
    const sl = czytaj('lib/cues/text/sl.json');
    expect(sl['olympic.splitCatch']).toContain('pri običajnem potegu na prsi');
    expect(sl['cdl.setup']).toContain('poteg na prsi');
  });
  test.each(['hr', 'ms', 'tr', 'fr', 'hu', 'bg', 'it', 'da'])('%s: faza „Podciąganie” = termin zalecany słownika faza_ruchu (bez dopisków kierunku)', (kod) => {
    const p = slownik.pojecia.find(x => x.id === 'faza_ruchu')!;
    expect(czytaj(`lib/locales/${kod}.json`)['Podciąganie']).toBe(p.jezyki[kod].zalecany);
  });
});
