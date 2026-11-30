# emTrace® Coaching — Übergabe & Anleitung

Statische Website ohne Build-Schritt. Einfach den Ordnerinhalt auf einen Webserver laden.

Die Seiten sind im Editorial-Stil aufgebaut: große klare Headlines, nummerierte Kapitel (01/02/03), Frameworks, ehrliche Einordnungen „Für wen / für wen nicht“, strukturierte Fallbeispiele (Start → Gemacht → Verändert) und namensbasierte Testimonial-Karten. Persönliche Daten und Calendly-Link sind bereits real eingetragen.

```
index.html · methode.html · ueber-mich.html · erfahrungen.html
kontakt.html · termin.html · impressum.html · datenschutz.html
nutzungsbedingungen.html · 404.html · robots.txt
assets/style.css · assets/site.js · assets/favicon.svg
```

---

## 1. Wichtig: Alle zentralen Einstellungen stehen in `assets/site.js`

Oben in der Datei befindet sich das Objekt `SITE`. **Nur dort ändern** – die Werte erscheinen automatisch auf allen Seiten (Logo, Footer, Kontakt, Widget, Seitentitel).

```js
var SITE = {
  name:    "Ekkehard Plinski",
  email:   "ep@selbstbewusst-coaching.de",
  phone:   "+49 179 7728930",
  city:    "Magstadt",
  address: "Warmbronner Str. 16, 71106 Magstadt",

  calendly:      "https://calendly.com/oleksiizotov06",
  calendlyEvent: "https://calendly.com/oleksiizotov06/30min",

  reviews: "",
  video:   "",

  requireConsent: false,
  hideGdprBanner: true
};
```

| Feld | Bedeutung |
|---|---|
| `name` | Name im Logo, Footer, Impressum, Seitentiteln |
| `email` / `phone` | Kontaktdaten + automatisch gesetzte `mailto:` / `tel:` Links |
| `city` / `address` | Ort und Anschrift |
| `calendly` | Profil-Link (alle Termintypen) – als Fallback und für Pop-ups |
| `calendlyEvent` | **Link zum konkreten Termintyp** – wird für den eingebetteten Kalender bevorzugt |
| `reviews` | Link zum Google-/Bewertungsprofil. Leer = Button deaktiviert |
| `video` | z. B. `assets/intro.mp4`. Leer = Platzhalter mit Play-Button |
| `requireConsent` | `false` = Kalender lädt automatisch. `true` = erst nach Klick auf „Kalender laden“ |
| `hideGdprBanner` | `true` = Calendly-eigener Banner ausgeblendet (siehe Datenschutz) |

---

## 1a. Verbindliche Design-Tokens

Es werden ausschließlich die vorgegebenen Werte verwendet – keine eigenen Zwischentöne:

```css
:root {
  --rot: #A83A4A;
  --blau: #3F6E9E;
  --gruen: #5A8064;
  --gelb: #E2AE2F;
  --navy: #1F2E44;
  --gold: #B8A369;
  --text: #222222;
  --slate: #5F6B7C;
  --grid: #D8DCE2;
  --cream: #F7F5EF;
}
```

Schrift: **Red Hat Display** in Regular (400), Medium (500) und Bold (700), eingebunden über Google Fonts in allen HTML-Köpfen. Die Calendly-Farben in `assets/site.js` sind ebenfalls an diese Palette angepasst (`F7F5EF` / `222222` / `1F2E44`).

Kontrastregeln:
- Auf Gelb immer dunkler Text (Navy).
- Gelb nie als Schriftfarbe auf Weiß.
- Auf Grün ist weißer Text nur bei großer oder fetter Schrift gut lesbar.

---

## 2. Calendly — was jetzt passiert

Gefundener Termintyp im Konto **oleksiizotov06**:

- **30 Minute Meeting** → `https://calendly.com/oleksiizotov06/30min`
- Zeitzone wird von Calendly erkannt (Europe/Berlin), freie Tage werden angezeigt.

Es wird **kein API-Token** benötigt. Die Integration läuft über das offizielle Embed-Skript.

Ablauf:

1. Alle „Termin vereinbaren“-Buttons führen auf die interne Seite `termin.html`.
2. Dort wird der Kalender **automatisch geladen**, sobald er in die Nähe des sichtbaren Bereichs kommt (IntersectionObserver) – kein zusätzlicher Klick mehr nötig.
3. Eingebettet wird `calendlyEvent` (der 30-Minuten-Termin), nicht nur das Profil. Dadurch sieht man sofort freie Zeiten statt einer Liste.
4. Zusätzlich gibt es auf `kontakt.html` einen Button „Kalender als Pop-up öffnen“ (`data-calendly-popup`).
5. Falls Calendly blockiert oder nicht erreichbar ist, erscheint automatisch ein Fallback mit Direktlink und E-Mail-Adresse.

> Die Farbparameter in der URL (`background_color`, `text_color`, `primary_color`) werden je nach Calendly-Tarif übernommen oder ignoriert. Falls die Farben nicht greifen, bleibt der Kalender trotzdem funktionsfähig – er erscheint dann in Calendly-Standardfarben.

**Bitte in Calendly prüfen:**

- *Availability → Calendar settings*: Google/Outlook-Kalender verbunden, „Check for conflicts“ aktiv.
- *Check for conflicts* und Zielkalender gesetzt → neue Buchungen landen automatisch im Kalender.
- Puffer, Vorlaufzeit, maximale Buchungen pro Tag und Zeitzone prüfen.
- Eine Testbuchung machen: Bestätigungs-Mail, Kalendereintrag, Verschieben/Absagen testen.

