// GET /api/admin/buchungen?ansicht=kommend|vergangen|storniert
// Kommend: noch nicht vorbei, naechste zuerst. Vergangen: neueste zuerst.
export default defineEventHandler(async (event) => {
  const ansicht = String(getQuery(event).ansicht ?? 'kommend')
  const heute = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' })
  const abfrage = async (felder: string) => {
    let q = useSupabase().from('buchungen').select(felder)
    if (ansicht === 'storniert') q = q.eq('status', 'storniert').order('von', { ascending: false })
    else if (ansicht === 'vergangen') q = q.neq('status', 'storniert').lt('bis', heute).order('von', { ascending: false })
    else q = q.neq('status', 'storniert').gte('bis', heute).order('von', { ascending: true })
    return q.limit(200)
  }
  const basis = '*, positionen(name, detail, menge, einzelpreis_cent)'
  let { data, error } = await abfrage(`${basis}, widerrufe(eingegangen_am, grund)`)
  // Ohne Migration 2026-12-16-widerrufe.sql gibt es die Tabelle noch nicht.
  if (error && /widerrufe/.test(error.message)) ({ data, error } = await abfrage(basis))
  if (error) throw createError({ statusCode: 502, statusMessage: error.message })
  return data
})
