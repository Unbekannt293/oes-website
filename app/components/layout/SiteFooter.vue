<script setup lang="ts">
// Kontaktdaten zentral, damit sie nicht auf fuenf Seiten auseinanderlaufen.
const contact = useContact()
const year = new Date().getFullYear()
// Einwilligung jederzeit aendern (nur wenn Google Ads aktiv ist).
const { aktiv: cookiesAktiv, oeffnen: cookiesOeffnen } = useEinwilligung()
</script>

<template>
  <footer class="ftr on-ink">
    <div class="shell ftr__grid">
      <div>
        <img
          src="/images/oes-logo-hell.webp" alt="Otto's Event Service"
          class="ftr__logo" width="360" height="194" loading="lazy"
        >
        <p class="muted ftr__claim">
          Zelte, Fotoboxen, Musik und mehr. Alles aus einer Hand
          für unvergessliche Veranstaltungen.
        </p>
      </div>

      <nav aria-labelledby="ftr-nav">
        <p id="ftr-nav" class="label ftr__h">Navigation</p>
        <ul class="ftr__list">
          <li><NuxtLink to="/produkte">Produkte</NuxtLink></li>
          <li><NuxtLink to="/pakete">Pakete</NuxtLink></li>
          <li><NuxtLink to="/ueber-uns">Über uns</NuxtLink></li>
          <li><NuxtLink to="/kontakt">Kontakt</NuxtLink></li>
        </ul>
      </nav>

      <div>
        <p class="label ftr__h">Kontakt</p>
        <ul class="ftr__list">
          <li><a :href="`tel:${contact.phoneRaw}`">{{ contact.phone }}</a></li>
          <li><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></li>
          <li>{{ contact.district }}</li>
        </ul>
      </div>

      <nav aria-labelledby="ftr-legal">
        <p id="ftr-legal" class="label ftr__h">Rechtliches</p>
        <ul class="ftr__list">
          <li><NuxtLink to="/impressum">Impressum</NuxtLink></li>
          <li><NuxtLink to="/datenschutz">Datenschutz</NuxtLink></li>
          <li><NuxtLink to="/agb">AGB</NuxtLink></li>
          <li><NuxtLink to="/widerruf">Widerrufsbelehrung</NuxtLink></li>
          <li><NuxtLink to="/vertrag-widerrufen">Vertrag widerrufen</NuxtLink></li>
          <li v-if="cookiesAktiv"><button type="button" class="ftr__knopf" @click="cookiesOeffnen">Cookie-Einstellungen</button></li>
        </ul>
      </nav>
    </div>

    <div class="shell ftr__base">
      <p class="muted">&copy; {{ year }} Otto's Event Service</p>
      <p class="ftr__social">
        <a :href="contact.social.instagram" target="_blank" rel="noopener">
          <UiIcon name="instagram" :size="16" /> Instagram
        </a>
        <a :href="contact.social.tiktok" target="_blank" rel="noopener">
          <UiIcon name="tiktok" :size="16" /> TikTok
        </a>
        <a :href="contact.social.google" target="_blank" rel="noopener">
          <UiIcon name="google" :size="16" /> Google
        </a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.ftr { padding-top: var(--s-8); }
.ftr__grid {
  display: grid; gap: var(--s-6);
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  padding-bottom: var(--s-7);
}
.ftr__grid > :first-child { grid-column: span 1; max-width: 34ch; }

.ftr__logo { height: 64px; width: auto; }
.ftr__claim { margin-top: var(--s-3); font-size: var(--t-small); }

.ftr__h { color: var(--c-gold); margin-bottom: var(--s-4); }
.ftr__list { list-style: none; padding: 0; display: grid; gap: var(--s-2); font-size: var(--t-small); }
.ftr__list a:hover { color: var(--c-gold); }

.ftr__base {
  display: flex; flex-wrap: wrap; gap: var(--s-4);
  justify-content: space-between;
  padding-block: var(--s-4);
  border-top: 1px solid var(--c-gold-hair);
  font-size: var(--t-small);
}
.ftr__social { display: flex; flex-wrap: wrap; gap: var(--s-3) var(--s-5); }
.ftr__social a { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--c-text-muted); }
.ftr__social a:hover { color: var(--c-gold); }
.ftr__knopf { padding: 0; font: inherit; color: inherit; text-align: left; cursor: pointer; }
.ftr__knopf:hover { color: var(--c-gold); }
</style>
