# Dustronauts – Venus Sweepers

3D-Browser-Spiel nach der 33-seitigen Designvorlage `03.12.2026.pdf`: Auf der Venus staubige Böden sauber saugen, den Staub an der Staubbörse verkaufen, mit dem Guthaben das Upgrade-Terminal, den Baumenü-Rohrbau und die Garage ausbauen und fünf Regionen freischalten. Kein Zeitdruck, keine Gegner, kein Verlieren.

**Spielen:** https://luistico12.github.io/VSW/

## Steuerung

| Eingabe | Funktion |
| --- | --- |
| `W` `A` `S` `D` | Laufen |
| Maus / Pfeiltasten | Umsehen (Klick ins Bild fängt den Zeiger) |
| Linke Maustaste | Saugen (Sauger) / Schlagen (Hammer) / Rohrpunkt setzen |
| Rechte Maustaste | Baumenü öffnen, Rohr abschließen, abbrechen |
| `Q` | Werkzeug wechseln (Sauger / Hammer) |
| `E` | Benutzen / Verkaufen |
| `F` | Fahrzeug ein- und aussteigen |
| `Shift` | Sprinten / Turbo im Fahrzeug |
| `Leertaste` | Springen |
| `B` | Baumenü |
| `Tab` | Karte & Crew |
| `Esc` | Pause / schließen |

Auf Smartphones und Tablets erscheinen Joystick, Saugen/Schlagen, Turbo, Werkzeugwechsel, Bauen, Nutzen und Karte als Touch-Bedienung.

## Umfang

- **Hauptmenü** mit Szenenvorschau, Hover-Zuständen, 3 Spielständen (lokal in `localStorage`), Einstellungen, Crew-Raum/Handbuch und Beenden.
- **Einstellungen** in vier Tabs: Grafik (Qualitätsstufe, Auflösungsskalierung, Sichtfeld, FPS-Anzeige), Audio (Gesamtlautstärke, Ambiente), Spiel (Kopfwippe, Bewegung reduzieren) und Steuerung (Maus-Empfindlichkeit, Y-Achse invertieren, Tastentabelle); Änderungen wirken sofort, „Auf Standard zurücksetzen“ stellt die Vorgaben wieder her.
- **Ladebildschirm** mit Regionsname, Fortschritt, Status und Tipp.
- **Ego-Gameplay** in 3D: Terrain mit 128 × 128-Staubmaske im Shader, Sauger und Hammer in der Hand, Tank, Staubbörse mit Verkauf an `E`, Automatik-Gebäude, Rohrleitungen, Fahrzeuge in Third-Person mit Turboanzeige.
- **Upgrade-Terminal** mit vier Kategorien (Werkzeuge, Tank, Anzug, Drohnen), acht Einträgen und drei Ausbaustufen je Eintrag (24 Stufen).
- **Baumenü** mit vier Kategorien (Basis, Roboter, Fabrik, Energie), neun Bauteilen, Vorschau, Kostenprüfung und Rohrbau mit Rechtsklick.
- **Garage** mit fünf Fahrzeugen (Raupenkehrer, Mega-Staubwalze, Crew-Shuttle, Schwebegleiter, Springer) und Fahrzeug-Upgrades.
- **Karte & Crew** mit 3D-Planetenkugel, fünf Regionen (Atla Regio, Aphrodite Terra, Ishtar Terra, Maxwell Montes, Lakshmi Planum), Freischalten und Reisen.
- **Pause** mit Fortsetzen, Karte, Feldhandbuch, Einstellungen und Rückkehr ins Hauptmenü.
- **HUD** mit Sol/Uhrzeit, Region, Kompass, Fortschritt, Tank, Guthaben, Kontext-Hinweisen, Toasts und Touch-Steuerung.

Die Einzelspieler-Fassung ist eine eigenständige Umsetzung der Vorlage: Der Gebäude- und Upgrade-Katalog ist kompakter, und Menüpunkte wie Freundeslisten oder Sprachchat gibt es nicht.

## Gestaltung

Die Oberfläche folgt der Vorlage: cremefarbene Papierkarten mit harten dunklen Kanten, abgeschnittener Ecke oben rechts, ein orangefarbener Akzent, farbige Tab-Chips, Tastatur-Hinweise und keine Emojis, Gradients, Glow- oder Glas-Effekte. Schriften sind Barlow Condensed (Display) und Barlow (Text), lokal gebündelt in `src/dust/fonts/`.

## Technik

- Three.js (WebGL2) + TypeScript + Vite, ohne Backend; Spielstände und Einstellungen liegen im Browser.
- `src/dust/`: Spiel (`game.ts`), Oberfläche (`ui.ts`, `style.css`), 3D-Welt (`scene.ts`, `terrain.ts`, `models.ts`), Daten und Balance (`data.ts`), Speicherung (`save.ts`), Audio (`audio.ts`), Planetenkugel (`globe.ts`), Icons (`icons.ts`), Staubmaske (`mask.ts`).
- `index.html` ist das 3D-Spiel. Die früheren Fassungen bleiben als `index-2d.html` (2D-Canvas) und `index-3d.html` (alter Three.js-Stand) erreichbar.

## Lokal starten

```sh
npm install
npm run dev      # Vite auf http://127.0.0.1:5173
npm run build    # Typprüfung + Produktionsbuild nach dist/
npm run preview  # gebauten Stand lokal ansehen
```

Der Build ist relativ verlinkt (`base: './'`) und läuft damit direkt auf GitHub Pages unter `/VSW/`.
