# BOOK_RULES.md

Gilt strikt für alle Bücher, Blinkist-Zusammenfassungen und hochgeladenen Fotos von Buchseiten in **Yuno 2.0**:

1. **Foto- & Markierungs-Extraktion:**
   - Wenn Fotos von Buchseiten (mit Textmarker, Unterstreichungen oder Randnotizen) oder App-Screenshots hochgeladen werden, extrahiere präzise den Text der **markierten Passagen** inklusive notwendigem Kontext und Kapitelbezug.
2. **Systeme sichtbar machen:**
   - Fasse nicht einfach stumpf ab. Destilliere die **Systeme, Mental Models, Techniken, Abläufe und Wirkungsketten** heraus, die das Buch beschreibt.
   - Entscheide pro Baustein klug:
     - **Komplexe Abläufe, Strategien, Psychologie- oder Business-Systeme** → interaktive Visualisierung (bevorzugt aus dem wiederverwendbaren Baukasten `/src/components/visuals/`: `<CauseEffectFlow />`, `<InteractiveMatrix2x2 />`, `<BeforeAfterCompare />`, `<DecisionTreePlaybook />`, `<ConceptNetworkGraph />` oder spezialisierte Regelkreise/Diagramme).
     - **Kompakte Fakten, Regeln oder Checklisten** → glasklare Stichpunkte & kurze Mikro-Texte (scannbar in 10 Sekunden).
3. **Doppelte Struktur pflegen (Kapitel + Sinn/Systeme — lückenlos nachvollziehbar!):**
   - **Vollständigkeit in `Nach Kapiteln`:** Alles, was ein Kapitel an Sinnen, Systemen, Visualisierungen und Markierungen enthält, steht **vollständig und nachvollziehbar direkt in diesem Kapitel** (Kap. 1 enthält alles aus Kap. 1, Kap. 2 alles aus Kap. 2 usw.).
   - **Kapitelübergreifende Synthese in `Nach Sinn & Systemen`:** Hier wird **nicht nach Kapiteln**, sondern explizit **nach System & Sinn** geordnet (und durchsuchbar gemacht). Wenn sich z. B. Kapitel 1 und Kapitel 2 bei einem System ergänzen, enthält Kap. 1 seinen Teil, Kap. 2 seinen Teil – und unter **Sinn & Systeme** stehen **beide Teile vereint als ein zusammenhängendes Gesamtsystem** (inkl. `chapterContributions`, die exakt zeigen, was aus welchem Kapitel kommt).
4. **Inkrementelles Anbauen (Wachsendes Buch):**
   - Bücher werden oft häppchenweise gefüttert, während sie gelesen werden.
   - Wenn ein Buch bereits unter `/src/books/<slug>/` existiert, **überschreibe niemals alte Kapitel oder Systeme**, sondern erweitere sie intelligent:
     - Neue Kapitel anhängen
     - Bestehende Sinn-Cluster sinnvoll verknüpfen/anreichern
     - Das Buch-Overview bei neuen Schlüsselerkenntnissen verfeinern
     - Neue Wissensfragen (`ActiveRecallCard` oder visuelle Quiz-Karten) ergänzen
5. **Kurzer Struktur-Pitch vor dem Einbau:**
   - Bei einem **neuen Buch** oder größeren **Seitenfoto-Paketen** zeige vor dem Code zuerst kurz:
     1. Welche Kernpunkte & Markierungen aus den Fotos/Texten erkannt wurden.
     2. Wie sie in **Kapitel** und **Sinn-/System-Cluster** einsortiert werden.
     3. Welche **2–3 visuellen System-Ideen** (inkl. einer kreativen Überraschungs-Visualisierung) und **Wissensfragen** gebaut würden.
   - Erst nach einem kurzen „Go“ (oder Anpassungswunsch) wird es eingebaut und abschließend an `npm run build:app` erinnert.
