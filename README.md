# Venus Sweepers

3D-Browser-Spiel mit der Oberfläche und dem Aufbau der **Dustronauts**-Steamseite und der Saugmechanik von **Moon Sweepers** und **Dustronauts**: Auf einer zusammenhängenden Venus-Oberfläche aus fünf aneinanderliegenden Gebieten staubige Böden in einer breiten Bahn sauber saugen, große Hexagone leerräumen, den Tank am Sammel-Depot entleeren und als Fracht starten, mit dem Guthaben das Upgrade-Terminal, das Baumenü und die Garage ausbauen. Kein Zeitdruck, keine Gegner, kein Verlieren.

**Spielen:** https://luistico12.github.io/VSW/

## Spielschleife

1. **Saugen** – `LMT` halten und mit dem breiten Saugschieber über staubigen Boden laufen; er zieht eine gerade, rechteckige Bahn (2,6 m breit, mit Upgrades bis über 4 m) mit klaren Kanten frei. Der Tank fasst zu Beginn 40 kg.
2. **Hexagone** – große Hexagone auf dem Boden (ca. 22 m breit) bringen eine Credit-Prämie, sobald sie ganz leergesaugt sind. Die Prämie steigt von Gebiet zu Gebiet (×1,00 bis ×2,60).
3. **Tank entleeren** – am Sammel-Depot in Atla mit `E` den Tank direkt in den Behälter (120 kg) füllen.
4. **Fracht starten** – ist der Behälter voll, startet `E` die Frachtkapsel und zahlt den Frachtwert in Credits aus.
5. **Bauen** – mit dem Hammer (`2`) baut man: `RMT` öffnet das Baumenü, `LMT` setzt Gebäude fester Größe auf sauberen, freien Boden, `RMT` bricht ab. Rohre werden mit `LMT` als Wegpunkte gesetzt und mit `RMT` abgeschlossen.
6. **Ausbauen & reisen** – am Upgrade-Terminal Upgrades kaufen, in der Garage Fahrzeuge tunen, auf der Karte (`Tab`) in jedes Gebiet anreisen oder einfach zu Fuß über die offene Grenze laufen.

## Welt

Fünf Gebiete liegen ohne Zaun und ohne Sperre aneinander (Kreuzform, je 128 m × 128 m):

- **Atla Regio** (Mitte, Basis, Hexagon-Prämie ×1,00)
- **Aphrodite Terra** (Norden, ×1,35)
- **Ishtar Terra** (Osten, ×1,70)
- **Maxwell Montes** (Süden, ×2,10)
- **Lakshmi Planum** (Westen, ×2,60)

Jedes Gebiet hat eigene Staub-, Boden- und Himmelsfarben. Die Oberfläche ist eine weite, flache Ebene mit leichten Staubwellen – ohne Berge und ohne Felsen. Die Übergänge sind weich; nur eine feine cyanfarbene Bodenlinie markiert die Grenze.

## Steuerung

| Eingabe | Funktion |
| --- | --- |
| `W` `A` `S` `D` | Laufen |
| Maus / Pfeiltasten | Umsehen (Klick ins Bild fängt den Zeiger) |
| `1` `2` / Mausrad | Sauger / Hammer |
| Linke Maustaste | Saugen, bauen, Rohrpunkt setzen |
| Rechte Maustaste | Baumenü öffnen, Rohr abschließen, Platzierung abbrechen |
| `E` | Nutzen, Tank am Depot entleeren, Fracht starten |
| `F` | Fahrzeug ein- und aussteigen |
| `Shift` | Sprinten / Turbo im Fahrzeug |
| `Leertaste` | Springen |
| `B` | Baumenü |
| `Tab` | Karte & Crew |
| `Esc` | Pause / schließen |

Auf Smartphones und Tablets erscheinen Joystick, Saugen/Bauen, Turbo, Werkzeugwechsel, Bauen, Nutzen, Karte und Pause als Touch-Bedienung.

## Umfang

