/**
 * Einwilligung in Marketing-Cookies (Google Ads Conversion-Messung).
 * Gespeichert im localStorage des Besuchers; das ist selbst unbedingt
 * erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG), sonst muesste der Banner bei
 * jedem Seitenaufruf neu fragen. Geladen wird sie in plugins/google-ads.client.ts.
 *
 * Version hochzaehlen, wenn sich der Zweck aendert (z. B. Remarketing dazu):
 * dann fragt der Banner alle Besucher neu.
 */
export const EINWILLIGUNG_KEY = 'oes-einwilligung'
export const EINWILLIGUNG_VERSION = 1
/** Nach so vielen Monaten fragt der Banner neu (Zustimmung wie Ablehnung). */
export const EINWILLIGUNG_MONATE = 12

export interface Einwilligung { marketing: boolean, datum: string, version: number }

export function useEinwilligung() {
  const einwilligung = useState<Einwilligung | null>('einwilligung', () => null)
  /** Erst true, wenn der gespeicherte Stand gelesen ist (vorher keinen Banner zeigen). */
  const geladen = useState('einwilligung-geladen', () => false)
  /** Banner von Hand wieder geoeffnet ("Cookie-Einstellungen" im Fussbereich). */
  const neuFragen = useState('einwilligung-neu', () => false)
  /** Ohne Wahl geschlossen (X, Esc): fuer diesen Besuch nicht mehr fragen, nichts wird geladen. */
  const verschoben = useState('einwilligung-verschoben', () => false)
  const { googleAdsId } = useRuntimeConfig().public
  /** Gibt es ueberhaupt etwas, wofuer wir fragen muessen? */
  const aktiv = computed(() => !!googleAdsId)

  function speichern(marketing: boolean) {
    einwilligung.value = { marketing, datum: new Date().toISOString(), version: EINWILLIGUNG_VERSION }
    neuFragen.value = false
    try { localStorage.setItem(EINWILLIGUNG_KEY, JSON.stringify(einwilligung.value)) }
    catch { /* nicht speicherbar: gilt fuer diesen Besuch */ }
  }

  const bannerZeigen = computed(() => aktiv.value && geladen.value && (neuFragen.value || (!einwilligung.value && !verschoben.value)))
  function spaeter() {
    verschoben.value = true
    neuFragen.value = false
  }
  return { einwilligung, geladen, aktiv, bannerZeigen, speichern, spaeter, oeffnen: () => { neuFragen.value = true } }
}
