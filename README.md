# Venus Sweepers

3D-Browser-Spiel mit der Oberfläche und dem Aufbau der **Dustronauts**-Steamseite und der Saugmechanik von **Moon Sweepers** und **Dustronauts**: Auf einer zusammenhängenden Venus-Oberfläche aus fünf aneinanderliegenden Gebieten staubige Böden sauber saugen, große Hexagone leerräumen, den Tank am Sammel-Depot entleeren und als Fracht starten, mit dem Guthaben das Upgrade-Terminal, das Baumenü und die Garage ausbauen. Kein Zeitdruck, keine Gegner, kein Verlieren.

**Spielen:** https://luistico12.github.io/VSW/

## Spielschleife

1. **Saugen** – `LMT` halten und über staubigen Boden laufen; der Sauger zieht eine gerade, rechteckige Bahn mit klaren Kanten frei. Man startet mit der **Mini-Saugdüse**: einer sehr kleinen Handdüse mit etwa 1 m breiter Bahn. Upgrades erweitern sie über Pistolensauger und Rucksacksauger bis zum Schwebesauger (etwa 3 m breit). Der Tank fasst zu Beginn 40 kg.
2. **Werkzeuge** – `1` Sauger, `2` Druckluftlanze, `3` Wirbelwerfer, `4` Hammer (oder Mausrad). Druckluftlanze und Wirbelwerfer sind anfangs gesperrt und werden am Upgrade-Terminal unter „Werkzeuge“ freigeschaltet. Die Lanze bläst eine lange, enge Hochdruckbahn und braucht danach eine kurze Ladepause; der Wirbelwerfer wirft eine Bombe auf die Zielstelle und räumt einen Kreis sauber.
3. **Hexagone** – große Hexagone auf dem Boden (ca. 22 m breit) bringen eine Credit-Prämie, sobald sie ganz leergesaugt sind. Die Prämie steigt von Gebiet zu Gebiet (×1,00 bis ×2,60).
4. **Tank entleeren** – am Sammel-Depot in Atla mit `E` den Tank direkt in den Behälter (120 kg) füllen. Das Depot ist frei begehbar.
5. **Fracht starten** – ist der Behälter voll, startet `E` die Frachtkapsel und zahlt den Frachtwert in Credits aus.
6. **Bauen** – mit dem Hammer (`4`) oder `B`: `RMT` öffnet das Baumenü, `LMT` setzt Gebäude fester Größe auf sauberen, freien Boden, `RMT` bricht ab. Rohre werden mit `LMT` als Wegpunkte gesetzt und mit `RMT` abgeschlossen. Die **Garage** ist nicht vorgefertigt und wird nur im Baumenü gebaut (350 cr, einmalig); erst danach gibt es Fahrzeuge und Werkstatt-Upgrades.
7. **Ausbauen & reisen** – am Upgrade-Terminal Upgrades kaufen, in der Garage Fahrzeuge kaufen und tunen, auf der Karte (`Tab`) in jedes Gebiet anreisen oder einfach zu Fuß über die offene Grenze laufen. Der Raupenkehrer wird in der Garage für 650 cr gekauft.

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
| `1` `2` `3` `4` / Mausrad | Sauger / Druckluftlanze / Wirbelwerfer / Hammer |
| Linke Maustaste | Saugen, Druckluft, Wirbel werfen, bauen, Rohrpunkt setzen |
| Rechte Maustaste | Baumenü öffnen, Rohr abschließen, Platzierung abbrechen |
| `E` | Nutzen, Tank am Depot entleeren, Fracht starten, Garage öffnen |
| `F` | Fahrzeug ein- und aussteigen |
| `Shift` | Sprinten / Turbo im Fahrzeug |
| `Leertaste` | Springen |
| `B` | Baumenü |
| `Tab` | Karte & Crew |
| `Esc` | Pause / schließen |

Auf Smartphones und Tablets erscheinen Joystick, Saugen, Werkzeugwechsel, Bauen, Nutzen, Karte und Pause als Touch-Bedienung.

## Umfang

