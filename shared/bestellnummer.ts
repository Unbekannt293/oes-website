/**
 * Bestellnummer aus einer Kundeneingabe in die Form der Datenbank bringen
 * (buchungen.nummer, z. B. "OES-2026-0025"). Kunden tippen sie ab oder
 * kopieren sie aus der Mail, mit Leerzeichen, klein, ohne "OES" usw.
 * Genutzt beim Widerruf (/vertrag-widerrufen), um die Buchung zu finden.
 *
 * Erkannt wird Jahr (4 Stellen) plus laufende Nummer, egal mit welchen
 * Trennzeichen: "oes 2026 25", "2026-0025", "OES20260025" -> "OES-2026-0025".
 * Ohne Jahr wird nicht geraten (koennte eine fremde Buchung treffen): dann
 * kommt die bereinigte Eingabe zurueck, Louis ordnet von Hand zu.
 */
export function bestellnummerNormalisieren(eingabe: string): string {
  const roh = eingabe.trim().toUpperCase().replace(/[\s._/–—]+/g, '-').replace(/^-+|-+$/g, '')
  const m = /^(?:OES)?-?(20\d{2})-?(\d{1,4})$/.exec(roh)
  if (!m) return roh
  return `OES-${m[1]}-${m[2]!.padStart(4, '0')}`
}
