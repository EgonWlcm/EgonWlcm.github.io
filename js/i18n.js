'use strict';
(() => {
  const DUTCH = {
  "Home": "Home",
  "My Gallery": "Mijn galerij",
  "About me": "Over mij",
  "Contact": "Contact",
  "Photography portfolio": "Fotografieportfolio",
  "Discover my portfolio": "Ontdek mijn portfolio",
  "Welcome to my portfolio": "Welkom op mijn portfolio",
  "I'm Egon Wellecommen. Photography is one of my main interests, with a particular focus on nature, wildlife and architecture. I also love travelling, exploring new places and capturing the moments and surroundings I encounter along the way.": "Ik ben Egon Wellecommen. Fotografie is een van mijn grootste interesses, met een bijzondere aandacht voor natuur, wilde dieren en architectuur. Ik reis ook graag, ontdek graag nieuwe plekken en leg onderweg de momenten en omgevingen vast die ik tegenkom.",
  "This website brings together a selection of my favourite photographs, taken during my travels and in everyday surroundings. It is a growing collection of my work, reflecting my interests and development as a photographer.": "Op deze website vind je een selectie van mijn favoriete foto's, gemaakt tijdens mijn reizen en in mijn dagelijkse omgeving. Het is een groeiende verzameling van mijn werk die mijn interesses en ontwikkeling als fotograaf weerspiegelt.",
  "More about me": "Meer over mij",
  "Selected work": "Selectie van mijn werk",
  "View my gallery": "Bekijk mijn galerij",
  "Nature": "Natuur",
  "Animals": "Dieren",
  "Architecture": "Architectuur",
  "Explore": "Ontdek",
  "A little about me": "Even iets over mij",
  "My name is Egon Wellecommen. I have a strong interest in photography, travelling and digital art. I hold a degree in Digital Arts, which has given me a broader understanding of visual design, composition and colour.": "Mijn naam is Egon Wellecommen. Ik heb een grote interesse in fotografie, reizen en digitale kunst. Ik behaalde een diploma Digital Arts, waardoor ik een bredere kijk heb ontwikkeld op visueel ontwerp, compositie en kleur.",
  "I enjoy exploring new destinations and discovering places that are different from my everyday surroundings. Photography has become an important part of my travels and a way to document my experiences.": "Ik ontdek graag nieuwe bestemmingen en plekken die verschillen van mijn dagelijkse omgeving. Fotografie is een belangrijk onderdeel van mijn reizen geworden en biedt me de mogelijkheid om mijn ervaringen vast te leggen.",
  "Explore my gallery": "Ontdek mijn galerij",
  "My photography": "Mijn fotografie",
  "My main interests are nature, wildlife and architecture. I enjoy the variety these subjects offer, from mountain landscapes and impressive buildings to the smaller details found in nature.": "Mijn grootste interesses zijn natuur, wilde dieren en architectuur. Vooral de afwisseling tussen deze onderwerpen spreekt mij aan: van berglandschappen en indrukwekkende gebouwen tot de kleine details in de natuur.",
  "Some of the destinations featured in my portfolio include Iceland and the Italian Dolomites. I look forward to exploring more destinations and expanding my collection of photographs.": "IJsland en de Italiaanse Dolomieten zijn enkele van de bestemmingen die je in mijn portfolio terugvindt. Ik kijk ernaar uit om nieuwe bestemmingen te ontdekken en mijn fotocollectie verder uit te breiden.",
  "I continue to develop my photography skills by experimenting with different compositions, perspectives, lighting conditions and editing techniques.": "Ik blijf mijn fotografievaardigheden verder ontwikkelen door te experimenteren met verschillende composities, perspectieven, lichtomstandigheden en bewerkingstechnieken.",
  "A few facts about me": "Enkele weetjes over mij",
  "Based in": "Woonachtig in",
  "Belgium": "België",
  "Background": "Opleiding",
  "Digital Arts": "Digital Arts",
  "Camera": "Camera",
  "Canon EOS R7": "Canon EOS R7",
  "Photographed in": "Gefotografeerd in",
  "Iceland and the Italian Dolomites": "IJsland en de Italiaanse Dolomieten",
  "Travel interests": "Reisbestemmingen",
  "Canada and Japan": "Canada en Japan",
  "Upcoming trip": "Geplande reis",
  "Kyrgyzstan": "Kirgizië",
  "Get in touch": "Neem contact op",
  "If you have any questions about my photography, are interested in working together or would like more information, feel free to contact me.": "Heb je vragen over mijn fotografie, interesse in een samenwerking of wil je graag meer informatie? Neem gerust contact met me op.",
  "Email": "E-mail",
  "Instagram": "Instagram",
  "Your name": "Je naam",
  "Email address": "E-mailadres",
  "Your message": "Je bericht",
  "Name": "Naam",
  "you@example.com": "naam@voorbeeld.be",
  "Send via email": "Verstuur via e-mail",
  "Your email app will open with your message ready to send.": "Je e-mailprogramma opent met je bericht, dat je vervolgens zelf kunt versturen.",
  "Please use the email link if JavaScript is disabled.": "Gebruik de e-maillink als JavaScript is uitgeschakeld.",
  "Please enable JavaScript to explore the gallery.": "Schakel JavaScript in om de galerij te bekijken.",
  "New photographs are coming soon.": "Binnenkort volgen er nieuwe foto's.",
  "Instagram ↗": "Instagram ↗",
  "Back to top ↑": "Naar boven ↑",
  "Main navigation": "Hoofdnavigatie",
  "Website language": "Taal van de website",
  "Photography categories": "Fotografiecategorieën",
  "Full-size photograph": "Foto op volledig formaat",
  "Close photograph": "Foto sluiten",
  "Previous photograph": "Vorige foto",
  "Next photograph": "Volgende foto",
  "Waterfall in Iceland": "Waterval in IJsland",
  "Red panda": "Rode panda",
  "Buildings in the mountains": "Gebouwen in de bergen",
  "Lake at sunset": "Meer bij zonsondergang",
  "Mountain clouds": "Wolken boven de bergen",
  "Blue butterfly": "Blauwe vlinder",
  "Icelandic crater": "IJslandse krater",
  "Big cat": "Grote katachtige",
  "Dolomites mountain landscape": "Berglandschap in de Dolomieten",
  "Church in the valley": "Kerk in de vallei",
  "Red panda among branches": "Rode panda tussen de takken",
  "Mountain lake in the Dolomites": "Bergmeer in de Dolomieten",
  "Orangutan": "Orang-oetan",
  "Egon Wellecommen in the mountains": "Egon Wellecommen in de bergen",
  "Icelandic landscape": "IJslands landschap",
  "Young birds": "Jonge vogels",
  "A quiet moment looking out over the Dolomites": "Uitzicht over de Dolomieten",
  "Red panda in foliage": "Rode panda tussen het groen",
  "Church in a mountain valley": "Kerk in een bergvallei",
  "Portrait of Egon Wellecommen in the Dolomites": "Portret van Egon Wellecommen in de Dolomieten",
  "Light and shadow across the mountains": "Licht en schaduw in de bergen",
  "Pink blossoms against a blue sky": "Roze bloesems tegen een blauwe hemel",
  "Photography portfolio of Egon Wellecommen — nature, animals and architecture.": "Fotografieportfolio van Egon Wellecommen — natuur, dieren en architectuur.",
  "Egon Wellecommen — Photography": "Egon Wellecommen — Fotografie",
  "My Gallery | Egon Wellecommen — Photography": "Mijn galerij | Egon Wellecommen — Fotografie",
  "About me | Egon Wellecommen — Photography": "Over mij | Egon Wellecommen — Fotografie",
  "Contact | Egon Wellecommen — Photography": "Contact | Egon Wellecommen — Fotografie",
  "Dolomites": "Dolomieten",
  "Iceland": "IJsland",
  "French Alps": "Franse Alpen",
  "Primates": "Primaten",
  "Big cats": "Grote katachtigen",
  "Red pandas": "Rode panda's",
  "Other wildlife": "Andere wilde dieren",
  "Prague": "Praag",
  "Norway": "Noorwegen",
  "Botanical details": "Botanische details",
  "Built into the landscape": "Gebouwen in het landschap",
  "Architectural details": "Architecturale details",
  "Bears": "Beren",
  "Birds": "Vogels",
  "Sloths": "Luiaards",
  "Reptiles & butterflies": "Reptielen en vlinders",
  "Other mammals": "Andere zoogdieren",
  "Italy": "Italië",
  "France": "Frankrijk",
  "Japan": "Japan",
  "Canada": "Canada",
  "Scotland": "Schotland",
  "Switzerland": "Zwitserland",
  "Austria": "Oostenrijk",
  "Germany": "Duitsland",
  "Spain": "Spanje",
  "United Kingdom": "Verenigd Koninkrijk",
  "Netherlands": "Nederland",
  "Landscape": "Landschap",
  "Landscapes": "Landschappen",
  "Wildlife": "Wilde dieren"
};
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  const extra = new Map();
  const pageTitle = document.title;
  let language = 'en';

  // An optional titleNl, noteNl or altNl in gallery-data.js can translate
  // any new collection or custom description without changing this script.
  if (typeof GALLERY !== 'undefined') {
    for (const collections of Object.values(GALLERY)) {
      for (const collection of collections) {
        if (collection.titleNl) extra.set(collection.title, collection.titleNl);
        if (collection.note && collection.noteNl) extra.set(collection.note, collection.noteNl);
        for (const photo of collection.photos || []) {
          if (photo.alt && photo.altNl) extra.set(photo.alt, photo.altNl);
        }
      }
    }
  }

  function dutch(text) {
    if (extra.has(text)) return extra.get(text);
    if (Object.prototype.hasOwnProperty.call(DUTCH, text)) return DUTCH[text];

    // The existing gallery script generates these labels dynamically.
    let match = text.match(/^View (.+)$/);
    if (match) return 'Bekijk ' + dutch(match[1]);
    match = text.match(/^(.+) — photograph (\d+)$/);
    if (match) return dutch(match[1]) + ' — foto ' + match[2];
    match = text.match(/^(.+?) · (\d+\s*\/\s*\d+)$/);
    if (match) return dutch(match[1]) + ' · ' + match[2];
    match = text.match(/^Explore (nature|animals|architecture): (.+)$/i);
    if (match) {
      const categories = {nature:'natuur',animals:'dieren',architecture:'architectuur'};
      return 'Ontdek ' + categories[match[1].toLowerCase()] + ': ' + dutch(match[2]);
    }
    return text;
  }

  function localized(value) {
    if (language === 'en' || !value.trim()) return value;
    const trimmed = value.trim();
    const translated = dutch(trimmed);
    return translated === trimmed ? value : value.replace(trimmed, translated);
  }

  function translateNode(node) {
    const current = node.nodeValue;
    let entry = originalText.get(node);
    // If another script replaces a label, preserve that new English value.
    if (!entry || current !== entry.last) entry = {base:current, last:current};
    const next = localized(entry.base);
    if (current !== next) node.nodeValue = next;
    entry.last = next;
    originalText.set(node, entry);
  }

  function translateAttribute(element, attribute) {
    const current = element.getAttribute(attribute);
    if (current === null) return;
    let entries = originalAttrs.get(element);
    if (!entries) entries = new Map();
    let entry = entries.get(attribute);
    if (!entry || current !== entry.last) entry = {base:current, last:current};
    const next = localized(entry.base);
    if (current !== next) element.setAttribute(attribute, next);
    entry.last = next;
    entries.set(attribute, entry);
    originalAttrs.set(element, entries);
  }

  function translateTree(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        return parent && !parent.closest('script,style,noscript,textarea,input')
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    const attrs = ['aria-label','alt','placeholder','title'];
    const elements = [...root.querySelectorAll('[aria-label],[alt],[placeholder],[title]')];
    if (root instanceof Element) elements.unshift(root);
    for (const element of elements) {
      for (const attr of attrs) if (element.hasAttribute(attr)) translateAttribute(element, attr);
    }
  }

  function updateLinks() {
    // Preserve the choice when navigating even if local storage is unavailable.
    for (const link of document.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href');
      if (!/^(?:\.\/)?(?:index|gallery|about|contact)\.html(?:[?#]|$)/.test(href)) continue;
      const url = new URL(href, window.location.href);
      url.searchParams.set('lang', language);
      const next = url.pathname.split('/').pop() + url.search + url.hash;
      if (href !== next) link.setAttribute('href', next);
    }
  }

  function setLanguage(next, updateUrl = true) {
    language = next === 'nl' ? 'nl' : 'en';
    document.documentElement.lang = language;
    try { localStorage.setItem('egon-portfolio-language', language); } catch {}
    document.title = localized(pageTitle);
    const description = document.querySelector('meta[name="description"]');
    if (description) translateAttribute(description, 'content');
    translateTree(document.body);
    for (const button of document.querySelectorAll('[data-language]')) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
    updateLinks();
    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url.href);
      } catch {}
    }
  }

  const requested = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('egon-portfolio-language'); } catch {}
  setLanguage(requested === 'nl' || requested === 'en' ? requested : saved, false);
  for (const button of document.querySelectorAll('[data-language]')) {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  }

  // Gallery filters and the lightbox remain owned by the user's gallery.js.
  // Localize their new labels after a category is rendered or a photo opened.
  const observer = new MutationObserver(records => {
    const roots = new Set();
    for (const record of records) {
      const parent = record.target instanceof Element ? record.target : record.target.parentElement;
      const region = parent && parent.closest('#gallery,#lightbox');
      if (region) roots.add(region);
    }
    for (const region of roots) translateTree(region);
  });
  for (const id of ['gallery','lightbox']) {
    const region = document.getElementById(id);
    if (region) observer.observe(region,{childList:true,subtree:true,attributes:true,attributeFilter:['alt','aria-label','title']});
  }
})();
