# Kalorien-App V25

Kalorienzähler für iPhone über GitHub Pages.

- Tageskalorien für Frühstück, Mittagessen, Abendessen und Snacks
- 7-, 14- und 30-Tage-Diagramme mit Kalorienziel und Durchschnitt
- Konfigurierbare Tagesziele mit Statistik
- Lokale Sicherung und Wiederherstellung
- Garmin Connect: Tageswerte per Knopfdruck abrufen
- Anzeige von aktiven Kalorien, Ruhekalorien, Gesamtverbrauch und Kalorienbilanz
- Gewichtsmenü mit Verlauf, Zielgewicht und lokalem Apple-Health-XML-Import

App: https://anro3231.github.io/kalorienzaehler/

Die persönlichen Essensdaten und abgerufenen Garmin-Tageswerte werden lokal im Browser gespeichert.

## Garmin-Backend einrichten

Die App verwendet eine Supabase Edge Function. Der Garmin-Personal-API-Schlüssel wird ausschließlich serverseitig als Secret gespeichert und ist nicht Teil dieses GitHub-Repositories.

Supabase-Projekt: `qqimqcfqxdmhnvzthhvc`
Edge Function: `garmin-sync`

Im Supabase-Dashboard unter **Edge Functions → Secrets** zwei Secrets anlegen:

- `GARMIN_PERSONAL_API_KEY`: der persönliche API-Schlüssel aus Garmin Connect
- `GARMIN_APP_PASSWORD`: ein eigenes, langes und zufälliges Zugriffspasswort (mindestens 32 Zeichen)

Weder den Garmin-Schlüssel noch das Zugriffspasswort in GitHub, in den Quellcode oder in öffentliche Nachrichten kopieren. Das Zugriffspasswort wird beim Abruf in der App abgefragt und nicht gespeichert.

Die Funktion tauscht den Personal API Key serverseitig gegen ein 24-Stunden-Bearer-Token und lädt Tageskalorien (`totalKilocalories`, `activeKilocalories`, `bmrKilocalories`), Gewichtsmessungen sowie Sportaktivitäten. Die App speichert die importierten Werte lokal. Die Synchronisation wird in **Mehr → Garmin Connect** gestartet; Gewicht kann zusätzlich unter **Gewicht → Garmin Connect** aktualisiert werden. Die Sporteinheiten erscheinen in **Statistik → Sport** und auf der Startseite. Das App-Passwort wird nur im Arbeitsspeicher der aktuellen Sitzung gehalten und kann über „Passwort löschen“ verworfen werden.

Garmin-Personal-API-Schlüssel laufen entsprechend der bei Garmin gewählten Laufzeit ab. Bei Ablauf muss ein neuer Schlüssel in den Supabase Secrets hinterlegt werden.

## Gewicht aus Apple Health importieren

1. Auf dem iPhone die App **Health** öffnen.
2. Auf das Profilbild bzw. die Initialen tippen und **Alle Gesundheitsdaten exportieren** wählen.
3. Das Export-Archiv in der Dateien-App sichern und entpacken.
4. In der Kalorien-App unten **Gewicht** öffnen und die Datei `export.xml` auswählen.
5. Unter **Gewichtsziel festlegen** das gewünschte Ziel in kg speichern.

Es werden ausschließlich Körpergewicht-Messungen (`Body Mass`) verarbeitet. Mehrere Messungen am selben Kalendertag werden gemittelt. Die Auswertung erfolgt direkt im Browser; die importierten Werte werden lokal auf dem Gerät gespeichert und in der App-Sicherung mitgeführt. Ein automatischer Live-Zugriff auf Apple Health ist in einer GitHub-Pages-Web-App nicht möglich.
