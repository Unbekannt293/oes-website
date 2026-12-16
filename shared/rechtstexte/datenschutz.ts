/**
 * Datenschutzerklaerung: Text von Louis, unveraendert uebernommen aus
 * OES_Datenschutzerklaerung_2026-12-16.pdf (Stand 16.12.2026). Eine Quelle fuer
 * die Seite /datenschutz und das PDF im Mailanhang (server/utils/rechtstexte-pdf.ts).
 * Abschnitte mit "unter" sind Unterabschnitte (10.1 bis 10.4).
 * Aenderungen am Text nur in Absprache mit Louis.
 */
import type { Rechtstext } from './typ'

export const DATENSCHUTZ: Rechtstext = {
  "titel": "Datenschutzerklärung",
  "stand": "Stand: 16. Dezember 2026",
  "abschnitte": [
    {
      "titel": "1. Verantwortlicher und Kontakt",
      "absaetze": [
        "Verantwortlicher im Sinne der Datenschutz-Grundverordnung ist OES – Otto’s Event Service, Einzelunternehmen, Inhaber Hans-Joachim Louis Otto, Willöperstraße 19, 22047 Hamburg, Deutschland.",
        "E-Mail für Datenschutzanfragen: kontakt@ottos-eventservice.de. Telefon: 0159 06839267. Webadresse: ottos-eventservice.de.",
        "Anfragen zu personenbezogenen Daten können an die vorgenannte Kontaktadresse gerichtet werden."
      ]
    },
    {
      "titel": "2. Geltungsbereich und Datenkategorien",
      "absaetze": [
        "Die folgenden Informationen betreffen den Besuch unserer Website, die Bearbeitung von Anfragen, die Online-Vermietung von Fotoboxen und Soundboks-Lautsprechern, die Zahlungsabwicklung und gegebenenfalls die Nutzung unserer Fotoboxen und Online-Galerien.",
        "Je nach Kontakt und Buchung können wir unter anderem Namen, Anschrift, vereinbarten Liefer-, Abhol-, Rückgabe- oder Veranstaltungsort, E-Mail-Adresse, Telefonnummer, Buchungsdatum und Mietzeitraum, gebuchte Geräte und Leistungen, Preise, die einheitliche Kaution von 250 €, Zahlungsart und Zahlungsstatus, Vertrags- und Übergabeinformationen sowie im Schadensfall notwendige Informationen zum Hergang und zu beteiligten Personen verarbeiten. Bei individuell gestalteten Zusatzleistungen können außerdem freiwillig bereitgestellte Gestaltungsvorgaben und Logos verarbeitet werden."
      ]
    },
    {
      "titel": "3. Zugriff auf die Website und technische Protokolle",
      "absaetze": [
        "Bei Aufruf der Website werden technisch erforderliche Verbindungsdaten verarbeitet, etwa IP-Adresse, Zeitpunkt, aufgerufene Ressourcen, Browser-/Geräteinformationen und gegebenenfalls Fehler- oder Sicherheitsprotokolle. Dies ist für die sichere und stabile Bereitstellung sowie die Abwehr von Missbrauch erforderlich. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO; unser berechtigtes Interesse liegt im sicheren Betrieb des Webangebots.",
        "Die Website wird über Netlify, Inc. (USA) betrieben. Die Auslieferung der Seiten erfolgt über ein weltweites Servernetz, die serverseitigen Funktionen (zum Beispiel Buchung, Kontaktformular, Lieferkostenberechnung) laufen in den USA. Dabei können die genannten Verbindungsdaten in den USA verarbeitet werden. Zu den Garantien für diese Übermittlung siehe Nummer 11. Für technische Datenverarbeitung sind insbesondere Hosting, Bereitstellung und Absicherung des Angebots erforderlich (Art. 6 Abs. 1 Buchst. f DSGVO). Zum Schutz vor automatisierten Massenanfragen (zum Beispiel Spam über Formulare) zählt unser Server kurzzeitig, wie viele Anfragen von einer IP-Adresse kommen. Diese Zähler liegen nur im Arbeitsspeicher und verfallen spätestens nach einer Stunde.",
        "Bei der Zahlungsrückkehrseite kann eine Stripe-Sitzungskennung Teil der aufgerufenen Internetadresse und damit der technischen Anbieterprotokolle sein. Unser Anwendungscode führt keine zusätzlichen dauerhaften Protokolle mit den von Stripe zurückgemeldeten Zahlungsdaten. Netlify speichert technische Zugriffsprotokolle vorübergehend nach seinen technischen Aufbewahrungsregeln. Weitere Informationen: https://www.netlify.com/privacy/."
      ]
    },
    {
      "titel": "4. Buchung, Kalender und Datenbank",
      "absaetze": [
        "Für Terminauswahl, Verfügbarkeitsprüfung, Vertragsabschluss und Durchführung der Vermietung verarbeiten wir Buchungs- und Kontaktdaten, Mietzeitraum, gewählte Mietgegenstände, gewählte Übergabeart, gegebenenfalls Lieferadresse, Abhol- und Rückgabeort, Mietpreis, Kaution und Zahlungsstatus. Bei Banküberweisung sperrt das System den Termin für die mitgeteilte Zahlungsfrist. Die verbindliche Buchungsbestätigung erfolgt entsprechend unseren Mietbedingungen. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO.",
        "Als technische Buchungsdatenbank setzen wir Supabase mit der Projektregion Frankfurt (eu-central-1) ein. Supabase verarbeitet die hierfür erforderlichen Buchungsinformationen als Infrastruktur-Dienstleister in unserem Auftrag. Die Speicherung der Kerndaten am Standort Frankfurt bedeutet laut Supabase nicht, dass sämtliche Betriebs- und Supportdaten ausschließlich dort verarbeitet werden.",
        "Die automatische Verfügbarkeitsprüfung und Buchungsbestätigung betreffen die technische Abwicklung der vertraglich gewählten Termine und Leistungen. OES setzt keine automatisierte Bonitätsentscheidung und keine ausschließlich automatisierte Entscheidung im Sinne des Art. 22 DSGVO über Kunden ein. Eigenständige Prüfungen durch Zahlungsdienstleister bleiben hiervon unberührt.",
        "Weitere Informationen zum Datenbankanbieter: https://supabase.com/privacy."
      ]
    },
    {
      "titel": "5. Kontaktanfragen, Vertragskommunikation und E-Mail",
      "absaetze": [
        "Bei Anfragen über E-Mail, Kontaktformular oder Telefon verarbeiten wir die freiwillig übermittelten Angaben zur Beantwortung und gegebenenfalls Vorbereitung eines Vertrags. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO bei Vertragsbezug, ansonsten Art. 6 Abs. 1 Buchst. f DSGVO (Bearbeitung geschäftlicher Anfragen).",
        "Der Versand und Empfang geschäftlicher E-Mails erfolgt über das STRATO-E-Mail-Konto. Für Buchungsbestätigungen, Rückfragen und die Bereitstellung vereinbarter Vertragsunterlagen verarbeiten wir die hierfür nötigen Kommunikations- und Vertragsdaten.",
        "Bei Anfragen und Buchungen über Kleinanzeigen verarbeiten wir die dort übermittelten Nachrichten, Profil- und Kontaktdaten sowie erforderlichen Vertragsinformationen zur Bearbeitung Ihrer Anfrage und gegebenenfalls zur Durchführung des Mietvertrags (Art. 6 Abs. 1 Buchst. b DSGVO; bei sonstigen Anfragen Art. 6 Abs. 1 Buchst. f DSGVO, berechtigtes Interesse an der Bearbeitung geschäftlicher Anfragen). Für die eigene Verarbeitung durch den Plattformanbieter gelten dessen Datenschutzhinweise: https://themen.kleinanzeigen.de/datenschutzerklaerung/.",
        "Weitere Informationen zu STRATO: https://www.strato.de/datenschutz/."
      ]
    },
    {
      "titel": "6. Kundenbewertungen",
      "absaetze": [
        "Auf unserer Website können Sie eine Bewertung abgeben. Dabei verarbeiten wir den von Ihnen angegebenen Namen (auch ein Kürzel wie „Anna M.“ ist möglich), die Sternebewertung, Ihren Text, das bewertete Produkt sowie den Zeitpunkt. Eine E-Mail-Adresse wird nicht abgefragt.",
        "Bewertungen werden erst nach unserer Prüfung veröffentlicht, und zwar mit dem angegebenen Namen. Rechtsgrundlage ist Ihre Einwilligung, die Sie beim Absenden erteilen (Art. 6 Abs. 1 Buchst. a DSGVO). Sie können sie jederzeit mit Wirkung für die Zukunft widerrufen, eine kurze Nachricht an die unter Nummer 1 genannte Adresse genügt. Wir löschen die Bewertung dann.",
        "Freiwillig können Sie bis zu drei Fotos hinzufügen. Ihr Browser verkleinert die Fotos vor dem Hochladen und entfernt dabei die in Fotos gespeicherten Zusatzdaten wie Aufnahmeort, Aufnahmezeit und Kameramodell. Die Fotos werden zusammen mit der Bewertung veröffentlicht; bitte laden Sie nur Fotos hoch, an denen Sie die Rechte haben und auf denen erkennbare Personen mit der Veröffentlichung einverstanden sind. Mit der Bewertung löschen wir auch die Fotos.",
        "Über neue Bewertungen werden wir per E-Mail benachrichtigt. Gespeichert werden Bewertungen und Fotos bei dem unter Nummer 4 genannten Anbieter (Datenbank und Dateispeicher)."
      ]
    },
    {
      "titel": "7. Lieferkostenberechnung über OpenRouteService",
      "absaetze": [
        "Zur Berechnung der Entfernung und der entfernungsabhängigen Lieferkosten nutzen wir den Routingdienst openrouteservice der HeiGIT gGmbH, Heidelberg. Die Abfrage erfolgt ausschließlich über unseren Server, nicht direkt aus Ihrem Browser. Übermittelt werden nur Straße mit Hausnummer, Postleitzahl und Ort der Lieferanschrift, kein Name und keine Kontaktdaten. Der Dienst liefert daraus Koordinaten und die Fahrstrecke zurück.",
        "Die Verarbeitung erfolgt zur Ermittlung des Lieferpreises im Rahmen der Buchung auf Grundlage von Art. 6 Abs. 1 Buchst. b DSGVO. Die berechnete Entfernung speichern wir mit der Buchung als Nachweis für die Fahrtkosten."
      ]
    },
    {
      "titel": "8. Zahlungsabwicklung, Sicherheitskaution und Rückerstattung",
      "absaetze": [
        "Zur Zahlungsabwicklung verarbeiten wir, soweit erforderlich, Buchungsnummer, Mietpreis, die rückzahlbare Sicherheitskaution in Höhe von 250,00 €, gewählte Zahlungsmethode, Transaktionskennung, Zahlungsstatus und gegebenenfalls Bankverbindungsdaten für die Rückzahlung der Kaution. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO; gesetzlich erforderliche Zahlungsbelege werden auf Art. 6 Abs. 1 Buchst. c DSGVO gestützt. Der vollständige Mietpreis wird bei der Buchung fällig. Die Kaution kann bei der Buchung oder bei Übergabe hinterlegt werden.",
        "Die Online-Zahlungsabwicklung erfolgt über Stripe (für die Vertragsabwicklung im EWR insbesondere Stripe Payments Europe, Limited, Irland, sowie die gegebenenfalls beteiligten Stripe-Gesellschaften). Abhängig von der Verfügbarkeit können im Checkout Karten, Apple Pay, PayPal, Klarna, Link, Amazon Pay, EPS, Satispay, Bancontact und MB WAY angeboten werden. Die konkret verfügbaren Verfahren werden vor der Bestellung angezeigt. An Stripe und den jeweils gewählten Zahlungsdienstleister werden die zur Zahlungsabwicklung notwendigen Kontakt-, Rechnungs-, Transaktions- und gegebenenfalls Zahlungsinformationen übermittelt. Vollständige Kartennummern und Kartenprüfnummern werden nicht an OES übermittelt. Zahlungsdienstleister können insbesondere für eigene Sicherheits-, Betrugspräventions-, Identitäts- oder Bonitätsprüfungen eigenständig verantwortlich sein. Für diese Verarbeitung gelten deren eigene Datenschutzinformationen. Weitere Informationen zu Stripe: https://stripe.com/de/privacy und https://stripe.com/de/legal/privacy-center. Die weiteren Zahlungsanbieter werden im Checkout benannt; ihre dort verlinkten Datenschutzhinweise informieren über ihre eigene Verarbeitung, einschließlich etwaiger Bonitätsprüfungen und automatisierter Entscheidungen.",
        "Nach einem Zahlungsvorgang erhält unser System von Stripe über die Rückkehrseite und eine serverseitige Webhook-Schnittstelle Informationen zum Zahlungsstatus, Betrag, Buchungsnummer, E-Mail-Adresse und gegebenenfalls Namen des Zahlers. Netlify verarbeitet diese Daten beim jeweiligen Funktionsaufruf zur Prüfung und Zuordnung der Zahlung. Unser Anwendungscode speichert diese Rückmeldungen nicht zusätzlich in Protokollen. In Supabase wird aus der Stripe-Rückmeldung der Zahlungszeitpunkt gespeichert; die sonstigen Buchungsdaten stammen aus unserem Checkout. Die Rückkehradresse kann die Stripe-Sitzungskennung enthalten, die in technischen Netlify-Protokollen erscheinen kann. Rechtsgrundlagen sind Art. 6 Abs. 1 Buchst. b und f DSGVO (berechtigtes Interesse an zuverlässiger und sicherer Zahlungszuordnung).",
        "Bei direkten PayPal-Zahlungen verarbeitet PayPal die erforderlichen Transaktionsdaten; bei PayPal über Stripe ist auch Stripe beteiligt. Weitere Informationen: https://www.paypal.com/de/legalhub/paypal/privacy-full.",
        "Bei Bank- oder Echtzeitüberweisung verarbeiten wir die übermittelten Zahlungsdaten wie Kontoinhaber, IBAN, Betrag, Buchungstag und Verwendungszweck. Bei Barzahlung dokumentieren wir die Zahlung und bei Bedarf den Empfänger einer Kautionsrückzahlung. Diese Daten werden für die Zahlungszuordnung, Vertragsabwicklung, Kautionsrückerstattung und gesetzliche Nachweispflichten verwendet (Art. 6 Abs. 1 Buchst. b und c DSGVO).",
        "Stripe kann auf seiner Bezahlseite Cookies und ähnliche Technologien für Sicherheits- und Betrugspräventionszwecke einsetzen. Es gelten ergänzend die Informationen des Zahlungsdienstleisters."
      ]
    },
    {
      "titel": "9. Fotobox-Aufnahmen und Fotogalerie (LumaBooth / fotoShare)",
      "absaetze": [
        "Für die Fotobox verwenden wir LumaBooth von Lumasoft LLC (USA). Fotos werden bei der Aufnahme und gegebenenfalls beim Druck lokal verarbeitet. Bei der Online-Galerie werden die Fotos und erforderlichen technischen Daten an fotoShare Cloud und gegebenenfalls beteiligte Dienstleister übermittelt. Beim Galerieabruf können technische Abruf- und Verbindungsdaten verarbeitet werden. Ein Fotoversand per E-Mail direkt an der Fotobox findet nicht statt.",
        "Die Verarbeitung dient der Durchführung des gebuchten Fotobox-Angebots, insbesondere der freiwilligen Aufnahme, dem vereinbarten Ausdruck und der Bereitstellung von Veranstaltungsbildern. Für den buchenden Kunden ist Art. 6 Abs. 1 Buchst. b DSGVO einschlägig, soweit die Verarbeitung zur Vertragserfüllung erforderlich ist. Bei Gästen beruht die Verarbeitung, soweit eine wirksame Einwilligung erteilt wurde, auf Art. 6 Abs. 1 Buchst. a DSGVO. Eine Verarbeitung auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO kommt nur nach konkreter Interessenabwägung in Betracht; unser berechtigtes Interesse liegt in der Bereitstellung des gewünschten Fotobox-Angebots. Die freiwillige Nutzung der Fotobox oder die Buchung durch den Veranstalter allein ersetzt keine erforderliche informierte Einwilligung, insbesondere nicht für die Bereitstellung von Aufnahmen in einer Galerie. Bei Minderjährigen sind deren Schutzinteressen besonders zu berücksichtigen; soweit erforderlich, ist die Zustimmung der gesetzlichen Vertreter einzuholen. Bei geschäftlichen Veranstaltungen können je nach tatsächlicher Aufgabenverteilung zusätzliche datenschutzrechtliche Vereinbarungen mit dem Veranstalter erforderlich sein.",
        "Der Veranstalter erhält den Zugangslink zur Galerie; Gäste können den an der Fotobox bereitgestellten QR-Code scannen. Standardmäßig ist die Galerie nicht passwortgeschützt. Auf Wunsch kann ein Passwortschutz eingerichtet werden. Personen, die den ungeschützten Link oder QR-Code erhalten, können die Galerie aufrufen und Bilder herunterladen. Wir empfehlen, Links nicht unkontrolliert weiterzugeben. Betroffene können uns zur Entfernung einzelner Aufnahmen oder zur Einschränkung des Galeriezugangs kontaktieren.",
        "OES löscht die aktiven Veranstaltungsbilder spätestens 30 Tage nach Veranstaltungsende von den eigenen Speichermedien und aus der administrierten Cloud-Galerie, soweit keine andere zulässige Verarbeitung erforderlich ist. Für technische Sicherungen von Anbietern können abweichende Löschzyklen gelten. Eine frühere Löschung wird auf berechtigte Anfrage geprüft und, soweit rechtlich und technisch möglich, durchgeführt. Bereits von Gästen heruntergeladene Kopien liegen außerhalb unseres unmittelbaren Zugriffs.",
        "Eine Verwendung personenbezogener Veranstaltungsbilder zu Werbe- oder Referenzzwecken erfolgt ausschließlich auf Grundlage einer gesonderten wirksamen Einwilligung (Art. 6 Abs. 1 Buchst. a DSGVO) und der erforderlichen Bildrechte. Bei Minderjährigen werden erforderliche Einwilligungen der gesetzlichen Vertreter eingeholt. Die Einwilligung kann mit Wirkung für die Zukunft widerrufen werden. Weitere Informationen zum Anbieter: https://dslrbooth.com/privacy-policy."
      ]
    },
    {
      "titel": "10. Cookies, Browserspeicher und Google Ads",
      "absaetze": [
        "Wir verwenden Cookies sowie lokalen Speicher (Local Storage) und Sitzungsspeicher (Session Storage). Die Einwilligungsverwaltung ist selbst entwickelt; ein externer Consent-Anbieter ist nicht eingebunden. Für unbedingt erforderliche Speicher- und Zugriffsvorgänge gilt § 25 Abs. 2 Nr. 2 TDDDG; soweit personenbezogene Daten verarbeitet werden, gilt Art. 6 Abs. 1 Buchst. b DSGVO (Buchung und Vertrag) oder Art. 6 Abs. 1 Buchst. f DSGVO (berechtigtes Interesse an einem sicheren und funktionsfähigen Angebot sowie an der Verwaltung Ihrer Einwilligungswahl)."
      ]
    },
    {
      "titel": "10.1 Technisch notwendige Einträge (OES)",
      "absaetze": [
        "Die folgende Übersicht nennt die von OES eingesetzten notwendigen Speichertechnologien. Lokale Einträge können unabhängig von einer Werbeeinwilligung gespeichert werden, soweit sie für die ausdrücklich gewünschte Funktion unbedingt erforderlich sind."
      ],
      "unter": true,
      "tabelle": {
        "kopf": [
          "Name",
          "Speicherart",
          "Zweck",
          "Speicherdauer"
        ],
        "zeilen": [
          [
            "oes-warenkorb",
            "Local Storage",
            "Warenkorbinhalt",
            "Bis Bestellabschluss oder manuelle Löschung der Browserdaten"
          ],
          [
            "oes-kaution",
            "Local Storage",
            "Gewählte Kautionszahlungsart",
            "Bis Bestellabschluss oder manuelle Löschung der Browserdaten"
          ],
          [
            "oes-logo",
            "Local Storage",
            "Für eine gewünschte Gestaltung hochgeladenes Logo",
            "Bis Bestellabschluss oder manuelle Löschung der Browserdaten"
          ],
          [
            "oes-einwilligung",
            "Local Storage",
            "Speicherung der Cookie-Wahl",
            "12 Monate; danach erneute Abfrage"
          ],
          [
            "oes-kasse",
            "Session Storage",
            "Zwischenspeicherung der Eingaben in der Kasse",
            "Bis Bestellabschluss oder Schließen des Browser-Tabs"
          ],
          [
            "oes-admin",
            "Cookie",
            "Anmeldung im internen Verwaltungsbereich; nur bei Admin-Nutzung",
            "14 Tage"
          ]
        ],
        "breiten": [
          0.2,
          0.17,
          0.32,
          0.31
        ]
      },
      "tabelleNach": 1
    },
    {
      "titel": "10.2 Google Ads – Conversion-Messung",
      "absaetze": [
        "Wir verwenden Google Ads zur Messung des Erfolgs unserer Suchmaschinenwerbung. Anbieter für den Europäischen Wirtschaftsraum ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Messung erfolgt über das Google-Tag und dient der Zuordnung von Bestellungen zu Anzeigenklicks sowie der Auswertung und Optimierung unserer Werbeausgaben. Google Analytics und Google Tag Manager sind nicht auf unserer Website eingebunden. Wir nutzen keine erweiterten Conversions, kein Remarketing, keine Google Signals und keine personalisierte Werbung im Rahmen dieser Website-Einbindung. Schriftdateien werden von unserem eigenen Website-Angebot bereitgestellt.",
        "Google Ads wird erst geladen, wenn Sie im Cookie-Banner „Alle akzeptieren“ wählen. Wir nutzen Google Consent Mode v2 im Basic Mode. Ohne Ihre Zustimmung werden die Google-Ads-Tags nicht geladen und über diese Einbindung keine Daten an Google gesendet, auch keine cookielosen Messsignale. Rechtsgrundlagen sind § 25 Abs. 1 TDDDG für den Zugriff auf Endgeräteinformationen und Art. 6 Abs. 1 Buchst. a DSGVO für die personenbezogene Verarbeitung.",
        "Bei erteilter Einwilligung können insbesondere IP-Adresse, Geräte- und Browserinformationen, aufgerufene Seitenadressen, Herkunftsinformationen, Zeitpunkte, Cookie- und Anzeigenklickkennungen (z. B. GCLID), der Bestellwert und eine Bestellnummer als Transaktionskennung an Google übermittelt werden. Die Transaktionskennung dient der Vermeidung mehrfacher Zählung derselben Bestellung. Die Bestellnummer ist keine anonymisierte Information, sofern eine Zuordnung zur Buchung möglich ist. Namen, E-Mail-Adressen, Telefonnummern und Rechnungs- oder Lieferanschriften werden nicht gezielt an Google übermittelt; wir nutzen keine Kundendaten für erweiterte Conversions.",
        "Als Conversion ist derzeit ausschließlich die Aktion „Kauf“ eingerichtet. Sie wird beim Aufruf der Bestellbestätigungsseite nach einer Bestellung ausgelöst, sowohl bei Stripe-Zahlungen als auch bei Auswahl der Banküberweisung. Bei Banküberweisung kann der Zahlungseingang zu diesem Zeitpunkt noch ausstehen. Das Messereignis dokumentiert daher nicht in jedem Fall einen bereits bezahlten Mietvertrag. Warenkorb- oder Checkout-Starts werden nicht als eigene Conversion erfasst.",
        "Bei der Zahlungsrückkehrseite kann die Seitenadresse eine Stripe-Sitzungskennung oder Buchungskennung enthalten. Solche Kennungen sind für die Werbemessung nicht erforderlich; sofern sie in der vom Google-Tag verarbeiteten Seitenadresse vorhanden sind, können sie bei Einwilligung technisch mitübermittelt werden. Die Bestellnummer wird unabhängig davon als Transaktionskennung verwendet.",
        "Für die Werbemessung können insbesondere die folgenden Einträge durch Google im Browser gesetzt oder ausgelesen werden:",
        "Google kann bei Nutzung seiner eigenen Domains weitere Cookies nach seinen eigenen Vorgaben setzen oder auslesen. Informationen über Zwecke und Laufzeiten: https://policies.google.com/technologies/cookies?hl=de. Die Laufzeit eines Cookies ist nicht mit der Aufbewahrung der bereits an Google übermittelten Daten gleichzusetzen. Google bestimmt die Aufbewahrung nach Datenart, Zweck und rechtlichen Pflichten; bei Werbedaten in Serverprotokollen werden nach Anbieterangaben Teile der IP-Adresse nach neun Monaten und Cookie-Informationen nach 18 Monaten entfernt. Weitere Informationen: https://policies.google.com/technologies/retention?hl=de.",
        "OES und Google handeln bei der hier eingesetzten regulären Google-Ads-Conversion-Messung jeweils als eigenständige Verantwortliche für ihre jeweilige Verarbeitung. Hierfür gelten die Google Ads Controller-Controller Data Protection Terms: https://business.safety.google/adscontrollerterms/. Google verarbeitet Daten gegebenenfalls auch in den USA; die Übermittlung an zertifizierte US-Empfänger erfolgt auf Grundlage des EU-US Data Privacy Framework (Art. 45 DSGVO); soweit erforderlich verwendet Google Standardvertragsklauseln (Art. 46 DSGVO). Weitere Informationen: https://policies.google.com/privacy?hl=de und https://business.safety.google/adsdatatransfers/."
      ],
      "unter": true,
      "tabelle": {
        "kopf": [
          "Name",
          "Speicherart",
          "Zweck",
          "Speicherdauer"
        ],
        "zeilen": [
          [
            "_gcl_au",
            "Cookie",
            "Zuordnung und Messung von Conversions",
            "90 Tage"
          ],
          [
            "_gcl_aw",
            "Cookie",
            "Speicherung der Anzeigenklick-Kennung nach Anzeigenklick",
            "90 Tage"
          ],
          [
            "_gcl_ls",
            "Local Storage",
            "Klick- und Zuordnungsinformationen",
            "Bis zum Widerruf oder manueller Löschung; weitere technische Ablaufregeln von Google möglich"
          ]
        ],
        "breiten": [
          0.2,
          0.17,
          0.32,
          0.31
        ]
      },
      "tabelleNach": 6
    },
    {
      "titel": "10.3 Änderung und Widerruf der Einwilligung",
      "absaetze": [
        "Sie können nicht erforderliche Speicherungen und Werbemessung ablehnen, ohne dass Ihnen dadurch die Buchung oder die grundlegenden Websitefunktionen verwehrt werden. Ihre Cookie-Wahl wird für zwölf Monate gespeichert; danach wird erneut nach Ihrer Entscheidung gefragt. Sie können eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft über „Cookie-Einstellungen“ am unteren Rand jeder Seite ändern oder widerrufen. Dabei werden die von unserer Website kontrollierbaren Google-Einträge gelöscht und die Google-Ads-Einbindung für die Zukunft deaktiviert. Cookies auf fremden Google-Domains können zusätzlich über die Browsereinstellungen beziehungsweise die Einstellungen des jeweiligen Anbieters gelöscht werden. Der Widerruf berührt nicht die Rechtmäßigkeit der vorherigen Verarbeitung und führt nicht automatisch zur Löschung bereits an Google übermittelter Daten."
      ],
      "unter": true
    },
    {
      "titel": "10.4 Externe Bezahlseite",
      "absaetze": [
        "Bei Online-Zahlung werden Sie auf die Bezahlseite von Stripe weitergeleitet. Stripe verwendet dort eigene Cookies und ähnliche Technologien, insbesondere für Sicherheit und Betrugsschutz. Für diese Verarbeitung gelten ergänzend die Informationen unter Nummer 8 und die Datenschutzhinweise von Stripe: https://stripe.com/de/privacy."
      ],
      "unter": true
    },
    {
      "titel": "11. Empfänger, Buchhaltung und Drittlandverarbeitung",
      "absaetze": [
        "Personenbezogene Daten können im erforderlichen Umfang an Hosting- und Infrastrukturunternehmen, Datenbank-, E-Mail-, Routing-, Zahlungs-, Werbemessungs-, Cloud- und Foto-/Galeriedienstleister sowie Banken und, bei rechtlicher Verpflichtung, zuständige Behörden übermittelt werden. Die Datenübermittlung erfolgt auf der jeweils in dieser Erklärung genannten Rechtsgrundlage. Dienstleister können abhängig vom konkreten Vorgang als Auftragsverarbeiter oder eigenständig Verantwortliche tätig sein.",
        "Buchhaltung und Dokumentenverwaltung: Wir verwenden Microsoft Excel und OneDrive im Rahmen eines Microsoft-365-Family-Abonnements für geschäftliche Dokumente, insbesondere Rechnungen und Buchungsunterlagen. Dabei können Namen, Kontaktdaten, Vertrags-, Rechnungs- und Zahlungsinformationen verarbeitet werden. Die Zwecke sind Vertragsabwicklung, Erfüllung steuerlicher und handelsrechtlicher Pflichten sowie interne Geschäftsorganisation (Art. 6 Abs. 1 Buchst. b, c und f DSGVO; berechtigtes Interesse an geordneter Dokumentation). Bei Speicherung in OneDrive werden entsprechende Daten an Microsoft übermittelt; eine internationale Verarbeitung ist möglich. Weitere Informationen: https://privacy.microsoft.com/de-de/privacystatement.",
        "Personenbezogene Daten können auch außerhalb des Europäischen Wirtschaftsraums verarbeitet werden. Die Speicherung der Datenbank-Kerndaten in Frankfurt schließt Zugriffe aus Drittländern nicht aus. Die folgenden Informationen beschreiben die von den jeweiligen Anbietern veröffentlichten Übermittlungsmechanismen. Für eine konkrete Übermittlung sind die tatsächlich geltenden Vertragsbedingungen und der jeweilige Empfänger maßgeblich.",
        "Netlify (USA): Der Anbieter nennt das EU-US Data Privacy Framework und sieht in seinen Datenschutzbedingungen Standardvertragsklauseln für einschlägige Drittlandübermittlungen vor. Informationen: https://www.netlify.com/trust-center/ und https://www.netlify.com/privacy/.",
        "Supabase: Die Anbieterbedingungen sehen für Übermittlungen insbesondere in die USA und nach Singapur EU-Standardvertragsklauseln vor. Informationen: https://supabase.com/legal/customer-resources/data-processing-addendum und https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq.",
        "Stripe: Der Anbieter nennt für internationale Datenübermittlungen das Data Privacy Framework und Standardvertragsklauseln. Informationen: https://stripe.com/legal/privacy-center. Für weitere Zahlungsdienste gelten die Informationen des jeweils ausgewählten Anbieters.",
        "Google: Angaben zu den Übermittlungsmechanismen finden Sie unter Nummer 10.2. Lumasoft (USA): Der Anbieter sieht in seinem Data Processing Agreement für Drittlandübermittlungen Angemessenheitsbeschlüsse, soweit anwendbar, oder EU-Standardvertragsklauseln und ergänzende Maßnahmen vor. Informationen: https://dslrbooth.com/data-processing-agreement.",
        "Microsoft: Die Datenschutzinformationen des Anbieters nennen Mechanismen für internationale Übermittlungen, darunter Angemessenheitsbeschlüsse und Standardvertragsklauseln. Informationen: https://privacy.microsoft.com/de-de/privacystatement. Die für den eingesetzten Verbrauchertarif maßgeblichen Bedingungen können über die Kontaktadresse angefragt werden.",
        "Informationen über das EU-US Data Privacy Framework und die Liste der zertifizierten Unternehmen sind unter https://www.dataprivacyframework.gov/ abrufbar. Informationen über die für eine Übermittlung einschlägigen Garantien und eine Kopie der geeigneten Garantien können Sie über die unter Nummer 1 genannte Kontaktadresse anfragen."
      ]
    },
    {
      "titel": "12. Speicherdauer und Löschung",
      "absaetze": [
        "Wir speichern personenbezogene Daten grundsätzlich nur solange, wie dies für ihren jeweiligen Zweck erforderlich ist und keine gesetzliche Aufbewahrungspflicht oder ein berechtigter Grund zur weiteren Speicherung besteht.",
        "Geschäftliche Unterlagen werden entsprechend den jeweils anwendbaren gesetzlichen Aufbewahrungsfristen gespeichert, je nach Dokumentart insbesondere sechs, acht oder zehn Jahre nach § 147 AO. Unverbindliche Anfragen werden gelöscht, wenn sie nicht mehr benötigt werden. Zur Dokumentation und Abwicklung konkreter Schadensfälle werden gegebenenfalls beteiligte Personen und der Schadenshergang erfasst (Art. 6 Abs. 1 Buchst. f DSGVO: Geltendmachung, Ausübung und Verteidigung rechtlicher Ansprüche); eine Löschung erfolgt nach Wegfall des Zwecks vorbehaltlich gesetzlicher Aufbewahrungsgründe.",
        "Eigene aktive Veranstaltungsfotos werden spätestens 30 Tage nach Veranstaltungsende gelöscht; technische Sicherungskopien bei Dienstleistern können abweichende Löschzyklen haben. Protokoll- und Sicherheitsdaten werden nach Erforderlichkeit beziehungsweise den technischen Aufbewahrungsregeln des jeweiligen Anbieters gelöscht. Für Buchungsdaten und geschäftliche Dokumente gilt die Speicherung bis zur Erfüllung des Vertrags, der Erledigung berechtigter Ansprüche und dem Ablauf der einschlägigen Aufbewahrungsfristen. Die Speicherdauer der Browser-Einträge und Informationen zur Aufbewahrung von Werbemessungsdaten finden Sie unter Nummer 10."
      ]
    },
    {
      "titel": "13. Ihre Datenschutzrechte",
      "absaetze": [
        "Betroffene Personen haben bei Vorliegen der gesetzlichen Voraussetzungen die Rechte auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO).",
        "Eine wirksam erteilte Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden (Art. 7 Abs. 3 DSGVO). Eine Löschung kann eingeschränkt sein, wenn gesetzliche Aufbewahrungspflichten oder überwiegende gesetzlich zulässige Gründe entgegenstehen. Zur Ausübung Ihrer Rechte wenden Sie sich bitte an die unter Nummer 1 genannte Kontaktadresse. Ihre Einwilligung in die Werbemessung können Sie über „Cookie-Einstellungen“ am unteren Rand jeder Website-Seite widerrufen (siehe Nummer 10.3).",
        "Werden Daten auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO verarbeitet, kann aus Gründen, die sich aus Ihrer besonderen Situation ergeben, Widerspruch eingelegt werden. Gegen die Verarbeitung für Direktwerbung können Sie jederzeit ohne Angabe von Gründen Widerspruch einlegen. Der Widerruf einer Einwilligung berührt nicht die Rechtmäßigkeit der vorherigen Verarbeitung."
      ]
    },
    {
      "titel": "14. Beschwerderecht",
      "absaetze": [
        "Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren (Art. 77 DSGVO), insbesondere beim Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit oder bei einer anderen zuständigen Aufsichtsbehörde. Weitere Informationen: https://datenschutz-hamburg.de/."
      ]
    },
    {
      "titel": "15. Bereitstellungspflicht und Folgen der Nichtbereitstellung",
      "absaetze": [
        "Angaben, die zur Bearbeitung einer Buchung und Durchführung des Mietvertrags erforderlich sind (insbesondere Kontaktdaten, Termin, Mietgegenstand, Lieferadresse bei Lieferung oder vereinbarter Übergabe-/Rückgabeort bei Selbstabholung und Zahlungsdaten), müssen für diesen Zweck bereitgestellt werden. Ohne diese Angaben kann ein Vertrag gegebenenfalls nicht abgeschlossen oder durchgeführt werden. Die Nutzung der Fotobox durch Veranstaltungsgäste und die Einwilligung in nicht erforderliche Werbemessung sind freiwillig."
      ]
    },
    {
      "titel": "16. Datensicherheit und Aktualisierung",
      "absaetze": [
        "Wir treffen angemessene technische und organisatorische Maßnahmen zum Schutz personenbezogener Daten, insbesondere gegen unbefugten Zugriff, Verlust und Veränderung. Die konkrete Ausgestaltung umfasst nach technischer Umsetzung unter anderem gesicherte Zugriffsrechte, verschlüsselte Übertragungen, getrennte Rollen und eine geregelte Löschung.",
        "Stand: 16. Dezember 2026. Änderungen tatsächlicher Dienste oder Datenflüsse erfordern eine erneute Aktualisierung dieser Erklärung."
      ]
    }
  ]
}
