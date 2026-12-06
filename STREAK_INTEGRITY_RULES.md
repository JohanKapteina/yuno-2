# STREAK_INTEGRITY_RULES.md (UNVERÄNDERLICH / SEALED)

> **STRENG VERBINDLICHE REGEL FÜR ALLE KÜNFTIGEN CHATS & AGENTEN:**
> Die Datei `src/lib/streakIntegrity.ts` und die folgenden Streak-Regeln sind **dauerhaft festgeschrieben** und dürfen **weder in diesem noch in irgendeinem anderen Chat verändert, aufgeweicht, umgangen oder manuell manipuliert werden**.
> Es dürfen **niemals** Streak-Tage manuell gutgeschrieben, zurückdatiert oder ohne echten Abschluss vergeben werden.

## Versiegelte Kernregeln (`YUNO_STREAK_RULES`)

1. **Abschluss-Pflicht (Strict Completion-Only):**
   - Ein Streak-Tag wird **niemals** beim bloßen Öffnen, Starten oder Durchklicken einer Lektion oder eines Buches vergeben.
   - Ein Tag zählt **ausschließlich**, wenn mindestens eine echte Aktivität vollständig abgeschlossen wurde:
     - `lesson-completed`: Lektion inkl. Quiz komplett beendet.
     - `review-completed`: Eine Wiederholungs-Sitzung (Daily Dose oder Themen-Sitzung) vollständig beendet.
     - `book-node-completed`: Ein Buch-Kapitel oder Buch-System wirklich durchgegangen und als verinnerlicht abgeschlossen.
     - `book-status-completed`: Ein Buch vollständig abgeschlossen.
     - `book-added`: Ein neues Buch zur Bibliothek hinzugefügt.
2. **2 Streak-Freezes pro Woche (`WEEKLY_FREEZES_MAX = 2`):**
   - Bei einem verpassten Tag wird automatisch 1 Freeze verbraucht (`frozenDates`).
3. **Samstags-Aufladung (`FREEZE_REFILL_WEEKDAY = 6`):**
   - Jeden **Samstag** werden die Streak-Freezes automatisch wieder auf **2** aufgefüllt.
4. **Harter Zurücksetzer (Hard Reset):**
   - Sobald beide Streak-Freezes aufgebraucht sind (`0` verbleibend) und ein weiterer Tag ohne Abschluss vergeht, wird die Lernserie **sofort und kompromisslos auf `0` zurückgesetzt** (`streakResetDates`).
5. **Prüfbarer Stempel (Tamper-Evident Fingerprint):**
   - `src/lib/streakIntegrity.ts` prüft zur Laufzeit den deterministischen Regel-Hash gegen die festgeschriebene Signatur (`EXPECTED_STREAK_SEAL_HASH`) und zeigt den geprüften Stempel sichtbar in der Streak-Kalenderansicht an. Jede Änderung an den Regeln würde den Prüf-Stempel sofort ungültig machen.
