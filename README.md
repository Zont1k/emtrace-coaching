# emTrace® Coaching — Übergabe

Statische Website ohne Build-Schritt. Den Ordnerinhalt unverändert auf einen Webserver oder auf GitHub Pages legen.

Die Seite ist bewusst ruhig und reduziert: keine Logo-Ikone, keine Gold-Unterstreichungen, keine doppelten Inhalte auf der Startseite. In der Kopfzeile steht nur der Name `Ekkehard Plinski`. Es gibt zwei Angebote: das einzelne Gespräch persönlich oder online und den Workshop. Alle Seiten sind mit Red Hat Display (400 / 500 / 700) und der fest vorgegebenen Palette umgesetzt und vollständig für Mobilgeräte ausgelegt.

## Dateien

```text
index.html
methode.html
ueber-mich.html
workshop.html
erfahrungen.html
kontakt.html
termin.html
impressum.html
datenschutz.html
nutzungsbedingungen.html
404.html
robots.txt
assets/style.css
assets/site.js
assets/portrait.jpg
assets/about.jpg
assets/workshop-1.jpg
assets/workshop-2.jpg
assets/workshop-3.jpg
```

Ein Generator wird nicht im Projekt gespeichert. Die HTML-Dateien sind fertig und können direkt bearbeitet werden.

## Zentrale Einstellungen

Alle persönlichen Werte stehen nur in `assets/site.js` im Objekt `SITE`:

```js
var SITE = {
  name: "Ekkehard Plinski",
  email: "ep@selbstbewusst-coaching.de",
  phone: "+49 179 7728930",
  city: "Magstadt",
  address: "Warmbronner Str. 16, 71106 Magstadt",
  calendly: "https://calendly.com/oleksiizotov06",
  calendlyEvent: "https://calendly.com/oleksiizotov06/30min",
  reviews: "",
  video: "",
  requireConsent: false,
  hideGdprBanner: true
};
```

| Feld | Bedeutung |
|---|---|
| `name` | Name in Kopfzeile, Footer, Widget und Impressum |
| `email` / `phone` | Kontaktlinks, automatisch als `mailto:` und `tel:` gesetzt |
| `city` / `address` | Ort und Anschrift |
| `calendly` | Profil-Link als Fallback und für Pop-ups |
| `calendlyEvent` | Konkreter 30-Minuten-Termin für den eingebetteten Kalender |
| `reviews` | Optionaler Link auf ein Bewertungsprofil; auf `erfahrungen.html` gibt es dafür keinen Button mehr |
| `video` | Pfad zum Video; leer = Platzhalter mit Play-Button auf `ueber-mich.html` |
| `requireConsent` | `false` = Kalender lädt automatisch; `true` = erst nach Klick |
| `hideGdprBanner` | `true` = Calendly-eigener Banner wird ausgeblendet |

Es gibt keine Kommentare in HTML, CSS oder JavaScript. Neue Inhalte bitte im gleichen Stil ergänzen.

## Designregeln

Feste Tokens in `assets/style.css`:

```css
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
```

Zusätzlich wird nur `Weiß` als Flächen- und Textfarbe verwendet. Es gibt keine Zwischentöne, keine `rgba()`-Farben und keine neuen Hex-Werte. Die Breite liegt bei `--max:1240px`, damit die Seite auch bei 75 % Zoom noch genug Luft hat.

- Auf Gelb steht immer Navy-Text.
- Gelb wird nie als Schriftfarbe auf Weiß verwendet.
- Weiß auf Grün nur bei großer oder fetter Schrift.
- Keine Unterstreichungen, kein Gold-Underline, kein `text-decoration: underline`.
- Keine Logo-Ikone und kein Favicon-Link.

## Brandbook

Eine druckbare Übersicht mit allen Farben, Schriftschnitten und Kontrastregeln liegt unter `~/Downloads/emTrace-Brandbook.pdf`.

## Seiten und Inhalte

`index.html` bleibt die Hauptseite und wiederholt keine Unterseiten. Sie ist jetzt klar in kurze, eigenständige Blöcke gegliedert: Einstieg, «Kennst du das?», «Drei Zustände. Ein Muster.», Selbstcheck, «Worum es geht», «Heute und danach», «Für wen das ist – und für wen nicht» und ein Termin-Button.

