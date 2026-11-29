# MEDIA_RULES.md

### Medien- & Internet-Recherche-Regeln (ZERO Broken Links!)

1. **Zero Broken Links:**
   - Niemals Bild-URLs, Buchcover-URLs oder YouTube-IDs aus dem Gedächtnis erfinden.
   - Jede externe URL wird vor dem Einbau aktiv verifiziert oder über offizielle APIs geladen.
2. **Bilder & Fotos (Wikimedia Commons / Wikipedia REST API):**
   - Nutze primär verifizierte `upload.wikimedia.org`-URLs (per MediaWiki Query API / Wikipedia REST API) für hochauflösende, lizenzsichere Bilder.
   - Bette sie über `<SmartMediaImage />` ein (Zoom/Vollbild, Quellenangabe, unbeschnittene `contain`/`natural`-Darstellung und sauberer Offline-Fallback).
3. **Buchcover (100 % lokal & offline-sicher):**
   - Recherchiere das echte, hochauflösende Buchcover (z. B. über Open Library Covers API, Google Books oder Wikimedia) und verifiziere visuell, dass es ein echtes Cover (kein Platzhalter) ist.
   - Speichere jedes Buchcover lokal unter `/public/covers/<slug>.jpg`, damit die Bücherwand immer gestochen scharf und **100 % offline-sicher** lädt.
4. **Videos & Musik:**
   - Verifizierte YouTube-Embeds über `<SmartVideoPlayer />` mit präzisen Sprungmarken (`start`-Sekunden, optional `end`-Hinweis ohne Zwangsschnitt), sauberem lokalem HTTP-Referer (`127.0.0.1`) in der Electron-Desktop-App und direktem „In YouTube (Premium) öffnen“-Link.
   - Interaktives Audio über `<MusicLab />` und die 100 % offline-fähige Synthesizer-Engine (`src/lib/audioEngine.ts` / `Tone.js`).
