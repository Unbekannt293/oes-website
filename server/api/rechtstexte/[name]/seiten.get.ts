// GET /api/rechtstexte/agb/seiten: je Abschnitt die PDF-Seite, auf der er beginnt,
// und die Seitenzahl (die letzte Seite kann ohne neuen Abschnitt sein).
export default defineEventHandler(async (event) => {
  const r = rechtstextNach(getRouterParam(event, 'name'))
  const { seiten, anzahl } = await rechtstextBauen(r.text)
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600')
  return { seiten, anzahl, datei: r.datei }
})
