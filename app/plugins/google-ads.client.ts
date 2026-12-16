import { EINWILLIGUNG_KEY, EINWILLIGUNG_MONATE, EINWILLIGUNG_VERSION, type Einwilligung } from '~/composables/useEinwilligung'

/**
 * Google Ads Conversion-Messung (Louis, 06.12.2026), nur mit Einwilligung.
 *
 * "Basic Consent Mode": Ohne Zustimmung wird nichts von Google geladen, kein
 * Skript, kein Cookie, keine Anfrage. Erst nach "Akzeptieren" kommt das
 * Google-Tag dazu. ad_personalization bleibt aus: gemessen wird nur, ob eine
 * Anzeige zu einer Buchung gefuehrt hat, kein Remarketing.
 *
 * Gezaehlt wird auf /bestellung/danke (useGoogleAds().conversion). Kommt die
 * Einwilligung erst dort, wird die gemerkte Conversion danach gesendet.
 */
type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { dataLayer?: unknown[], gtag?: Gtag }
}

export default defineNuxtPlugin(() => {
  const { googleAdsId } = useRuntimeConfig().public
  const { einwilligung, geladen } = useEinwilligung()
  const wartend = useState<Record<string, unknown>[]>('ads-wartend', () => [])
  const bereit = useState('ads-bereit', () => false)

  onNuxtReady(() => {
    try {
      const e = JSON.parse(localStorage.getItem(EINWILLIGUNG_KEY) ?? 'null') as Einwilligung | null
      // Aeltere Version: neu fragen, weil sich der Zweck geaendert haben kann.
      // Aelter als EINWILLIGUNG_MONATE: ebenfalls neu fragen.
      const grenze = new Date()
      grenze.setMonth(grenze.getMonth() - EINWILLIGUNG_MONATE)
      if (e && e.version === EINWILLIGUNG_VERSION && new Date(e.datum) > grenze) einwilligung.value = e
    }
    catch { /* neu fragen */ }
    geladen.value = true

    if (!googleAdsId) return
    watch(() => einwilligung.value?.marketing, (ja) => {
      if (ja) laden()
      else if (bereit.value) widerrufen()
    }, { immediate: true })
  })

  function laden() {
    if (bereit.value) {
      window.gtag?.('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' })
      return
    }
    window.dataLayer = window.dataLayer || []
    // gtag muss "arguments" weiterreichen, nicht ein Array: so verlangt es Google.
    window.gtag = function gtag() { window.dataLayer!.push(arguments) } // eslint-disable-line prefer-rest-params
    window.gtag('consent', 'default', {
      ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied',
    })
    window.gtag('js', new Date())
    // Google liest die Adresse selbst aus der Adresszeile (page_location
    // ignoriert es bei echter ID, getestet 16.12.2026), also vorher bereinigen.
    adresseBereinigen()
    window.gtag('config', googleAdsId)
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAdsId)}`
    document.head.appendChild(s)
    bereit.value = true
    for (const daten of wartend.value) window.gtag('event', 'conversion', daten)
    wartend.value = []
  }

  /**
   * Stripe-Sitzung (?session_id= auf der Danke-Seite) und Buchungs-ID
   * (?abgebrochen= in der Kasse) aus der Adresszeile nehmen, damit Google
   * sie nicht sieht. Die Seiten lesen sie vorher aus dem Router, der davon
   * nichts merkt. Die Klick-Kennung gclid bleibt, sonst zaehlt die Anzeige nicht.
   */
  function adresseBereinigen() {
    const u = new URL(location.href)
    const vorher = u.search
    for (const k of ['session_id', 'abgebrochen']) u.searchParams.delete(k)
    if (u.search !== vorher) history.replaceState(history.state, '', u)
  }
  useRouter().afterEach(() => {
    if (bereit.value) adresseBereinigen()
  })

  /** Widerruf: Google sagen, dass nichts mehr gespeichert werden darf, und Cookies und Speicher loeschen. */
  function widerrufen() {
    window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied' })
    try {
      for (const k of Object.keys(localStorage)) if (k.startsWith('_gcl')) localStorage.removeItem(k)
    }
    catch { /* kein Speicher */ }
    const domain = location.hostname.replace(/^www\./, '')
    for (const name of document.cookie.split(';').map(c => c.split('=')[0]!.trim())) {
      if (!name.startsWith('_gcl') && !name.startsWith('_ga')) continue
      for (const d of ['', `; domain=${domain}`, `; domain=.${domain}`]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
      }
    }
  }
})
