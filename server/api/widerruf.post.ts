import { z } from 'zod'
import { FIRMA } from '~~/shared/firma'
import { bestellnummerNormalisieren } from '~~/shared/bestellnummer'
import { widerrufSchema } from '~~/shared/schemas'

/**
 * POST /api/widerruf: Widerruf ueber die Website (16.12.2026, Lukas).
 *  1. speichern (Tabelle widerrufe), mit passender Buchung, falls Nummer und E-Mail stimmen
 *  2. Mail an Louis (muss klappen, sonst Fehler an den Kunden mit Ausweg per E-Mail)
 *  3. Eingangsbestaetigung an den Kunden mit Zeitpunkt (dauerhafter Datentraeger)
 * Die Antwort ist gleich, ob eine Buchung passt oder nicht: sonst liesse sich
 * durchprobieren, welche E-Mail zu welcher Bestellnummer gehoert.
 */
export default defineEventHandler(async (event) => {
  bremse(event, 'widerruf', 5, STUNDE)
  const parsed = widerrufSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Validierung fehlgeschlagen',
      data: { fields: z.flattenError(parsed.error).fieldErrors },
    })
  }
  const w = parsed.data
  const eingegangen = new Date()
  const zeitText = eingegangen.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'long', timeStyle: 'short' }) + ' Uhr'
  // Bots bekommen dieselbe Antwort, damit sie es nicht erneut versuchen.
  if (w.website || zuSchnell(w.ausfuellzeit)) return { eingegangenAm: eingegangen.toISOString() }

  const nummer = bestellnummerNormalisieren(w.nummer)
  const email = w.email.trim().toLowerCase()
  const grund = w.grund || null

  // 1. Buchung suchen und speichern. Scheitert die Datenbank, geht der
  // Widerruf trotzdem per Mail an Louis (Hinweis in der Mail).
  const db = useSupabase()
  let buchung: { id: string, nummer: string, vorname: string, nachname: string, von: string, status: string, kundenart?: string, bestaetigung_gesendet_am?: string | null } | null = null
  let gespeichert = false
  try {
    const { data } = await db.from('buchungen').select('id, nummer, email, vorname, nachname, von, status, kundenart, bestaetigung_gesendet_am').eq('nummer', nummer).maybeSingle()
    if (data && data.email.trim().toLowerCase() === email) buchung = data
    const { error } = await db.from('widerrufe').insert({
      eingegangen_am: eingegangen.toISOString(), buchung_id: buchung?.id ?? null, nummer, name: w.name, email, grund,
    })
    if (error) console.error('[widerruf] Speichern fehlgeschlagen:', error.message)
    else gespeichert = true
  }
  catch (err) {
    console.error('[widerruf] Datenbank nicht erreichbar:', err)
  }

  // 2. Mail an Louis. "Antworten" geht direkt an den Kunden.
  const { transport, from, to } = useMailer(event)
  const zeilen: [string, string][] = [
    ['Eingegangen', zeitText],
    ['Name', w.name],
    ['E-Mail', email],
    ['Bestellnummer', nummer + (nummer !== w.nummer.trim() ? ` (eingegeben: ${w.nummer.trim()})` : '')],
    ['Buchung', buchung
      ? `gefunden: ${buchung.vorname} ${buchung.nachname}, Termin ${buchung.von.split('-').reverse().join('.')}, Status ${buchung.status}`
      : 'KEINE passende Buchung gefunden (Nummer oder E-Mail weicht ab), bitte von Hand zuordnen'],
    ['Grund', grund ?? '(keiner angegeben)'],
  ]
  if (buchung) zeilen.splice(5, 0, ['Frist', fristEinschaetzung(buchung, eingegangen)])
  if (!gespeichert) zeilen.push(['Achtung', 'Nicht in der Datenbank gespeichert, bitte diese Mail aufbewahren'])
  try {
    await transport.sendMail({
      from, to,
      replyTo: { name: w.name, address: email },
      subject: `Widerruf ${nummer} von ${w.name}`,
      text: `Über die Website ist ein Widerruf eingegangen.\n\n${zeilen.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n`
        + 'Der Kunde hat automatisch eine Eingangsbestätigung bekommen. Ob der Widerruf wirksam ist (Frist, Verbraucher), prüfst du. '
        + 'Die Buchung wird nicht automatisch storniert.\n',
      html: `<p>Über die Website ist ein Widerruf eingegangen.</p><table cellpadding="4">${zeilen.map(([k, v]) =>
        `<tr><td valign="top"><b>${k}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}</table>`
        + '<p>Der Kunde hat automatisch eine Eingangsbestätigung bekommen. Ob der Widerruf wirksam ist (Frist, Verbraucher), prüfst du. '
        + 'Die Buchung wird nicht automatisch storniert.</p>',
    })
  }
  catch (err) {
    console.error('[widerruf] Versand an OES fehlgeschlagen:', err)
    // Gespeichert ist er dann trotzdem; der Kunde soll aber sicher gehen und per E-Mail widerrufen.
    throw createError({ statusCode: 502, statusMessage: 'Mailversand fehlgeschlagen' })
  }

  // 3. Eingangsbestaetigung an den Kunden. Ohne den Grund: sonst liesse sich
  // beliebiger Text ueber unser Postfach an fremde Adressen schicken.
  try {
    await transport.sendMail({
      from, to: email, replyTo: from,
      subject: 'Eingangsbestätigung Ihres Widerrufs bei Otto\'s Event Service',
      text: `Guten Tag ${w.name},\n\n`
        + `wir bestätigen den Eingang Ihres Widerrufs am ${zeitText}.\n\n`
        + `Bestellnummer: ${nummer}\nName: ${w.name}\nE-Mail: ${email}\n\n`
        + 'Wir prüfen Ihren Widerruf und melden uns bei Ihnen. Bereits geleistete Zahlungen erstatten wir nach Maßgabe der Widerrufsbelehrung.\n\n'
        + `Viele Grüße\n${FIRMA.gruss}\n${FIRMA.name}\n${FIRMA.strasse}, ${FIRMA.plz} ${FIRMA.ort}\n${FIRMA.email}\n`,
    })
  }
  catch (err) {
    console.error('[widerruf] Bestaetigung an Kunden fehlgeschlagen:', err)
  }

  return { eingegangenAm: eingegangen.toISOString() }
})

/**
 * Einschaetzung fuer Louis, kein Urteil: Das Widerrufsrecht gilt 14 Tage ab
 * Vertragsschluss (Widerrufsbelehrung), Vertragsschluss ist die
 * Buchungsbestaetigung (AGB § 5). Firmenkunden haben kein gesetzliches
 * Widerrufsrecht. Gezaehlt in Kalendertagen nach Berliner Datum.
 */
function fristEinschaetzung(b: { kundenart?: string, bestaetigung_gesendet_am?: string | null }, eingang: Date) {
  if (b.kundenart === 'firma') return 'Firmenkunde: kein gesetzliches Widerrufsrecht (nur Stornierung nach AGB § 24)'
  if (!b.bestaetigung_gesendet_am) return 'Buchung noch nicht bestätigt, also noch kein Vertrag: einfach stornieren'
  const tag = (d: Date) => new Date(d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' }) + 'T12:00:00Z').getTime()
  const bestaetigt = new Date(b.bestaetigung_gesendet_am)
  const tage = Math.round((tag(eingang) - tag(bestaetigt)) / 86_400_000)
  const am = bestaetigt.toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin' })
  return tage <= 14
    ? `Buchungsbestätigung am ${am}, Widerruf ${tage} Tage danach: innerhalb der 14 Tage`
    : `Buchungsbestätigung am ${am}, Widerruf ${tage} Tage danach: nach Ablauf der 14 Tage (dann nur Stornierung nach AGB § 24)`
}
