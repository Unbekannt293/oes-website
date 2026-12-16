import { FIRMA } from '~~/shared/firma'
import type { Rechtstext } from '~~/shared/rechtstexte/typ'
import { A4, Blatt, FARBE, sicher } from './pdf'

/**
 * Rechtstext (z. B. Mietbedingungen) als PDF fuer den Mailanhang und den
 * Download auf /agb. Gleiche Daten wie die Seite (shared/rechtstexte).
 * Unten auf jeder Seite Firma und "Seite x von n".
 */
export async function rechtstextPdf(t: Rechtstext): Promise<Uint8Array> {
  return (await rechtstextBauen(t)).bytes
}

/**
 * PDF und zu jedem Abschnitt, wo er beginnt: Seite (ab 1) und Hoehe auf der
 * Seite (0 = oben, 1 = unten). Damit springt das Inhaltsverzeichnis im Leser
 * genau auf die Ueberschrift.
 */
export interface AbschnittStelle { seite: number, oben: number }
export async function rechtstextBauen(t: Rechtstext): Promise<{ bytes: Uint8Array, seiten: AbschnittStelle[], anzahl: number }> {
  const b = await Blatt.neu({ l: 56, r: 56, o: 56, u: 70 })
  const seiten: AbschnittStelle[] = []
  b.text(t.titel, { groesse: 16, schrift: b.s.fett })
  b.text(`${FIRMA.name} · ${t.stand}`, { groesse: 9, farbe: FARBE.grau })
  b.abstand(10)

  for (const a of t.abschnitte) {
    b.platz(40)   // Ueberschrift nicht allein unten auf der Seite
    seiten.push({ seite: b.doc.getPageCount(), oben: Math.round((1 - b.y / A4.h) * 1000) / 1000 })
    b.abstand(6)
    b.text(a.titel, { groesse: a.unter ? 10 : 11, schrift: b.s.fett })
    a.absaetze.forEach((p, i) => {
      b.text(p, { groesse: 9.5, zeilenabstand: 13.5 })
      b.abstand(4)
      if (a.tabelle && a.tabelleNach === i + 1) {
        tabelle(b, a.tabelle)
        b.abstand(8)
      }
    })
  }

  const alle = b.doc.getPages()
  alle.forEach((s, i) => {
    s.drawText(sicher(`${FIRMA.name} · ${FIRMA.strasse}, ${FIRMA.plz} ${FIRMA.ort}`), { x: 56, y: 36, size: 8, font: b.s.normal, color: FARBE.grau })
    const n = `Seite ${i + 1} von ${alle.length}`
    s.drawText(n, { x: A4.w - 56 - b.s.normal.widthOfTextAtSize(n, 8), y: 36, size: 8, font: b.s.normal, color: FARBE.grau })
  })
  return { bytes: await b.bytes(), seiten, anzahl: alle.length }
}

/**
 * Tabelle mit beliebig vielen Spalten, Zellen umgebrochen. Rutscht eine
 * Zeile auf die naechste Seite, steht dort zuerst wieder der Tabellenkopf.
 */
function tabelle(b: Blatt, t: NonNullable<Rechtstext['abschnitte'][number]['tabelle']>) {
  const n = t.kopf.length
  const breiten = t.breiten ?? Array.from({ length: n }, () => 1 / n)
  const xs = breiten.map((_, k) => b.rand.l + b.breite * breiten.slice(0, k).reduce((x, y) => x + y, 0))
  const innen = 5, groesse = 8.5, za = 11

  const zeile = (zellen: string[], kopf: boolean) => {
    const schrift = kopf ? b.s.fett : b.s.normal
    const umbr = zellen.map((c, k) => b.zeilen(c, schrift, groesse, b.breite * breiten[k]! - 2 * innen))
    const h = Math.max(...umbr.map(z => z.length)) * za + 8
    const vorher = b.doc.getPageCount()
    b.platz(h)
    if (!kopf && b.doc.getPageCount() !== vorher) zeile(t.kopf, true)
    umbr.forEach((z, k) => z.forEach((text, m) => b.an(text, xs[k]! + innen, b.y - 4 - groesse - m * za, { groesse, schrift })))
    b.y -= h
    b.linie(b.y)
  }
  zeile(t.kopf, true)
  for (const z of t.zeilen) zeile(z, false)
}
