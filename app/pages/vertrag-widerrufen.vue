<script setup lang="ts">
import type { FetchError } from 'ofetch'
import { widerrufSchema } from '~~/shared/schemas'

// Widerruf ueber die Website (16.12.2026, Lukas; AGB § 25 (2)). Der Link
// "Vertrag widerrufen" (Footer, Buchungsmail) fuehrt hierher, der Knopf
// "Widerruf bestaetigen" schickt ab. Danach Eingangsbestaetigung per Mail.
useSeoMeta({ title: 'Vertrag widerrufen', robots: 'noindex, follow' })

type Feld = 'name' | 'email' | 'nummer' | 'grund'
const contact = useContact()
const form = reactive({ name: '', email: '', nummer: '', grund: '', website: '' })
const fehler = reactive<Partial<Record<Feld, string>>>({})
const status = ref<'bereit' | 'sendet' | 'fertig' | 'fehler'>('bereit')
const versucht = ref(false)
const eingang = ref('')
const fertigEl = ref<HTMLElement | null>(null)
const { ausfuellzeit } = useZeitfalle()

function pruefen() {
  const r = widerrufSchema.safeParse(form)
  for (const k of Object.keys(fehler) as Feld[]) delete fehler[k]
  if (r.success) return r.data
  for (const i of r.error.issues) fehler[i.path[0] as Feld] ??= i.message
  return null
}
watch(form, () => { if (versucht.value) pruefen() })

async function absenden() {
  versucht.value = true
  const daten = pruefen()
  if (!daten) {
    await nextTick()
    document.querySelector<HTMLElement>('.vw [aria-invalid="true"]')?.focus()
    return
  }
  status.value = 'sendet'
  try {
    const r = await $fetch<{ eingegangenAm: string }>('/api/widerruf', { method: 'POST', body: { ...daten, ausfuellzeit: ausfuellzeit() } })
    eingang.value = new Date(r.eingegangenAm).toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short' }) + ' Uhr'
    status.value = 'fertig'
    await nextTick()
    fertigEl.value?.focus()
  }
  catch (err) {
    const e = err as FetchError<{ data?: { fields?: Record<string, string[]> } }>
    const felder = e.data?.data?.fields
    if (e.statusCode === 422 && felder) {
      for (const [k, m] of Object.entries(felder)) fehler[k as Feld] = m[0]
      status.value = 'bereit'
    }
    else status.value = 'fehler'
  }
}

function a11y(f: Feld) {
  return { 'aria-invalid': fehler[f] ? 'true' : undefined, 'aria-describedby': fehler[f] ? `${f}-fehler` : undefined }
}
</script>

<template>
  <div>
    <PageHero
      crumb="Vertrag widerrufen"
      title="Vertrag widerrufen"
      sub="Innerhalb von 14 Tagen ab Vertragsabschluss, ohne Angabe von Gründen."
    />

    <section class="section">
      <div class="shell vw">
        <div v-if="status === 'fertig'" ref="fertigEl" class="vw__karte" tabindex="-1">
          <UiErfolg titel="Ihr Widerruf ist eingegangen.">
            <p>Eingegangen am <strong>{{ eingang }}</strong>.</p>
            <p>
              Eine Eingangsbestätigung haben wir an <strong>{{ form.email }}</strong> geschickt.
              Wir prüfen Ihren Widerruf und melden uns bei Ihnen.
            </p>
            <template #aktion><UiButton to="/" variant="solid">Zur Startseite</UiButton></template>
          </UiErfolg>
        </div>

        <form v-else novalidate class="vw__karte vw__form" @submit.prevent="absenden">
          <!-- Frist deutlich vorweg (Lukas, 16.12.2026). Das Formular bleibt trotzdem
               immer offen: ob ein Widerruf rechtzeitig ist, prueft Louis (Mail mit Einschaetzung). -->
          <UiHinweis ton="info">
            Sie können innerhalb von 14 Tagen ab Vertragsabschluss widerrufen, also ab dem Tag
            unserer Buchungsbestätigung per E-Mail. Es genügt, den Widerruf innerhalb dieser Frist
            abzusenden. Das Widerrufsrecht gilt für Verbraucher. Einzelheiten und Folgen stehen in der
            <NuxtLink to="/widerruf">Widerrufsbelehrung</NuxtLink>.
          </UiHinweis>
          <p class="notiz">
            Nach Ablauf der Frist oder als Firmenkunde können Sie nach § 24 unserer
            <NuxtLink to="/agb">AGB</NuxtLink> stornieren. Schreiben Sie uns dazu an
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>.
          </p>
          <p>
            Geben Sie die Daten Ihrer Bestellung an und klicken Sie auf „Widerruf bestätigen“.
            Sie erhalten sofort eine Eingangsbestätigung per E-Mail.
          </p>

          <UiField id="name" label="Ihr Name" :error="fehler.name">
            <input id="name" v-model="form.name" class="control" type="text" autocomplete="name" maxlength="120" v-bind="a11y('name')">
          </UiField>
          <div class="vw__reihe">
            <UiField id="email" label="E-Mail-Adresse der Bestellung" :error="fehler.email">
              <input id="email" v-model="form.email" class="control" type="email" autocomplete="email" inputmode="email" maxlength="160" v-bind="a11y('email')">
            </UiField>
            <UiField id="nummer" label="Bestellnummer" :error="fehler.nummer">
              <input id="nummer" v-model="form.nummer" class="control" type="text" maxlength="40" placeholder="z. B. OES-2026-0012" autocomplete="off" v-bind="a11y('nummer')">
            </UiField>
          </div>
          <p class="notiz">Die Bestellnummer steht in Ihrer Bestell- und Buchungsbestätigung.</p>

          <UiField id="grund" label="Grund" optional :error="fehler.grund">
            <textarea id="grund" v-model="form.grund" class="control" rows="4" maxlength="2000" placeholder="Freiwillig, hilft uns aber, besser zu werden." v-bind="a11y('grund')" />
          </UiField>

          <UiFalle v-model="form.website" />

          <UiHinweis v-if="status === 'fehler'" ton="fehler">
            Der Widerruf konnte gerade nicht gesendet werden. Bitte widerrufen Sie per E-Mail an
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>, mit Ihrem Namen und der Bestellnummer.
          </UiHinweis>

          <UiButton variant="solid" size="lg" class="vw__knopf" :disabled="status === 'sendet'" :aria-busy="status === 'sendet'">
            {{ status === 'sendet' ? 'Wird gesendet …' : 'Widerruf bestätigen' }}
          </UiButton>
          <p class="notiz">
            Wir verwenden Ihre Angaben nur, um den Widerruf zu bearbeiten. Mehr in der
            <NuxtLink to="/datenschutz">Datenschutzerklärung</NuxtLink>.
          </p>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vw { max-width: 44rem; }
.vw__karte { background: var(--c-paper-pure); border: var(--border-hair); border-radius: var(--r-md); padding: var(--s-6) var(--s-5); outline: none; }
.vw__form { display: grid; gap: var(--s-5); }
.vw__reihe { display: grid; gap: var(--s-5); }
@media (min-width: 560px) { .vw__reihe { grid-template-columns: 1fr 1fr; } }
.vw__form > .notiz { margin-top: calc(var(--s-4) * -1); }
.vw__knopf { width: 100%; }
</style>
