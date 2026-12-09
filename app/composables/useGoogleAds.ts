/**
 * Conversion an Google Ads melden (Danke-Seite). Nur mit Einwilligung:
 * Ist das Google-Tag noch nicht geladen, wird die Conversion gemerkt und
 * gesendet, sobald der Besucher zustimmt (plugins/google-ads.client.ts).
 * Lehnt er ab, verfaellt sie. transaction_id = Bestellnummer: ein Neuladen
 * der Danke-Seite zaehlt nicht doppelt.
 */
export function useGoogleAds() {
  const { googleAdsId, googleAdsLabel } = useRuntimeConfig().public
  const wartend = useState<Record<string, unknown>[]>('ads-wartend', () => [])
  const bereit = useState('ads-bereit', () => false)

  function conversion(nummer: string, wertCent?: number) {
    if (!import.meta.client || !googleAdsId || !googleAdsLabel || !nummer) return
    const daten: Record<string, unknown> = { send_to: `${googleAdsId}/${googleAdsLabel}`, transaction_id: nummer, currency: 'EUR' }
    if (wertCent) daten.value = Math.round(wertCent) / 100
    if (bereit.value && window.gtag) window.gtag('event', 'conversion', daten)
    else wartend.value = [...wartend.value, daten]
  }

  return { conversion }
}