- **Hauptmenü** mit Szenenvorschau, drei Spielständen (lokal in `localStorage`), Crew/Handbuch, Einstellungen und Beenden.
- **HUD im Dustronauts-Stil**: Sol/Uhrzeit, Region, Fortschritt, Kompass mit Wegmarken, Sechseck-Sauberkeitsanzeige, gebogene Tankanzeige unten links, Hotbar mit Sauger/Hammer, Tastenleiste links, Kontext-Hinweis, Hexagon-Zähler, Guthaben und Toasts.
- **Sammel-Depot** mit 120-kg-Frachtbehälter, direktem Tankentleeren, Frachtwert und sichtbarem Raketenstart.
- **Upgrade-Terminal** mit vier Kategorien (Werkzeuge, Tank, Anzug, Drohnen) und 24 Ausbaustufen.
- **Baumenü** mit vier Kategorien (Basis, Roboter, Fabrik, Energie), neun Bauteilen, Geist-Vorschau, Platzprüfung (sauberer Boden, freie Fläche) und Rohrbau.
- **Garage** mit fünf Fahrzeugen (Raupenkehrer, Mega-Staubwalze, Crew-Shuttle, Schwebegleiter, Springer) und Fahrzeug-Upgrades.
- **Karte & Crew** mit 3D-Planetenkugel, fünf offenen Gebieten, Fortschritt und Schnellreise.
- **Pause** mit Fortsetzen, Karte, Feldhandbuch, Einstellungen und Rückkehr ins Hauptmenü.
- **Einstellungen** in vier Tabs: Grafik, Audio, Spiel und Steuerung; Änderungen wirken sofort.

Die Einzelspieler-Fassung ist eine eigenständige Umsetzung: Der Gebäude- und Upgrade-Katalog ist kompakter, und Menüpunkte wie Freundeslisten oder Sprachchat gibt es nicht.

## Gestaltung

Die Oberfläche übernimmt die Sprache der Dustronauts-Steamseite: warme Orange-/Amber-Akzente auf dunklen, fast undurchsichtigen Instrumentenflächen, abgeschnittene Ecken, eine klare Display-/Text-Hierarchie (Barlow Condensed / Barlow, lokal gebündelt in `src/dust/fonts/`) und eine einzige Akzentfarbe für Aktion und Fokus. Die HUD-Elemente liegen direkt über der 3D-Welt, Menüs und Terminals nutzen dunkle Konsolenflächen mit Cyan nur als zweite Signalfarbe. Keine Emojis, keine dekorativen Gradients, kein Glow, kein Glas; alle Zustände (Hover, Fokus, Aktiv, Deaktiviert, Leer, Gesperrt, Erfolg) sind gestaltet.

## Technik

- Three.js (WebGL2) + TypeScript + Vite, ohne Backend; Spielstände und Einstellungen liegen im Browser.
- `src/dust/`: Spiel (`game.ts`), Oberfläche (`ui.ts`, `style.css` als Layoutbasis, `theme.css` als Dustronauts-Theme), 3D-Welt (`scene.ts`, `terrain.ts`, `models.ts`), Daten und Balance (`data.ts`), Weltlayout (`layout.ts`), Speicherung (`save.ts`, Version 2 mit v1-Migration), Audio (`audio.ts`), Planetenkugel (`globe.ts`), Icons (`icons.ts`), Staubmaske und Hexagonraster (`mask.ts`).
- **Terrain-Shader**: 512×512-Staubmaske über 384 m, weiche Mischung der fünf Regionspaletten, Risse, Rippel, Staubverwehungen, Hexagonraster mit Markierung erledigter Hexagone und cyanfarbene Regionsgrenzen.
- **Texturen**: Alle 3D-Materialien nutzen prozedurale Canvas-Texturen mit Bump-Map (Lackplatten mit Fugen, Nieten, Kratzern und Schmutz; gebürstetes Metall; Beton; Gummi; Solar; Warnstreifen; Landepad; Fahrzeug- und Anzugplatten).
- `index.html` ist das 3D-Spiel. Die früheren Fassungen bleiben als `index-2d.html` und `index-3d.html` erreichbar.

## Lokal starten

```sh
npm install
npm run dev      # Vite auf http://127.0.0.1:5173
npm run build    # Typprüfung + Produktionsbuild nach dist/
npm run preview  # gebauten Stand lokal ansehen
```

Der Build ist relativ verlinkt (`base: './'`) und läuft damit direkt auf GitHub Pages unter `/VSW/`.
