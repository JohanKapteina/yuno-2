# VISUAL_GUIDELINES.md

### Goldene Regeln für jede Lektion & jedes Buch-System
1. **Show, Don't Tell:** Wenig Fließtext, maximale visuelle Klarheit (Diagramme, Interaktionen, Karten, klare Stichpunkte, Mikro-Zusammenfassungen).
2. **Echte Karten-Pflicht:** Nutze für reale Länder, Kontinente, Meere und Grenzen **immer echte GeoJSON/TopoJSON-Daten** aus den Karten-Bibliotheken (`d3-geo` + `topojson-client` + `world-atlas`) – niemals handgezeichnete Fantasie-Umrisse. Eigene SVGs sind nur für Taktik-Overlays, animierte Pfeile, Moleküle, Explosionszeichnungen, System-Diagramme und Schemata erlaubt!
3. **Mindestens 1 echte Interaktion pro Screen / Deep-Dive:** Slider ziehen, Phasen weiterschalten, Hotspots auf Bildern anklicken, Regler verändern, Layer umschalten, Entscheidungsbaum durchspielen oder Audio abspielen. Keine statischen Deko-Boxen.

### Fest im Code verankerte Visualisierungs-Engines (`/src/components/visuals/`)
Nutze bei neuen Lektionen & Büchern aktiv diese wiederverwendbaren, 100 % offline-fähigen Darstellungs-Engines (zusätzlich zu `RealGeoMap`, `SmartMediaImage`, `SmartVideoPlayer`, `MusicLab` & `Recharts`):
1. **`<CauseEffectFlow />`** – Interaktive Kausal- & Wirkungskette (Ursache → Kipppunkt → Effekt) inkl. **„Was wäre wenn?“-Gegenpfad-Toggle**. Ideal für Geschichte, Wirtschaft, Politik, Psychologie & Buch-Mechanismen.
2. **`<InteractiveMatrix2x2 />`** – Interaktive 2×2-Strategie- & Entscheidungs-Matrix (z. B. Eisenhower, Risiko/Wirkung, Führungsstile, Konfliktmatrix) mit anklickbaren Fällen & konkreter Handlungsableitung.
3. **`<BeforeAfterCompare />`** – Interaktiver Vorher/Nachher- & Perspektiven-Split mit stufenlosem Regler und Balken-Vergleich (Epochen, Mindsets, Paradigmenwechsel, Architektur- oder Stilvergleiche).
4. **`<DecisionTreePlaybook />`** – Spielbarer Wenn-Dann-Entscheidungsbaum (Branching-Simulator: *„Du bist in Situation X — wie reagierst du?“* mit Schritt-Zurück & direkten Konsequenzen).
5. **`<ConceptNetworkGraph />`** – Interaktiver Ideen-, Figuren- & Einfluss-Graph (Node-Link-Konstellation mit markierbaren Knoten & typisierten Beziehungen: *Einfluss*, *Konflikt*, *Synergie*).

### Erweiterter Ideen-Katalog für neue Visualisierungsformen
- **Sankey- & Fluss-Diagramme:** Geldströme, Energieflüsse, Informations- oder Machtverteilung.
- **Explosionszeichnungen & Röntgen-Layer:** Bauteile, Anatomie, Bauwerke oder Gemälde Schicht für Schicht ein-/ausblenden.
- **Live-Parameter- & Kipppunkt-Labore:** 2–3 gekoppelte Regler (z. B. Zins/Inflation, Druck/Temperatur, Reibung/Motivation) mit Echtzeit-Kurve.
- **Dialektik- & Perspektiven-Waage:** Gegenargumente vs. Argumente gewichten und Gewichtung live verschieben.
- **Master-Detail-Studios mit Active-Recall-Schleier:** Große Sammlungen (z. B. Vogelarten, Komponisten, Stilrichtungen, Kognitive Verzerrungen) mit Seiten-Rail, Merk-Schleier und Abhak-Fortschritt.

### Visualisierungs-Baukasten nach Kategorie (Inspiration, kein Limit)
- **Geschichte:** Territoriums-Slider, Taktik-Karten, `<CauseEffectFlow />` (inkl. Gegenpfad), historische Medien.
- **Geografie:** `<RealGeoMap />` mit 8× Zoom, Pins & Routen, Höhen-/Schichten-Querschnitte.
- **Architektur:** Bauwerks-Hotspots (Wikimedia), Grundriss-Overlay, `<BeforeAfterCompare />`.
- **Kunst:** Hochauflösende Gemälde mit Analyse-Layern (Fluchtpunkt, Licht/Schatten, Farbpalette).
- **Musik:** Verifizierte YouTube-Hörbeispiele + interaktives `<MusicLab />` (PCM-WAV Offline-Synth).
- **Politik:** Gewaltenteilungs-Organigramme, `<InteractiveMatrix2x2 />`, `<DecisionTreePlaybook />`.
- **Wirtschaft:** Markt-Simulatoren mit Live-Slidern, `<CauseEffectFlow />`, Sankey-Flüsse.
- **Wissenschaft:** Molekül-/Reaktions-Simulator, Parameter-Labor, Größenordnungs-Zoom.
- **Technik:** Interaktive Explosionszeichnungen, animierte Daten-/Signalfluss-Simulationen.
- **Natur:** Anatomie-/Zell-Layer, `<ConceptNetworkGraph />` (Nahrungsnetze), Master-Detail-Studios.
- **Philosophie:** `<ConceptNetworkGraph />` (Ideen-Einflüsse), `<DecisionTreePlaybook />` (Dilemmata), `<BeforeAfterCompare />`.
- **Mythologie:** `<ConceptNetworkGraph />` (Götter-Stammbaum), Routenkarte auf echter Geografie.
- **Literatur:** `<ConceptNetworkGraph />` (Figurennetz), Spannungsbogen, Zitat-Scanner.
- **Bücher & Systeme:** `<DecisionTreePlaybook />`, `<InteractiveMatrix2x2 />`, `<CauseEffectFlow />`, `<BeforeAfterCompare />`, Regelkreise & Recharts-Wirkungskurven.

### Qualitätskontrolle vor Abschluss
- Laufen alle Karten auf echten Geodaten ohne verzerrte Umrisse?
- Laden alle Bilder, lokalen Buchcover (`/public/covers/<slug>.jpg`), Videos und Audio-Elemente fehlerfrei?
- Sind alle Inhalte offline-sicher (mit sauberem Offline-Fallback für externe Medien)?
- Funktionieren alle Interaktionen und Quiz-Typen ohne Konsolenfehler?
