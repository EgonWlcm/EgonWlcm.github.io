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
    const photos = Array.from(
      grid.querySelectorAll('.gallery-photo')
    );
    const title = grid.querySelector('.collection-tile');

    if (!title || !grid.clientWidth) return;

    const compact = window.matchMedia(
      '(max-width: 650px)'
    ).matches;

    const count = Math.min(
      Math.max(photos.length, 1),
      compact || photos.length < 5 ? 2 : 3
    );

    grid.style.gridTemplateColumns =
      `repeat(${count}, minmax(0, 1fr))`;

    grid.style.gridAutoRows = '1px';
    grid.style.gridAutoFlow = 'row';

    const styles = getComputedStyle(grid);
    const gap = parseFloat(styles.rowGap) || 0;
    const columnGap = parseFloat(styles.columnGap) || 0;

    const width =
      (grid.clientWidth - (count - 1) * columnGap) / count;

    const step = 1 + gap;

    const titleSpan = Math.ceil(
      (Math.max(100, Math.min(185, width * .50)) + gap)
      / step
    );

    title.style.padding = '10px';
    title.querySelector('h2').style.fontSize =
      'clamp(23px, 3vw, 45px)';

    const columns = Array.from(
      { length: count },
      (_, i) => ({
        tiles: [],
        total: i === count - 1 ? titleSpan : 0
      })
    );

    photos.forEach((tile, i) => {
      const weight = Math.max(
        1,
        (width * (Number(tile.dataset.ratio) || 1.3) + gap)
        / step
      );

      const column = i < count
        ? columns[i]
        : columns.reduce((a, b) =>
            a.total <= b.total ? a : b
          );

      column.tiles.push({ tile, weight });
      column.total += weight;
    });

    const target = Math.max(
      Math.round(
        columns.reduce((sum, c) => sum + c.total, 0)
        / count
      ),
      ...columns.map((c, i) =>
        c.tiles.length + (i === count - 1 ? titleSpan : 0)
      )
    );

    columns.forEach((column, i) => {
      let row = 1;

      let remaining = target -
        (i === count - 1 ? titleSpan : 0);

      let weights = column.tiles.reduce(
        (sum, item) => sum + item.weight, 0
      );

      column.tiles.forEach(({ tile, weight }, j) => {
        const left = column.tiles.length - j - 1;

        const span = left === 0
          ? remaining
          : Math.max(
              1,
              Math.min(
                remaining - left,
                Math.round(remaining * weight / weights)
              )
            );

        tile.style.gridColumn = String(i + 1);
        tile.style.gridRow = `${row} / ${row + span}`;

        row += span;
        remaining -= span;
        weights -= weight;
      });

      if (i === count - 1) {
        title.style.gridColumn = String(i + 1);
        title.style.gridRow = `${row} / ${row + titleSpan}`;
      }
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