Der Selbstcheck ist bewusst einfach: drei Buttons, keine Anmeldung, keine Speicherung. Nach einem Klick erscheint ein Platzhalter mit Ekis Vermutung. Die Antworttexte kommen später in `index.html` und der Button-Text bei Bedarf ebenfalls dort.

| Seite | Was noch ersetzt werden muss |
|---|---|
| `index.html` | Antworten des Selbstcheck, echte Sätze in den Diagnose-Karten |
| `methode.html` | Ablauf, Haltung, FAQ-Antworten, Honorar, Dauer, Format |
| `ueber-mich.html` | Geschichte, Werdegang, Qualifikationen, Video |
| `workshop.html` | Thema, Dauer, Gruppengröße, Ort, Kosten, Termine und Freigaben für die Bilder |
| `erfahrungen.html` | Freigegebene Stimmen und zwei Fallbeispiele; optional `SITE.reviews` |
| `kontakt.html` | Antwortzeit, Erreichbarkeit, konkrete Hinweise |
| `termin.html` | Kosten, Format, Absagefrist |
| `impressum.html` | Alle Angaben in runden Klammern |
| `datenschutz.html` | Hosting, Rechtsgrundlagen, Google Fonts, Calendly, Datum |
| `nutzungsbedingungen.html` | Geltungsbereich, Kosten, Fristen, Datum |

Die Platzhalter in Klammern sind absichtlich gesetzt. Sie stehen dort, wo echte Angaben fehlen und nicht erfunden werden dürfen. Die Formulierungen in den normalen Seiten sind bewusst gesprochen: «Hier schreibe ich …», «An dieser Stelle erzähle ich …».

Rechtstexte sind Vorlagen und keine Rechtsberatung. Vor Veröffentlichung einmal von einer qualifizierten Stelle prüfen lassen.

## Fotos und Video

- Die zwei Porträts liegen bereits als `assets/portrait.jpg` und `assets/about.jpg` vor und werden auf der Startseite und auf `ueber-mich.html` gezeigt.
- Die drei Workshop-Bilder liegen als `assets/workshop-1.jpg`, `assets/workshop-2.jpg` und `assets/workshop-3.jpg` vor und erscheinen in der Galerie auf `workshop.html`.
- Alle Bilder sind auf maximal 1600 Pixel verkleinert und auf `draggable="false"`, `user-select:none` sowie unterdrücktes Kontextmenü/Dragstart gesetzt. Das verhindert versehentliches Ziehen oder Rechtsklick-Kopieren; einen entschlossenen Download über Netzwerk oder DevTools kann keine reine Website verhindern.
- Für das Video `assets/intro.mp4` ablegen und den Pfad in `SITE.video` eintragen. Ohne Eintrag bleibt der Play-Platzhalter sichtbar.
- Keine Bildrechte vergessen: nur freigegebene Fotos verwenden.

## Calendly

Verwendet wird der Termintyp `30 Minute Meeting`:

```text
https://calendly.com/oleksiizotov06/30min
```

- `termin.html` lädt den Kalender automatisch, sobald er in die Nähe des sichtbaren Bereichs kommt. Die eigene Kopfzeile über dem Kalender ist entfernt; es gibt nur noch das Panel von Calendly selbst.
- Während des Ladens steht eine klare Ladeanzeige. Sie verschwindet erst, wenn der iframe wirklich geladen ist. Das offizielle Ereignis `calendly.page_height` passt die Höhe an den Inhalt an, sodass der Kalender nicht zusätzlich innerlich scrollen muss.
- Die Farben werden über die URL an die Website-Palette angepasst: `F7F5EF`, `222222`, `1F2E44`. Je nach Calendly-Tarif können sie ignoriert werden.
- Auf `kontakt.html` öffnet ein Button den Kalender als Pop-up; während des Ladens steht dort «Kalender wird geladen …».
- Falls Calendly nach 12 Sekunden nicht lädt oder blockiert ist, erscheint ein Fallback mit Direktlink, E-Mail-Adresse und Telefonnummer. Dort gibt es «Erneut versuchen»; zusätzlich prüft die Seite den Kalender alle 30 Sekunden erneut und stoppt diese Prüfungen nach erfolgreichem Laden.
- Die drei Schritte unter dem Kalender sind zentriert und folgen ausschließlich den offiziellen Calendly-Nachrichten: `calendly.event_type_viewed` → Schritt 1, `calendly.date_and_time_selected` → Schritt 2, `calendly.event_scheduled` → Schritt 3. Ein bloßer Klick auf einen Tag schaltet also nicht vor; erst Tag und Uhrzeit zusammen tun das.
- In Calendly prüfen: verbundener Zielkalender, Konfliktprüfung, Puffer, Vorlauf, Timezone Europe/Berlin und eine Testbuchung.

