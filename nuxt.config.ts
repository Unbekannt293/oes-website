// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  // Keine Telemetrie-Rueckfrage beim Start: sie haelt "npm run dev" an, bis
  // jemand im Terminal antwortet, und der Server liefert solange nichts aus.
  telemetry: false,

  modules: ['@nuxt/image', '@nuxt/fonts', '@vueuse/nuxt'],

  // Ohne pathPrefix hiesse app/components/layout/SiteHeader.vue
  // im Template <LayoutSiteHeader>. Die Dateinamen sind schon
  // eindeutig, also weg mit dem Ordnerpraefix.
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0A0A0A' },
      ],
      // Nuxt fuegt fuer public/favicon.ico kein <link> von selbst ein -
      // ohne diese Zeilen bleibt der Browser-Tab beim generischen
      // Standardsymbol, egal wie viele Icon-Dateien im public-Ordner liegen.
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
    },
  },

  // Selbst gehostete Schriften. Kein Request an fonts.google.com,
  // damit keine IP-Adressen der Besucher in die USA gehen (DSGVO).
  fonts: {
    // Unsere Schriften stehen nur in CSS-Variablen (--f-display, --f-ui in
    // tokens.css). Ohne diese Option ueberspringt das Modul Dateien ohne
    // direkte font-family-Angabe, dann wird gar keine Schrift geladen und
    // der Browser nimmt Systemschriften.
    processCSSVariables: true,
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 500, 600] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },

  runtimeConfig: {
    // Nur serverseitig lesbar. Werte kommen aus .env
    smtpHost: '',
    smtpUser: '',
    smtpPass: '',
    mailTo: '',
    routingApiKey: '',
    // Buchungsdatenbank. Der Secret Key umgeht alle Zugriffsregeln und
    // darf deshalb nur hier stehen, nie unter public.
    supabaseUrl: '',
    supabaseSecretKey: '',
    // Online-Zahlung. Test-Schluessel (sk_test_) lokal, Louis' Live-Schluessel
    // nur in Netlify. Das Webhook-Secret kommt aus dem Stripe-Dashboard.
    stripeSecretKey: '',
    stripeWebhookSecret: '',
    // Verwaltung fuer Louis (/admin): Passwort und Schluessel fuer das
    // verschluesselte Sitzungs-Cookie (mindestens 32 Zeichen).
    adminPassword: '',
    adminSessionSecret: '',
    public: {
      siteUrl: 'https://ottos-eventservice.de',
      // Online-Zahlung (Stripe) an der Kasse. Bis ein Konto eingerichtet ist,
      // nur Ueberweisung. Einschalten mit NUXT_PUBLIC_ONLINE_PAYMENT=true.
      onlinePayment: false,
      // Google Ads Conversion-Messung (Louis, 06.12.2026). Leer = aus: dann
      // gibt es weder Cookie-Banner noch Google-Tag. In Netlify:
      // NUXT_PUBLIC_GOOGLE_ADS_ID (AW-...) und NUXT_PUBLIC_GOOGLE_ADS_LABEL.
      googleAdsId: '',
      googleAdsLabel: '',
    },
  },

  // Verwaltung nie in Suchmaschinen.
  routeRules: {
    '/admin/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
  },

  nitro: {
    compressPublicAssets: true,
  },
})