- **Hauptmenü** mit Szenenvorschau, drei Spielständen (lokal in `localStorage`), Crew/Handbuch, Einstellungen und Beenden.
- **HUD im Mappen-Stil**: Papier-Etiketten über der Szene mit Sol/Uhrzeit, Region, Fortschritt, Kompass mit Wegmarken, Hexagon-Sauberkeitsanzeige, Hotbar mit vier Werkzeugplätzen (gesperrte Plätze mit Schloss), Kontext-Hinweis, Tank- und Guthaben-Plakette, Tasten-Hinweisen und Toasts.
- **Sammel-Depot** mit 120-kg-Frachtbehälter, direktem Tankentleeren, Frachtwert und sichtbarem Raketenstart.
- **Upgrade-Terminal** mit sechs Kategorien (Werkzeuge, Tanks, Reinigung, Anzug, Logistik, Wirtschaft), 18 Upgrades und 50 Ausbaustufen. Darunter: Druckluftlanze, Wirbelwerfer, Überlaufventil (volle Tanks zahlen anteilig Credits), Staubmagnet (reinigt beim Laufen automatisch), Hexagon-Scanner (+15 % Hexagon-Prämie), Vibrationssieb (längere Saugbahn), Sprungdüsen, Funkverstärker (größere Stationsreichweite, mehr Automatik), Handelslizenz (+8 % Verkaufswert) und Feinsieb (+10 % Staubausbeute).
- **Baumenü** mit vier Kategorien (Basis, Roboter, Fabrik, Energie), zehn Bauteilen inklusive **Garage**, Geist-Vorschau, Platzprüfung (sauberer Boden, freie Fläche) und Rohrbau.
- **Garage** (im Baumenü gebaut) mit fünf Fahrzeugen (Raupenkehrer 650 cr, Mega-Staubwalze, Crew-Shuttle, Schwebegleiter, Springer) und Fahrzeug-Upgrades. Der Rover steht vor der Garage; ohne Garage und Fahrzeug gibt es keinen Parkplatz und keine Garage auf der Karte.
- **Karte & Crew** mit 3D-Planetenkugel, fünf offenen Gebieten, Fortschritt und Schnellreise.
- **Pause** mit Fortsetzen, Karte, Feldhandbuch, Einstellungen und Rückkehr ins Hauptmenü.
- **Einstellungen** in vier Tabs: Grafik, Audio, Spiel und Steuerung; Änderungen wirken sofort.
- **Spielstand v3**: alte Stände (v1/v2) werden übernommen; ein früher gratis enthaltener Raupenkehrer wird entfernt und mit 650 cr gutgeschrieben.

Die Einzelspieler-Fassung ist eine eigenständige Umsetzung: Der Gebäude- und Upgrade-Katalog ist kompakter, und Menüpunkte wie Freundeslisten oder Sprachchat gibt es nicht.

## Gestaltung

Die Oberfläche folgt einer gedruckten Einsatzmappe als Referenz: warmes Cremepapier, Tintenkanten, harte Versatzschatten, farbige Register-Tabs, gelbe Aktionsflächen und eine gelbe Guthaben-Plakette, dazu eine klare Display-/Text-Hierarchie (Barlow Condensed / Barlow, lokal gebündelt in `src/dust/fonts/`). Rot-Orange ist die einzige Akzentfarbe für Markierungen und Fokus. Die Detailkarte trägt ein orangefarbenes Klebeband und einen Doppelring; Buttons, Zeilen, Tabs, Toasts und HUD-Etiketten nutzen dieselbe Formensprache. Keine Emojis, keine dekorativen Gradients, kein Glow; alle Zustände (Hover, Fokus, Aktiv, Deaktiviert, Leer, Gesperrt, Erfolg) sind gestaltet.

## Technik

- Three.js (WebGL2) + TypeScript + Vite, ohne Backend; Spielstände und Einstellungen liegen im Browser.
- `src/dust/`: Spiel (`game.ts`), Oberfläche (`ui.ts`, `style.css` als Papierbasis, `theme.css` als Mappen-Theme inklusive HUD), 3D-Welt (`scene.ts`, `terrain.ts`, `models.ts`), Daten und Balance (`data.ts`), Weltlayout (`layout.ts`), Speicherung (`save.ts`, Version 3 mit v1/v2-Migration), Audio (`audio.ts`), Planetenkugel (`globe.ts`), Icons (`icons.ts`), Staubmaske und Hexagonraster (`mask.ts`).
- **Terrain-Shader**: 512×512-Staubmaske über 384 m, weiche Mischung der fünf Regionspaletten, Risse, Rippel, Staubverwehungen, Hexagonraster mit Markierung erledigter Hexagone und cyanfarbene Regionsgrenzen.
- **Texturen**: Alle 3D-Materialien nutzen prozedurale Canvas-Texturen mit Bump-Map (Lackplatten mit Fugen, Nieten, Kratzern und Schmutz; gebürstetes Metall; Beton; Gummi; Solar; Warnstreifen; Fahrzeug- und Anzugplatten).
- `index.html` ist das 3D-Spiel. Die früheren Fassungen bleiben als `index-2d.html` und `index-3d.html` erreichbar.

## Lokal starten

```sh
npm install
npm run dev      # Vite auf http://127.0.0.1:5173
npm run build    # Typprüfung + Produktionsbuild nach dist/
npm run preview  # gebauten Stand lokal ansehen
```

Der Build ist relativ verlinkt (`base: './'`) und läuft damit direkt auf GitHub Pages unter `/VSW/`.
