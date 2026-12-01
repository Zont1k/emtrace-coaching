# emTrace® Coaching — Übergabe

Statische Website ohne Build-Schritt. Den Ordnerinhalt unverändert auf einen Webserver oder auf GitHub Pages legen.

Die Seite ist bewusst ruhig und reduziert: keine Logo-Ikone, keine Gold-Unterstreichungen, keine doppelten Inhalte auf der Startseite. In der Kopfzeile steht nur der Name `Ekkehard Plinski`. Alle Seiten sind mit Red Hat Display (400 / 500 / 700) und der fest vorgegebenen Palette umgesetzt und vollständig für Mobilgeräte ausgelegt.

## Dateien

```text
index.html
methode.html
ueber-mich.html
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

Zusätzlich wird nur `Weiß` als Flächen- und Textfarbe verwendet. Es gibt keine Zwischentöne.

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
| `index.html` | Antworten des Selbstcheck, echte Sätze in den Diagnose-Karten, Foto `portrait.jpg` |
| `methode.html` | Ablauf, Haltung, FAQ-Antworten, Honorar, Dauer, Format |
| `ueber-mich.html` | Geschichte, Werdegang, Qualifikationen, Foto `about.jpg`, Video |
| `erfahrungen.html` | Freigegebene Stimmen und zwei Fallbeispiele; optional `SITE.reviews` |
| `kontakt.html` | Antwortzeit, Erreichbarkeit, konkrete Hinweise |
| `termin.html` | Kosten, Format, Absagefrist |
| `impressum.html` | Alle Angaben in runden Klammern |
| `datenschutz.html` | Hosting, Rechtsgrundlagen, Google Fonts, Calendly, Datum |
| `nutzungsbedingungen.html` | Geltungsbereich, Kosten, Fristen, Datum |

Die Platzhalter in Klammern sind absichtlich gesetzt. Sie stehen dort, wo echte Angaben fehlen und nicht erfunden werden dürfen. Die Formulierungen in den normalen Seiten sind bewusst gesprochen: «Hier schreibe ich …», «An dieser Stelle erzähle ich …».

Rechtstexte sind Vorlagen und keine Rechtsberatung. Vor Veröffentlichung einmal von einer qualifizierten Stelle prüfen lassen.

## Fotos und Video

- `assets/portrait.jpg` und `assets/about.jpg` ablegen. Die `<img data-auto>`-Elemente erscheinen automatisch; die weißen Rahmen mit `Foto / Hier Foto einfügen` verschwinden dann.
- Für das Video `assets/intro.mp4` ablegen und den Pfad in `SITE.video` eintragen. Ohne Eintrag bleibt der Play-Platzhalter sichtbar.
- Keine Bildrechte vergessen: nur freigegebene Fotos verwenden.

## Calendly

Verwendet wird der Termintyp `30 Minute Meeting`:

```text
https://calendly.com/oleksiizotov06/30min
```

- `termin.html` lädt den Kalender automatisch, sobald er in die Nähe des sichtbaren Bereichs kommt. Währenddessen bleibt eine klare Ladeanzeige stehen; sie verschwindet erst, wenn der iframe wirklich geladen ist.
- Die Farben werden über die URL an die Website-Palette angepasst: `F7F5EF`, `222222`, `1F2E44`. Je nach Calendly-Tarif können sie ignoriert werden.
- Auf `kontakt.html` öffnet ein Button den Kalender als Pop-up; während des Ladens steht dort «Kalender wird geladen …».
- Falls Calendly nach 15 Sekunden nicht lädt oder blockiert ist, erscheint ein Fallback mit Direktlink und E-Mail.
- Die drei Schritte unter dem Kalender sind zentriert. Schritt 1 leuchtet nach dem Laden blau auf, Schritt 2 bei einer Interaktion mit dem Kalender, Schritt 3 nach der Bestätigung durch Calendly. Eine exakte Verfolgung der Auswahl innerhalb des fremden iframes ist nicht möglich; die Anzeige ist eine bestmögliche Annäherung.
- In Calendly prüfen: verbundener Zielkalender, Konfliktprüfung, Puffer, Vorlauf, Timezone Europe/Berlin und eine Testbuchung.

## Bewertungen und Abstände

- Auf `erfahrungen.html` steht statt des Buttons eine ruhige Karussell-Steuerung: links/rechts Pfeile, Punkte, Tastaturpfeile und Wischen auf dem Handy. Auf dem Desktop sind zwei Bewertungen sichtbar, auf dem Handy eine.
- Alle Sektionen nutzen denselben Wert `--sec-y`: `clamp(60px,6vw,80px)`. Es gibt keine Sonderabstände zwischen einzelnen Abschnitten.
- Die platzierte Kontakt-Schaltfläche wechselt über dem dunklen Footer automatisch auf Creme mit Navy-Text und bleibt dadurch sichtbar.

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

Главная страница теперь только про главную информацию и не повторяет разделы про метод, биографию, опыт и контакты. Логотип-иконка, золотые подчёркивания и любые подчёркивания убраны. В шапке только имя. Фото — белые рамки с надписью `Foto / Hier Foto einfügen`; файлы просто кладутся в `assets/`. Тексты-заглушки написаны в разговорном стиле. В юридических страницах все недостающие значения прямо обозначены в скобках. Calendly встроен на `termin.html` и автоматически подгружается; все личные данные задаются в одном месте — `assets/site.js`.
