# Egon Wellecommen — fotografieportfolio

Dit is een volledig statische website (HTML, CSS en JavaScript). Er is geen build-stap of server nodig.

## Op GitHub Pages plaatsen

1. Pak de ZIP uit.
2. Open de uitgepakte map en upload alle bestanden en mappen **in die map** naar de hoofdmap van jouw bestaande GitHub Pages-repository (dus niet de bovenliggende map zelf).
3. Vervang de oude bestanden. Oude foto's staan niet meer los in `img/`; verwijder eventueel de oude, ongebruikte bestanden nadat je een back-up hebt gemaakt.
4. Via Settings → Pages moet de publicatiebron verwijzen naar de hoofdmap van de juiste branch (meestal `main`). De website opent via je bestaande GitHub Pages-adres.

Open lokaal `index.html` om hem direct te bekijken. Alle links en galerijfoto's werken ook lokaal. De site gebruikt relatieve links en lokale lettertypes.

## Mappenstructuur

- `index.html` — Home
- `gallery.html` — My Gallery
- `about.html` — About me
- `contact.html` — Contact
- `css/` — opmaak en responsive regels
- `js/script.js` — contactformulier en jaartal
- `js/gallery.js` — filters, masonry-grid en lightbox
- `js/gallery-data.js` — de collecties en fotolijsten (hier voeg je foto's en albums toe)
- `img/home/` — centrale portretfoto en home-mozaïek
- `img/about/` — foto's voor het intro en About me
- `img/gallery/nature/` — Dolomites, Iceland, Botanical details
- `img/gallery/animals/` — dierencollecties
- `img/gallery/architecture/` — beschikbare architectuurbeelden uit de originele collectie
- `img/archive/` — oude schilderijen, handtekening en Instagram-afbeelding; worden niet in de galerij getoond
- `fonts/` — lokaal geladen, vrij gelicentieerde lettertypes

De galerij toont een beperkte voorlopige selectie: Nature 3 collecties (14 foto's), Animals 4 collecties (20 foto's) en Architecture 2 collecties (7 foto's). Alle originele foto's zijn bewaard. De volledige fotolijst van de eerste versie staat in `img/archive/gallery-data-full.json`, zodat je later gemakkelijk foto's kunt terugzetten in `js/gallery-data.js`. Enkele relevante foto's komen ook terug in Architecture. De oorspronkelijke Nature-locaties zijn behouden; er waren geen als Noorwegen gelabelde foto's in de aangeleverde site.

## Tekst aanpassen

De introducties op Home en About me zijn voorbeeldteksten in het Engels. Zoek in de respectievelijke HTML naar de commentaar `EDIT`. De contactgegevens zijn overgenomen uit de oude site.

## Foto's en reizen toevoegen

1. Maak voor een nieuwe reis bijvoorbeeld `img/gallery/nature/norway/`.
2. Zet je foto's in die map.
3. Open `js/gallery-data.js`. Voeg onder de juiste categorie een collectieobject toe zoals hieronder. Gebruik een unieke slug (zonder spaties), een titel en de fotolijst. De velden width en height zijn de afmetingen van de foto in pixels; ze bepalen de tegelverhouding. Optioneel kan `"shape": "wide"` of `"shape": "square"` de uitsnede van de tegel wijzigen. In de lightbox wordt altijd de volledige foto getoond.

```js
{
  "title": "Norway",
  "slug": "norway",
  "note": "",
  "photos": [
    {
      "src": "img/gallery/nature/norway/photo-01.jpg",
      "width": 1500,
      "height": 1000,
      "alt": "A mountain landscape in Norway"
    }
  ]
}
```

Let op de komma tussen collectieobjecten. De fotobestanden en paden zijn hoofdlettergevoelig op GitHub Pages. De site kan nieuwe bestanden niet automatisch ontdekken: voeg ieder nieuw bestand toe aan de fotolijst.

## Contactformulier

Het formulier valideert de velden en opent een e-mailconcept in de standaard mailapp van de bezoeker. De bezoeker verstuurt dat zelf. Zo werkt de statische website zonder externe formulierenservice. Een rechtstreekse e-mail- en Instagramlink zijn ook aanwezig.

## Opmaak

De kleuren staan bovenaan in `css/style.css` bij `:root`. De mozaïektegels op Home worden geplaatst door de klassen `.tile-01` enzovoort. Afbeeldingen daar blijven licht en zwart-wit tot je erover hovert; de centrale portretfoto blijft in kleur. De kleine land- of onderwerptegel verschijnt automatisch als eerste item in elk album.
