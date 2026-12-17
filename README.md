# Venus Sweepers

3D-Browser-Spiel mit der Oberfläche und dem Aufbau der **Dustronauts**-Steamseite und der Saugmechanik von **Moon Sweepers** und **Dustronauts**: Auf der Venus staubige Böden in einer breiten Bahn sauber saugen, den Staub in Kapseln packen, am Sammel-Depot abliefern und als Fracht starten, mit dem Guthaben das Upgrade-Terminal, das Baumenü, die Garage und fünf Regionen ausbauen. Kein Zeitdruck, keine Gegner, kein Verlieren.

**Spielen:** https://luistico12.github.io/VSW/

## Spielschleife

1. **Saugen** – `LMT` halten und mit dem Saugkopf über staubigen Boden laufen; er zieht eine saubere Bahn. Der Tank fasst zu Beginn 40 kg.
2. **Packen** – `Q` füllt den Tank in eine Kapsel. In den Rucksack passen drei Kapseln.
3. **Abliefern** – am Sammel-Depot mit `E` die Kapseln in den Behälter (120 kg) entleeren.
4. **Fracht starten** – ist der Behälter voll, startet `E` die Frachtkapsel und zahlt den Frachtwert in Credits aus.
5. **Ausbauen** – am Upgrade-Terminal Upgrades kaufen, im Baumenü Sammler, Düsen, Dächer und Rohre bauen, in der Garage Fahrzeuge tunen und auf der Karte weitere Regionen freischalten.

## Steuerung

| Eingabe | Funktion |
| --- | --- |
| `W` `A` `S` `D` | Laufen |
| Maus / Pfeiltasten | Umsehen (Klick ins Bild fängt den Zeiger) |
| `1` `2` / Mausrad | Sauger / Drucklufthammer |
| Linke Maustaste | Saugen, Schlagen, Rohrpunkt setzen |
| `Q` | Tank in eine Kapsel packen (max. 3) |
| `E` | Nutzen, Kapseln abliefern, Fracht starten |
| Rechte Maustaste | Baumenü öffnen, Rohr abschließen, abbrechen |
| `F` | Fahrzeug ein- und aussteigen |
| `Shift` | Sprinten / Turbo im Fahrzeug |
| `Leertaste` | Springen |
| `B` | Baumenü |
| `Tab` | Karte & Crew |
| `Esc` | Pause / schließen |

Auf Smartphones und Tablets erscheinen Joystick, Saugen/Schlagen, Turbo, Packen, Werkzeugwechsel, Bauen, Nutzen, Karte und Pause als Touch-Bedienung.

## Umfang

- **Hauptmenü** mit Szenenvorschau, drei Spielständen (lokal in `localStorage`), Crew/Handbuch, Einstellungen und Beenden.
- **HUD im Dustronauts-Stil**: Sol/Uhrzeit, Region, Fortschritt, Kompass mit Wegmarken, Sechseck-Sauberkeitsanzeige, gebogene Tankanzeige unten links, Hotbar mit Sauger/Hammer/Kapsel, Tastenleiste links, Kontext-Hinweis, Guthaben und Toasts.
- **Sammel-Depot** mit 120-kg-Frachtbehälter, Kapselübergabe, Frachtwert und sichtbarem Raketenstart.
- **Upgrade-Terminal** mit vier Kategorien (Werkzeuge, Tank, Anzug, Drohnen) und 24 Ausbaustufen, alle Werte in kg bzw. Sekunden.
- **Baumenü** mit vier Kategorien (Basis, Roboter, Fabrik, Energie), neun Bauteilen, Vorschau, Kostenprüfung und Rohrbau.
- **Garage** mit fünf Fahrzeugen (Raupenkehrer, Mega-Staubwalze, Crew-Shuttle, Schwebegleiter, Springer) und Fahrzeug-Upgrades.
- **Karte & Crew** mit 3D-Planetenkugel, fünf Regionen (Atla Regio, Aphrodite Terra, Ishtar Terra, Maxwell Montes, Lakshmi Planum), Freischalten und Reisen.
- **Pause** mit Fortsetzen, Karte, Feldhandbuch, Einstellungen und Rückkehr ins Hauptmenü.
- **Einstellungen** in vier Tabs: Grafik, Audio, Spiel und Steuerung; Änderungen wirken sofort.

Die Einzelspieler-Fassung ist eine eigenständige Umsetzung: Der Gebäude- und Upgrade-Katalog ist kompakter, und Menüpunkte wie Freundeslisten oder Sprachchat gibt es nicht.

## Gestaltung

Die Oberfläche übernimmt die Sprache der Dustronauts-Steamseite: warme Orange-/Amber-Akzente auf dunklen, fast undurchsichtigen Instrumentenflächen, abgeschnittene Ecken, eine klare Display-/Text-Hierarchie (Barlow Condensed / Barlow, lokal gebündelt in `src/dust/fonts/`) und eine einzige Akzentfarbe für Aktion und Fokus. Die HUD-Elemente liegen direkt über der 3D-Welt, Menüs und Terminals nutzen dunkle Konsolenflächen mit Cyan nur als zweite Signalfarbe. Keine Emojis, keine dekorativen Gradients, kein Glow, kein Glas; alle Zustände (Hover, Fokus, Aktiv, Deaktiviert, Leer, Gesperrt, Erfolg) sind gestaltet.

## Technik

- Three.js (WebGL2) + TypeScript + Vite, ohne Backend; Spielstände und Einstellungen liegen im Browser.
- `src/dust/`: Spiel (`game.ts`), Oberfläche (`ui.ts`, `style.css` als Layoutbasis, `theme.css` als Dustronauts-Theme), 3D-Welt (`scene.ts`, `terrain.ts`, `models.ts`), Daten und Balance (`data.ts`), Speicherung (`save.ts`), Audio (`audio.ts`), Planetenkugel (`globe.ts`), Icons (`icons.ts`), Staubmaske (`mask.ts`).
- `index.html` ist das 3D-Spiel. Die früheren Fassungen bleiben als `index-2d.html` und `index-3d.html` erreichbar.

## Lokal starten

```sh
npm install
npm run dev      # Vite auf http://127.0.0.1:5173
npm run build    # Typprüfung + Produktionsbuild nach dist/
npm run preview  # gebauten Stand lokal ansehen
```

Der Build ist relativ verlinkt (`base: './'`) und läuft damit direkt auf GitHub Pages unter `/VSW/`.
