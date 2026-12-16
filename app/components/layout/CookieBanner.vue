<script setup lang="ts">
// Einwilligung fuer Google Ads (Louis, 06.12.2026). Erscheint nur, wenn
// eine Conversion-ID eingetragen ist und noch nicht entschieden wurde.
// Mittig mit abgedunkeltem Hintergrund (Lukas, 09.12.2026), daher UiDialog.
// "Nur notwendige" (= ablehnen) und "Alle akzeptieren" bewusst gleich gestaltet: die Aufsichts-
// behoerden verlangen, dass Ablehnen genauso leicht ist wie Zustimmen.
// Schliessen ohne Wahl (X, Esc) laedt nichts und fragt erst beim naechsten
// Besuch wieder. Wieder oeffnen ueber "Cookie-Einstellungen" im Fussbereich.
const { bannerZeigen, speichern, spaeter, einwilligung } = useEinwilligung()
const route = useRoute()
// Datenschutz und Impressum muessen lesbar bleiben, ohne vorher zu waehlen.
// Widerruf (16.12.2026): der Dialog soll das Widerrufen nicht verdecken.
const OHNE = ['/datenschutz', '/impressum', '/widerruf', '/vertrag-widerrufen']
const zeigen = computed(() => bannerZeigen.value && !route.path.startsWith('/admin') && !OHNE.includes(route.path))
const dlg = ref<{ oeffnen: () => void, schliessen: () => void } | null>(null)

watch(zeigen, (z) => { if (z) dlg.value?.oeffnen(); else dlg.value?.schliessen() }, { flush: 'post' })
onMounted(() => { if (zeigen.value) dlg.value?.oeffnen() })

/** Dialog zu: war noch keine Wahl getroffen, fuer diesen Besuch nicht mehr fragen. */
function zu() {
  if (zeigen.value) spaeter()
}
</script>

<template>
  <UiDialog ref="dlg" breite="28rem" titel-id="cb-h" @zu="zu">
    <div class="cb">
      <h2 id="cb-h" class="display cb__h">Cookies</h2>
      <p class="cb__text">
        Mit Ihrer Zustimmung messen wir über Google Ads, ob unsere Anzeigen zu Buchungen führen.
        Dafür setzt Google Cookies und erhält Daten wie Ihre IP-Adresse. Ohne Zustimmung laden
        wir nichts von Google, die Seite funktioniert genauso.
        <NuxtLink to="/datenschutz">Mehr in der Datenschutzerklärung</NuxtLink>
      </p>
      <p v-if="einwilligung" class="notiz">
        Aktuell: {{ einwilligung.marketing ? 'zugestimmt' : 'abgelehnt' }}. Sie können Ihre Wahl jederzeit ändern.
      </p>
      <div class="cb__knoepfe">
        <UiButton variant="outline" size="sm" @click="speichern(false)">Nur notwendige</UiButton>
        <UiButton variant="outline" size="sm" @click="speichern(true)">Alle akzeptieren</UiButton>
      </div>
    </div>
  </UiDialog>
</template>

<style scoped>
.cb { display: grid; gap: var(--s-3); }
.cb__h { font-size: var(--t-h2); }
.cb__text { font-size: var(--t-small); line-height: 1.55; color: var(--c-text-muted); }
.cb__text a { color: var(--c-text); text-decoration: underline; text-underline-offset: 2px; }
.cb__knoepfe { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-3); margin-top: var(--s-2); }
</style>