## Bewertungen und Abstände

- Auf `erfahrungen.html` steht statt des Buttons eine ruhige Karussell-Steuerung: links/rechts Pfeile, Punkte, Tastaturpfeile und Wischen auf dem Handy. Auf dem Desktop sind zwei Bewertungen sichtbar, auf dem Handy eine.
- Das Karussell läuft endlos in beide Richtungen. Dafür liegen vor und hinter den echten Karten Kopien; nach dem Überlauf springt die Ansicht unbemerkt zur entsprechenden echten Karte. Die Pfeile sind nie deaktiviert.
- Alle Sektionen nutzen denselben Wert `--sec-y`: `clamp(60px,6vw,80px)`. Es gibt keine Sonderabstände zwischen einzelnen Abschnitten.
- Die platzierte Kontakt-Schaltfläche wechselt über jeder dunklen Fläche – auch über der blauen CTA-Sektion und dem Footer – auf Creme mit Navy-Text. Im Footer verwenden Link-Hover Gelb auf Navy, damit nichts mit dem Hintergrund verschmilzt.
- Name und Navigation in der Kopfzeile liegen auf einer gemeinsamen Mittellinie; die Mobile-Navigation und der Footer bleiben ohne horizontales Überlaufen.

## Lokal ansehen

```bash
cd /Users/oleksiizotov/Downloads/site
python3 -m http.server 8123
```

Danach `http://localhost:8123` öffnen.

## Veröffentlichen

Repository: `https://github.com/Zont1k/emtrace-coaching`

GitHub Pages ist aus `main` im Wurzelverzeichnis aktiviert. Ein Archiv für andere Hosts liegt unter `~/Downloads/emtrace-coaching-site.zip`.

Für die custom domain beim Registrar eintragen:

```text
CNAME  zont1k.cc  -> zont1k.github.io
CNAME  www        -> zont1k.github.io
```

Aktuell löst `zont1k.cc` öffentlich nicht auf. Ohne DNS-Eintrag funktioniert nur die lokale Vorschau oder ein anderer Hoster. Nach dem DNS-Eintrag HTTPS in den GitHub-Pages-Einstellungen aktivieren.

## Vor dem Launch

- Alle Platzhalter ersetzt
- Fotos und Video abgelegt
- Testbuchung mit Bestätigungs-Mail und Kalendersynchronisierung
- Alle Links und Buttons auf Desktop und Handy geprüft
- Mobile Navigation und Kontakt-Widget geprüft
- Impressum und Datenschutz erreichbar
- HTTPS aktiv
- Rechtstexte geprüft

## Кратко по-русски

Главная страница только про главное и не повторяет метод, биографию, опыт и контакты. Логотип-иконки, золотых и любых других подчёркиваний нет; в шапке только имя `Ekkehard Plinski`. Есть два формата: личная встреча онлайн или лично и отдельная страница `workshop.html` с описанием, Ablauf и тремя фото воркшопа. Две реальные фотографии Эки уже лежат в `assets/portrait.jpg` и `assets/about.jpg`, три фото воркшопа — в `assets/workshop-1.jpg`, `assets/workshop-2.jpg`, `assets/workshop-3.jpg`; картинки уменьшены до 1600 px, защищены от перетаскивания и контекстного меню, но полностью запретить скачивание статикой невозможно. Тексты-заглушки написаны в разговорном стиле, а недостающие юридические значения прямо обозначены в скобках. Карусель отзывов бесконечная в обе стороны: по 2 карточке на десктопе и по 1 на телефоне, стрелки никогда не отключаются. Шаги под календарём идут строго по официальным сообщениям Calendly: `event_type_viewed` → 1, `date_and_time_selected` → 2, `event_scheduled` → 3; высота берётся из `page_height`. Если календарь не грузится за 12 секунд, показываются отказ, реальные e-mail и телефон, прямая ссылка и кнопка повтора; дальнейшие проверки идут каждые 30 секунд и останавливаются после успешной загрузки. Ширина `--max:1240px` оставляет достаточно воздуха при 75% zoom. Все персональные данные собраны в одном месте — `assets/site.js`.
