(() => {
  'use strict';
  const treasury = document.querySelector('[data-treasury]');
  if (treasury) {
    const controls = treasury.querySelector('[data-treasury-controls]');
    const cards = [...treasury.querySelectorAll('[data-card]')];
    const search = controls.querySelector('[data-search]');
    const selects = [...controls.querySelectorAll('[data-facet]')];
    const pills = [...controls.querySelectorAll('[data-quick]')];
    const count = controls.querySelector('[data-result-count]');
    const empty = treasury.querySelector('[data-empty]');
    const normalize = value => value.toLocaleLowerCase().normalize('NFKD').replace(/\p{Diacritic}/gu, '').trim();
    const update = () => {
      const words = normalize(search.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const card of cards) {
        const text = normalize(card.dataset.text || '');
        const visible = words.every(word => text.includes(word)) && selects.every(select => !select.value || card.getAttribute('data-' + select.dataset.facet) === select.value);
        card.hidden = !visible;
        if (visible) shown++;
      }
      count.textContent = `${shown} of ${cards.length} objects`;
      empty.hidden = shown !== 0;
      const selections = selects.filter(select => select.value);
      for (const pill of pills) {
        const value = pill.dataset.quick;
        const active = value === 'all' ? selections.length === 0 && !search.value : selections.length === 1 && selections[0].value === value && !search.value;
        pill.setAttribute('aria-pressed', String(active));
      }
    };
    const reset = () => { search.value = ''; selects.forEach(select => { select.value = ''; }); };
    search.addEventListener('input', update);
    selects.forEach(select => select.addEventListener('change', update));
    pills.forEach(pill => pill.addEventListener('click', () => {
      reset(); const value = pill.dataset.quick;
      if (value !== 'all') {
        const field = value === 'Gold' ? 'material_group' : 'category';
        const select = selects.find(item => item.dataset.facet === field);
        if (select && [...select.options].some(option => option.value === value)) select.value = value;
      }
      update();
    }));
    controls.querySelector('[data-reset]').addEventListener('click', () => { reset(); update(); search.focus(); });
    controls.hidden = false; update();
  }
  const dialog = document.querySelector('[data-object-dialog]');
  const opener = document.querySelector('[data-open-object]');
  if (dialog && opener && typeof dialog.showModal === 'function') {
    const zoom = dialog.querySelector('[data-zoom-object]');
    const imageShell = dialog.querySelector('.museum-dialog-image-shell');
    const resetZoom = () => { if (!zoom || !imageShell) return; imageShell.classList.remove('is-magnified'); zoom.setAttribute('aria-pressed','false'); zoom.textContent='Magnify'; imageShell.scrollTo(0,0); };
    opener.addEventListener('click', event => { event.preventDefault(); if (!dialog.open) dialog.showModal(); });
    dialog.querySelector('[data-close-object]').addEventListener('click', () => dialog.close());
    if (zoom && imageShell) zoom.addEventListener('click', () => { const magnified=imageShell.classList.toggle('is-magnified'); zoom.setAttribute('aria-pressed',String(magnified)); zoom.textContent=magnified?'Fit image':'Magnify'; if (!magnified) imageShell.scrollTo(0,0); });
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { resetZoom(); opener.focus(); });
  }
})();
