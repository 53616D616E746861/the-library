// All text, notes, page permalinks and source PDF links work without scripting.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const pages = [...document.querySelectorAll('#text .leaf')];
  const bar = document.querySelector('.sticky');
  const chapters = byId('chapters');
  const form = byId('jump');
  const compare = byId('compare');
  if (!pages.length || !bar || !chapters || !form || !compare) return;

  const input = form.querySelector('input');
  const label = page => page.dataset.key;
  const lookup = new Map(pages.map(page => [label(page).toLowerCase(), page]));
  const wide = matchMedia('(min-width: 58rem)');
  const backButton = '<button type="button" aria-label="Previous page">‹</button>';
  const nextButton = '<button type="button" aria-label="Next page">›</button>';
  form.insertAdjacentHTML('afterbegin', '<span class="steps">' + backButton + '</span>');
  form.insertAdjacentHTML('beforeend', '<span class="steps">' + nextButton + '</span>');
  const [previous, next] = form.querySelectorAll('.steps button');

  // Keep one image in the comparison column, and a separate viewer for zoom
  // and for phones. Neither has an image URL until explicitly requested.
  const panel = document.createElement('aside');
  panel.className = 'plate';
  panel.setAttribute('aria-label', 'Original scan');
  panel.innerHTML = '<div class="row"><span></span><a target="_blank" rel="noopener">Open PDF ↗︎</a></div>' +
    '<button class="magnify" aria-label="Enlarge scan"></button>' +
    '<button class="enlarge">Enlarge scan</button>';
  byId('text').after(panel);
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-labelledby', 'scan-page');
  viewer.innerHTML = '<div class="row"><a id="scan-page" target="_blank" rel="noopener"></a>' +
    '<span class="steps">' + backButton + nextButton + '</span>' +
    '<button id="close" autofocus>Back to text</button></div>' +
    '<div class="image" tabindex="0" aria-label="Scan, tap to zoom"></div>';
  document.body.append(viewer);

  let current = -1;
  let viewed = -1;
  let openedAt = -1;
  let pending = false;
  const source = page => page.querySelector('.page-mark a:last-child').href;
  const image = viewer.querySelector('.image');
  const [scanPrev, scanNext] = viewer.querySelectorAll('.steps button');

  function loadImage(container, page) {
    const img = new Image();
    img.alt = 'Original page ' + label(page);
    img.addEventListener('error', () => {
      if (!container.contains(img)) return;
      const message = document.createElement('span');
      message.className = 'fault';
      message.textContent = 'Scan unavailable. Open the original PDF above.';
      container.replaceChildren(message);
    });
    container.replaceChildren(img);
    img.src = page.dataset.scan;
  }

  function showPanel(index) {
    if (!document.body.classList.contains('comparing') || panel.dataset.index === String(index)) return;
    panel.dataset.index = index;
    const page = pages[index];
    panel.querySelector('span').textContent = 'Scan · Page ' + label(page);
    panel.querySelector('a').href = source(page);
    loadImage(panel.querySelector('.magnify'), page);
  }

  function sync() {
    pending = false;
    // Binary search keeps scrolling inexpensive even in a long edition.
    const edge = bar.getBoundingClientRect().bottom + 40;
    let lo = 0, hi = pages.length;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (pages[mid].getBoundingClientRect().top <= edge) lo = mid;
      else hi = mid;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 1) lo = pages.length - 1;
    if (lo !== current) {
      current = lo;
      previous.disabled = lo === 0;
      next.disabled = lo === pages.length - 1;
      if (document.activeElement !== input) input.value = label(pages[lo]);
    }
    showPanel(lo);
  }

  function update() {
    if (!pending) { pending = true; requestAnimationFrame(sync); }
  }

  function visit(target) {
    if (!target) return;
    location.hash = target.id;
    // Also handle navigating to a previous fragment after scrolling away.
    if (target.tabIndex < 0) target.tabIndex = -1;
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
    sync();
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const target = lookup.get(input.value.trim().toLowerCase().replace(/^0+(?=\d)/, ''));
    if (!target) {
      input.setCustomValidity('Enter a printed page number or choose a section from Contents.');
      input.reportValidity();
      return;
    }
    input.value = label(target);
    visit(target);
  });
  input.addEventListener('input', () => input.setCustomValidity(''));
  input.addEventListener('focus', () => input.select());
  form.addEventListener('focusout', e => {
    // Safari does not focus a button when it is pressed. Preserve the
    // typed value until the corresponding submit has been handled.
    if (!e.relatedTarget || form.contains(e.relatedTarget)) return;
    input.setCustomValidity('');
    if (pages[current]) input.value = label(pages[current]);
  });
  previous.onclick = () => visit(pages[current - 1]);
  next.onclick = () => visit(pages[current + 1]);
  chapters.addEventListener('change', () => {
    const id = chapters.value.replace(/^#/, '');
    chapters.selectedIndex = 0;
    visit(byId(id) || lookup.get(id.toLowerCase()));
  });

  function viewScan(index) {
    if (!pages[index]) return;
    viewed = index;
    const page = pages[index];
    byId('scan-page').textContent = 'Page ' + label(page) + ' ↗︎';
    byId('scan-page').href = source(page);
    scanPrev.disabled = index === 0;
    scanNext.disabled = index === pages.length - 1;
    image.classList.remove('zoomed');
    image.scrollTo(0, 0);
    loadImage(image, page);
  }

  function openScan() {
    if (!viewer.showModal) {
      window.open(pages[current].dataset.scan, '_blank', 'noopener');
      return;
    }
    openedAt = current;
    viewScan(current);
    viewer.showModal();
    image.scrollTo(0, 0);
  }

  scanPrev.onclick = () => viewScan(viewed - 1);
  scanNext.onclick = () => viewScan(viewed + 1);
  panel.querySelector('.magnify').onclick = openScan;
  panel.querySelector('.enlarge').onclick = openScan;
  byId('close').onclick = () => viewer.close();
  viewer.addEventListener('close', () => {
    if (viewed !== openedAt) visit(pages[viewed]);
    image.replaceChildren();
  });
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || image.classList.contains('zoomed')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      viewScan(viewed + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  image.addEventListener('click', e => {
    if (e.target.tagName !== 'IMG') return;
    const rect = image.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const factor = image.classList.toggle('zoomed') ? 2 : .5;
    image.scrollTo((image.scrollLeft + x) * factor - x, (image.scrollTop + y) * factor - y);
  });

  // Remember a text position near the top of the viewport, since changing the
  // column width can reflow hundreds of pages above the current passage.
  function bookmark() {
    const page = pages[current];
    const rect = page.getBoundingClientRect();
    if (scrollY < 1 || rect.top > bar.getBoundingClientRect().bottom + 42) return null;
    const y = Math.max(rect.top, bar.getBoundingClientRect().bottom + 16);
    const x = rect.left + rect.width * .36;
    const caret = document.caretPositionFromPoint?.(x, y);
    const range = caret ? document.createRange() : document.caretRangeFromPoint?.(x, y);
    if (caret) { range.setStart(caret.offsetNode, caret.offset); range.collapse(true); }
    const inPage = range && page.contains(range.startContainer) && range.getClientRects().length;
    const anchor = inPage ? range : page;
    const before = anchor.getBoundingClientRect().top;
    return () => window.scrollBy(0, anchor.getBoundingClientRect().top - before);
  }

  function setCompare(on) {
    const restore = bookmark();
    document.body.classList.toggle('comparing', on);
    compare.setAttribute('aria-pressed', String(on));
    restore?.();
    sync();
  }
  function size() {
    compare.textContent = wide.matches ? 'Compare with original' : 'Scan';
    if (wide.matches) {
      compare.setAttribute('aria-pressed', String(document.body.classList.contains('comparing')));
      compare.removeAttribute('aria-haspopup');
    } else {
      if (document.body.classList.contains('comparing')) setCompare(false);
      compare.removeAttribute('aria-pressed');
      compare.setAttribute('aria-haspopup', 'dialog');
    }
  }
  compare.onclick = () => {
    sync();
    if (wide.matches) setCompare(!document.body.classList.contains('comparing'));
    else openScan();
  };
  wide.addEventListener('change', size);
  bar.classList.add('ready');
  size();
  sync();
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  window.addEventListener('pageshow', update);
  if (window.ResizeObserver) new ResizeObserver(update).observe(byId('text'));
})();
