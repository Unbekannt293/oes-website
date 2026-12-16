/** Ein Rechtstext in Abschnitten, fuer Seite und PDF. */
export interface Rechtstext {
  titel: string
  stand: string
  abschnitte: {
    titel: string
    /** Unterabschnitt (z. B. 10.1): kleinere Ueberschrift, im Inhaltsverzeichnis eingerueckt. */
    unter?: boolean
    /** Absaetze; "\n" bricht innerhalb eines Absatzes um (Aufzaehlungen). */
    absaetze: string[]
    /** Tabelle mit beliebig vielen Spalten, eingefuegt nach tabelleNach Absaetzen. */
    tabelle?: {
      kopf: string[]
      zeilen: string[][]
      /** Spaltenbreiten im PDF als Anteile (Summe 1). Ohne Angabe gleich breit. */
      breiten?: number[]
    }
    tabelleNach?: number
  }[]
}