---

## 3. Fotos und Video

**Fotos:** Dateien `assets/portrait.jpg` und `assets/about.jpg` ablegen. Die `<img data-auto>`-Elemente sind bereits vorbereitet und **blenden sich automatisch ein**, sobald die Datei existiert. Die dekorativen Platzhalter verschwinden dann.

**Video:** `assets/intro.mp4` ablegen und in `SITE.video` eintragen. Empfehlung: 60–120 Sekunden, ruhiger Raum, gutes Licht, guter Ton. Das Video wird erst nach Klick geladen.

---

## 4. Texte, die noch ersetzt werden müssen

Persönliche Daten sind bereits ausgefüllt. Alle verbleibenden eckigen Klammern sind bewusst gesetzte Inhalts-Platzhalter:

- `index.html`: persönliche Kernüberzeugung von emTrace® und kurze Geschichte im „Über mich“-Block.
- `ueber-mich.html`: Geschichte, Werdegang, Qualifikationen (**nur belegbare Angaben**).
- `erfahrungen.html`: echte Rückmeldungen + `SITE.reviews` setzen.
- `methode.html`: Honorar/Format, falls nicht im Kalender ersichtlich.
- `termin.html`: `[kostenfrei oder Honorar ergänzen]`, `[online per Video / vor Ort …]`.
- `impressum.html` / `datenschutz.html` / `nutzungsbedingungen.html`: Anbieterangaben, Datum, Hosting, Steuernummer, Aufsichtsbehörde.

**Wichtig:** Coaching ist keine Psychotherapie. Keine Heilversprechen, keine erfundenen Qualifikationen. Bewertungen nur mit Einwilligung veröffentlichen.

---

## 5. Datenschutz / Recht (DE)

- Google Fonts (Red Hat Display) wird über `fonts.googleapis.com` / `fonts.gstatic.com` geladen; die Datenschutzerklärung enthält dazu einen eigenen Abschnitt. Kein Analytics, keine Marketing-Cookies.
- Calendly-Embed lädt erst auf `termin.html` (bzw. nach Klick bei `requireConsent: true`). `datenschutz.html` ist entsprechend formuliert.
- Bei `requireConsent: true` die Datenschutzerklärung nochmals prüfen (Art. 6 Abs. 1 lit. a DSGVO, § 25 TDDDG).
- Hoster in DE/EU mit AV-Vertrag (Art. 28 DSGVO) wählen; HTTPS aktivieren.
- Calendly: AV-Vertrag (DPA) und aktuelle USA-Übermittlung (Data Privacy Framework / SCC) im Account prüfen.
- Muster-Texte für Impressum/Datenschutz/Nutzungsbedingungen sind **keine Rechtsberatung** – einmal von Anwalt oder eRecht24 / IT-Recht Kanzlei prüfen lassen.
- Für kostenpflichtige Sitzungen separaten Coaching-Vertrag / AGB verwenden.

---

## 6. Vor dem Launch

- [ ] Alle Platzhalter ersetzt
- [ ] Fotos und Video abgelegt
- [ ] Testbuchung: Bestätigung + Kalendersynchronisierung + Umbuchung
- [ ] Alle Buttons und Links getestet (Desktop + Handy)
- [ ] Mobile Navigation und platzierendes Kontakt-Widget geprüft
- [ ] HTTPS, Impressum, Datenschutz erreichbar
- [ ] `robots.txt` und ggf. sitemap.xml ergänzen

---

## 7. Публикация

Локальный просмотр:

```bash
cd /Users/oleksiizotov/Downloads/site
python3 -m http.server 8123
# http://localhost:8123
```

Репозиторий: `https://github.com/Zont1k/emtrace-coaching`
GitHub Pages включён из ветки `main`, корень репозитория.

Архив для Netlify Drop / загрузки на хостинг: `~/Downloads/emtrace-coaching-site.zip`.

**Важно:** в аккаунте GitHub уже настроен кастомный домен `zont1k.cc`, поэтому адрес проекта — `https://zont1k.cc/emtrace-coaching/`. Сейчас домен `zont1k.cc` не резолвится в публичном DNS. У registrator'а нужно добавить:

```text
CNAME  zont1k.cc  -> zont1k.github.io
CNAME  www        -> zont1k.github.io
```

После этого страница откроется по адресу выше, и там можно включить HTTPS в настройках GitHub Pages.

---

## Кратко по-русски

Главное улучшение: подключена **прямая ссылка на событие Calendly** `.../30min` вместо профильной ссылки, поэтому виджит сразу показывает свободные слоты, а не список событий. Календарь загружается автоматически при переходе на страницу `termin.html` (раньше требовался дополнительный клик «Kalender laden»). Если Calendly недоступен — показывается запасной вариант со ссылкой и почтой.

Все персональные данные (имя, почта, телефон, адрес, ссылки) уже заполнены и задаются **в одном месте** — в файле `assets/site.js` в объекте `SITE`. Дизайн переделан под референсы: сильный редакционный стиль, пронумерованные главы, frameworks, честные секции «für wen / für wen nicht», кейсы и именные отзывы. Цвета и шрифт заменены на точные значения Ekki: Red Hat Display (400/500/700) и заданная палитра, включая Calendly и favicon. Фотографии `portrait.jpg` и `about.jpg` просто кладутся в папку `assets/` и появляются сами. Осталось заменить тексты в квадратных скобках и проверить юридические страницы.
