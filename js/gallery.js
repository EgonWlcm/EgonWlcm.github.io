'use strict';
(() => {
  const root = document.getElementById('gallery');
  if (!root || typeof GALLERY === 'undefined') return;
  const filters = [...document.querySelectorAll('[data-category]')];
  const dialog = document.getElementById('lightbox');
  const fullImage = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeButton = dialog.querySelector('.lightbox-close');
  const prev = dialog.querySelector('.lightbox-prev');
  const next = dialog.querySelector('.lightbox-next');
  const allowed = Object.keys(GALLERY);
  let currentCategory = '';
  let photos = [];
  let activeImage = 0;
  let opener = null;
  let storedScroll = 0;
  let resizing = false;

  function categoryFromUrl() {
    const category = new URLSearchParams(location.search).get('category');
    return allowed.includes(category) ? category : 'nature';
  }

  // Every tile has a planned aspect ratio. CSS grid packs them like masonry.
  function layoutMasonry() {
    root.querySelectorAll('.masonry').forEach(grid => {
      const styles = getComputedStyle(grid);
      const columnWidth = parseFloat(styles.gridTemplateColumns.split(' ')[0]);
      const row = parseFloat(styles.gridAutoRows);
      const gap = parseFloat(styles.rowGap);
      if (!columnWidth || !row) return;
      grid.querySelectorAll('[data-ratio]').forEach(tile => {
        const height = columnWidth * Number(tile.dataset.ratio);
        tile.style.gridRowEnd = 'span ' + Math.max(1, Math.ceil((height + gap) / (row + gap)));
      });
    });
  }

  function render(category, updateUrl = false) {
    if (!allowed.includes(category)) category = 'nature';
    currentCategory = category;
    photos = [];
    root.replaceChildren();
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('category', category);
      try { history.replaceState(null, '', url.href); } catch { /* Local file previews can still switch categories. */ }
    }

    (GALLERY[category] || []).forEach(collection => {
      const section = document.createElement('section');
      section.className = 'collection';
      section.setAttribute('aria-labelledby', 'collection-' + collection.slug);
      const grid = document.createElement('div');
      grid.className = 'masonry';
      const titleTile = document.createElement('div');
      titleTile.className = 'collection-tile';
      titleTile.dataset.ratio = '.72';
      const heading = document.createElement('h2');
      heading.id = 'collection-' + collection.slug;
      heading.textContent = collection.title;
      titleTile.append(heading);
      if (collection.note) {
        const note = document.createElement('p');
        note.textContent = collection.note;
        titleTile.append(note);
      }
      grid.append(titleTile);

      collection.photos.forEach((photo, i) => {
        const idx = photos.length;
        const alt = photo.alt || collection.title + ' — photograph ' + (i + 1);
        photos.push({...photo, alt, collection:collection.title});
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'gallery-photo';
        button.setAttribute('aria-label', 'View ' + alt);
        // Wide photographs and selected landscape crops provide variety.
        // Full-size photographs always retain their original framing.
        const nativeRatio = Number(photo.height) / Number(photo.width);
        const ratio = photo.shape === 'wide' ? .68 : photo.shape === 'square' ? 1 :
          Number.isFinite(nativeRatio) && nativeRatio > 0 ? Math.max(.60, Math.min(1.60, nativeRatio)) : 1.3;
        button.dataset.ratio = ratio;
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = alt;
        img.width = photo.width;
        img.height = photo.height;
        img.loading = 'lazy';
        img.decoding = 'async';
        button.append(img);
        button.addEventListener('click', () => openLightbox(idx, button));
        grid.append(button);
      });

      section.append(grid);
      root.append(section);
    });
    if (!photos.length) {
      const empty = document.createElement('p');
      empty.className = 'gallery-status';
      empty.textContent = 'New photographs are coming soon.';
      root.append(empty);
    }
    layoutMasonry();
  }

  function showPhoto(index) {
    activeImage = index;
    const photo = photos[index];
    if (!photo) return;
    fullImage.src = photo.src;
    fullImage.alt = photo.alt;
    caption.textContent = photo.collection + ' · ' + (index + 1) + ' / ' + photos.length;
    prev.disabled = index === 0;
    next.disabled = index === photos.length - 1;
  }
  function openLightbox(index, button) {
    opener = button;
    storedScroll = window.scrollY;
    showPhoto(index);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closeButton.focus({preventScroll:true});
  }
  function closeLightbox() {
    if (dialog.open) dialog.close();
  }
  closeButton.addEventListener('click', closeLightbox);
  prev.addEventListener('click', () => {if (activeImage > 0) showPhoto(activeImage - 1);});
  next.addEventListener('click', () => {if (activeImage < photos.length - 1) showPhoto(activeImage + 1);});
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.classList.contains('lightbox-figure')) closeLightbox();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    window.scrollTo({top:storedScroll,behavior:'instant'});
    if (opener) opener.focus({preventScroll:true});
    fullImage.removeAttribute('src');
  });
  dialog.addEventListener('keydown', event => {
    if(event.key === 'ArrowLeft' && activeImage > 0) {event.preventDefault();showPhoto(activeImage - 1);}
    if(event.key === 'ArrowRight' && activeImage < photos.length - 1) {event.preventDefault();showPhoto(activeImage + 1);}
  });
  filters.forEach(button => button.addEventListener('click', () => {
    if (currentCategory !== button.dataset.category) render(button.dataset.category, true);
  }));
  window.addEventListener('popstate', () => render(categoryFromUrl()));
  window.addEventListener('resize', () => {
    if (!resizing) {
      resizing = true;
      requestAnimationFrame(() => {layoutMasonry();resizing = false;});
    }
  });
  render(categoryFromUrl());
})();
