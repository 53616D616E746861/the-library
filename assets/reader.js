// The page images, text, numbered notes and links also work without scripts.
(() => {
  const leaves = [...document.querySelectorAll('.leaf')];
  const jumps = document.querySelectorAll('.jump');
  const modes = document.querySelectorAll('.modes button');
  const modal = document.querySelector('dialog');
  let current;

  function setView(mode) {
    document.body.dataset.mode = mode;
    for (const b of modes) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  }

  function navigate() {
    const target = document.getElementById(location.hash.slice(1));
    current = target?.closest('.leaf') || leaves[0];
    leaves.forEach(leaf => { leaf.hidden = current !== leaf; });
    jumps.forEach(a => {
      if (a.dataset.key === current.dataset.key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (target && target !== current) {
      if (document.body.dataset.mode === 'scan') setView('text');
      target.tabIndex = -1;
      target.focus({preventScroll: true});
      target.scrollIntoView({block: 'start'});
    } else {
      if (target) current.focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
  }

  setView(matchMedia('(min-width: 851px)').matches ? 'both' : 'text');
  document.querySelector('.modes').hidden = false;
  navigate();
  window.addEventListener('hashchange', navigate);
  jumps.forEach(a => a.addEventListener('click', e => {
    if (location.hash === a.hash) { e.preventDefault(); navigate(); }
  }));
  modes.forEach(b => b.addEventListener('click', () => {
    const target = document.getElementById(location.hash.slice(1));
    setView(b.dataset.mode);
    if (target && target !== current && current.contains(target) && b.dataset.mode !== "scan") target.scrollIntoView();
    else window.scrollTo(0, 0);
  }));

  // Leave the ordinary image links available in browsers without dialog support.
  if (modal.showModal) {
    for (const link of document.querySelectorAll('.magnify,.zoom')) {
      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const img = current.querySelector('img').cloneNode();
        img.loading = 'eager';
        document.getElementById('image').replaceChildren(img);
        document.getElementById('scan-title').textContent = 'Facsimile · Page ' + current.dataset.key;
        modal.showModal();
        modal.scrollTop = 0;
      });
    }
    document.getElementById('close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
    window.addEventListener('hashchange', () => { if (modal.open) modal.close(); });
  }

  window.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || modal.open) return;
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const next = leaves[leaves.indexOf(current) + delta];
    if (delta && next) { e.preventDefault(); location.hash = next.id; }
  });
})();
