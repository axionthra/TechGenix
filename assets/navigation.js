(() => {
  const header = document.querySelector('.tg');
  const toggle = header.querySelector('.tgl');
  const buttons = [...header.querySelectorAll('button')];
  function close(except) {
    for (const button of buttons) {
      if (button !== except) button.setAttribute('aria-expanded','false');
    }
  }
  const desktop = matchMedia('(min-width:1151px)');
  desktop.addEventListener('change', () => close());
  for (const item of header.querySelectorAll('.tgitem')) {
    const trigger = item.querySelector('button');
    item.addEventListener('pointerenter', event => {
      if (!desktop.matches || event.pointerType !== 'mouse') return;
      close();
      trigger?.setAttribute('aria-expanded','true');
    });
    item.addEventListener('pointerleave', event => {
      if (desktop.matches && event.pointerType === 'mouse' &&
          !item.querySelector('.tgsub :focus')) trigger?.setAttribute('aria-expanded','false');
    });
    item.addEventListener('focusout', event => {
      if (event.relatedTarget && !item.contains(event.relatedTarget))
        trigger?.setAttribute('aria-expanded','false');
    });
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('.tg button');
    if (!button) return close();
    const opening = button.getAttribute('aria-expanded') !== 'true';
    close(toggle);
    button.setAttribute('aria-expanded',String(opening));
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = header.querySelector('.tgitem button[aria-expanded=true]');
    if (open) { close(toggle); open.focus(); }
    else if (toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) close();
  });
  const views = [...document.querySelectorAll('main > .view')];
  if (!views.length) return;
  const legacy = ['platform','products','operations','flow','services','faq','demo','contact'];
  function show() {
    const id = location.hash.slice(1);
    if (legacy.includes(id)) return location.replace('solutions.html'+location.search+location.hash);
    const target = document.getElementById(id);
    const current = target?.closest('.view') || views[0];
    for (const view of views) view.hidden = view !== current;
    for (const link of header.querySelectorAll('[data-page]')) {
      if (link.dataset.page === current.id) {
        link.setAttribute('aria-current','page');
        document.title = link.textContent + ' | TechGenix Solutions';
      } else link.removeAttribute('aria-current');
    }
    close();
    if (target && current.contains(target) && target !== current) target.scrollIntoView();
    else window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',show);
  show();
})();
