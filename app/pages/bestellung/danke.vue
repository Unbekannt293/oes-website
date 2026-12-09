<script setup lang="ts">
import { fristText } from '~~/shared/zahlungsfrist'

// Eine Danke-Seite fuer beide Zahlungsarten (Louis, 06.12.2026: feste
// Adresse fuer Google Ads).
// - Stripe: Rueckkehr mit ?session_id=..., der Server fragt bei Stripe nach
//   und verbucht die Zahlung; erst dann leeren wir den Warenkorb. Bei
//   Lastschrift oder Klarna kann die Zahlung noch "in Bearbeitung" sein.
// - Ueberweisung: die Kasse legt Nummer und Frist in useState ab und leitet
//   hierher. Nach Neuladen ist das weg, dann gilt "abgelaufen" (alles steht
//   ja in der Mail).
// Beide melden die Conversion an Google Ads (nur mit Einwilligung).
useSeoMeta({ title: 'Danke für Ihre Bestellung', robots: 'noindex, nofollow' })

const route = useRoute()
const { clear } = useCart()
const { conversion } = useGoogleAds()
const sessionId = typeof route.query.session_id === 'string' ? route.query.session_id : ''
const ueberweisung = useState<{ nummer: string, zahlungBis?: string, summeCent?: number } | null>('danke-ueberweisung', () => null)

const { data, error } = await useFetch('/api/zahlung', {
  query: { session_id: sessionId },
  server: false,
  immediate: !!sessionId,
})

// Stripe: Warenkorb und gemerkte Kassen-Angaben erst leeren, wenn die Bestellung steht.
watch(data, (d) => {
  if (!d || d.status !== 'complete') return
  onNuxtReady(() => {
    clear()
    try { sessionStorage.removeItem('oes-kasse') }
    catch { /* egal */ }
    conversion(d.nummer, d.betragCent)
  })
}, { immediate: true })

onMounted(() => {
  if (!sessionId && ueberweisung.value) conversion(ueberweisung.value.nummer, ueberweisung.value.summeCent)
})
</script>

<template>
  <div>
    <PageHero crumb="Bestellung" title="Vielen Dank!" slim />
    <div class="section shell dk">
      <div class="dk__box">
        <UiErfolg v-if="!sessionId && ueberweisung" titel="Danke für Ihre Bestellung!">
          <p>Bestellnummer <strong>{{ ueberweisung.nummer }}</strong></p>
          <p>
            Sie erhalten gleich eine E-Mail mit den Zahlungsinformationen.
            <template v-if="ueberweisung.zahlungBis">Bitte überweisen Sie bis <strong>{{ fristText(ueberweisung.zahlungBis) }}</strong>, so lange halten wir den Termin für Sie frei.</template>
            Sobald Ihre Überweisung da ist, bekommen Sie die Buchungsbestätigung mit
            Rechnung und unseren Mietbedingungen per E-Mail.
          </p>
          <template #aktion><UiButton to="/" variant="solid">Zur Startseite</UiButton></template>
        </UiErfolg>
        <UiErfolg v-else-if="data" :titel="data.bezahlt ? 'Zahlung erhalten.' : 'Bestellung eingegangen.'">
          <p v-if="data.nummer">Bestellnummer <strong>{{ data.nummer }}</strong></p>
          <p v-if="data.bezahlt">
            Sie erhalten in Kürze Ihre Buchungsbestätigung mit Rechnung und unseren
            Mietbedingungen per E-Mail.
          </p>
          <p v-else>
            Ihre Zahlung wird noch bearbeitet. Sobald sie bestätigt ist, erhalten Sie
            die Buchungsbestätigung mit Rechnung und Mietbedingungen per E-Mail.
          </p>
          <template #aktion><UiButton to="/" variant="solid">Zur Startseite</UiButton></template>
        </UiErfolg>
        <template v-else>
          <template v-if="error || !sessionId">
            <h2 class="display dk__h">Diese Seite ist abgelaufen.</h2>
            <p class="muted">
              Falls Sie gerade bestellt haben, finden Sie alle Angaben in Ihrer
              Bestätigungs-E-Mail.
            </p>
          </template>
          <p v-else class="muted" aria-live="polite">Zahlung wird geprüft …</p>
          <UiButton to="/" variant="solid">Zur Startseite</UiButton>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dk { padding-top: var(--s-8); }
.dk__box {
  display: grid; justify-items: center; gap: var(--s-3); text-align: center;
  max-width: 34rem; margin-inline: auto; padding: var(--s-8) var(--s-6);
  background: var(--c-paper-pure); border: var(--border-hair); border-radius: var(--r-md);
}
.dk__h { font-size: var(--t-h3); }
</style>
