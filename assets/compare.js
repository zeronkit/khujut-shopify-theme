/* Khujut theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Compare up to 3 products. The list lives in this browser only (localStorage) and is never sent anywhere.
  Toggle buttons: [data-oh-compare-toggle] with data-handle, data-title, data-image (works on any page).
  The drawer fetches /products/<handle>?section_id=product-compare and lines up the spec tables.
*/

const KEY = 'khujut:compare';

const readList = () => {
  try {
    const list = JSON.parse(window.localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list.filter((item) => item && typeof item.handle === 'string' && item.handle) : [];
  } catch (error) {
    return [];
  }
};

const writeList = (list) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch (error) {
    // Storage can be blocked (private mode). The list still works for this page view.
  }
  document.dispatchEvent(new CustomEvent('oh:compare', { detail: list }));
};

class OhCompare extends HTMLElement {
  connectedCallback() {
    this.max = Number(this.dataset.max) || 3;
    this.list = readList().slice(0, this.max);
    this.dialog = document.getElementById(this.dataset.dialog);
    this.onClick = (event) => {
      const toggle = event.target.closest('[data-oh-compare-toggle]');
      if (toggle) this.toggle(toggle);
      const remove = event.target.closest('[data-oh-compare-remove]');
      if (remove) this.remove(remove.dataset.ohCompareRemove);
      if (event.target.closest('[data-oh-compare-clear]')) this.save([]);
    };
    document.addEventListener('click', this.onClick);
    document.addEventListener('oh:compare', (event) => { this.list = event.detail; this.render(); });
    // Filtering and sorting draw new rows: tick the ones already in the list.
    document.addEventListener('oh:facets-swap', () => this.render());
    window.addEventListener('storage', (event) => { if (event.key === KEY) { this.list = readList(); this.render(); } });
    this.dialog?.addEventListener('oh:open', () => this.load());
    this.dialog?.querySelector('[data-oh-compare-diff]')?.addEventListener('change', (event) => {
      this.dialog.querySelector('.oh-compare__table')?.classList.toggle('is-diff-only', event.target.checked);
    });
    this.render();
  }

  disconnectedCallback() {
    if (this.onClick) document.removeEventListener('click', this.onClick);
  }

  say(message) {
    window.Khujut?.announce?.(message);
  }

  save(list) {
    this.list = list;
    writeList(list);
  }

  toggle(button) {
    const handle = button.dataset.handle;
    if (!handle) return;
    if (this.list.some((item) => item.handle === handle)) {
      this.remove(handle);
      return;
    }
    if (this.list.length >= this.max) {
      this.say(this.dataset.full);
      this.render();
      return;
    }
    this.save([...this.list, { handle, title: button.dataset.title || handle, image: button.dataset.image || '' }]);
    this.say(this.dataset.added);
  }

  remove(handle) {
    this.save(this.list.filter((item) => item.handle !== handle));
    this.say(this.dataset.removed);
  }

  render() {
    const handles = this.list.map((item) => item.handle);
    document.querySelectorAll('[data-oh-compare-toggle]').forEach((button) => {
      const on = handles.includes(button.dataset.handle);
      // Table rows use a check box, the product page a toggle button.
      if (button.type === 'checkbox') {
        button.checked = on;
        return;
      }
      button.setAttribute('aria-pressed', String(on));
      const state = button.querySelector('.oh-compare-toggle__state');
      if (state) state.textContent = on ? this.dataset.inList : `${this.list.length}/${this.max}`;
    });
    this.hidden = this.list.length === 0;
    const count = this.querySelector('[data-oh-compare-count]');
    if (count) count.textContent = `${this.list.length}/${this.max}`;
    const open = this.querySelector('[data-oh-compare-open]');
    if (open) open.disabled = this.list.length < 2;
    const holder = this.querySelector('[data-oh-compare-list]');
    if (!holder) return;
    holder.replaceChildren(...this.list.map((item) => {
      const li = document.createElement('li');
      li.className = 'oh-compare-tray__item';
      if (item.image && /^(https?:)?\/\//.test(item.image)) {
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = '';
        img.width = 48;
        img.height = 48;
        img.loading = 'lazy';
        li.append(img);
      }
      const name = document.createElement('span');
      name.className = 'oh-compare-tray__name';
      name.textContent = item.title;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'oh-compare-tray__remove';
      remove.dataset.ohCompareRemove = item.handle;
      remove.setAttribute('aria-label', (this.dataset.removeLabel || '').replace('[title]', item.title));
      remove.textContent = '×';
      li.append(name, remove);
      return li;
    }));
  }

  async load() {
    const holder = this.dialog?.querySelector('[data-oh-compare-table]');
    const status = this.dialog?.querySelector('[data-oh-compare-status]');
    if (!holder || this.list.length < 2) return;
    holder.setAttribute('aria-busy', 'true');
    const root = (window.Khujut?.routes?.root || '/').replace(/\/?$/, '/');
    const parse = window.Khujut?.parseHTML || ((html) => new DOMParser().parseFromString(html, 'text/html'));
    const results = await Promise.all(this.list.map(async (item) => {
      try {
        const response = await fetch(`${root}products/${encodeURIComponent(item.handle)}?section_id=product-compare`);
        if (!response.ok) return { item, gone: response.status === 404 };
        return { item, node: parse(await response.text()).querySelector('[data-oh-compare-item]') };
      } catch (error) {
        return { item };
      }
    }));
    // Products that no longer exist leave the list.
    const gone = results.filter((result) => result.gone).map((result) => result.item.handle);
    if (gone.length) this.save(this.list.filter((item) => !gone.includes(item.handle)));
    const columns = results.filter((result) => result.node);
    holder.removeAttribute('aria-busy');
    if (columns.length < 2) {
      holder.replaceChildren();
      if (status) { status.hidden = false; status.textContent = this.dataset.error; }
      return;
    }
    if (status) status.hidden = true;
    holder.replaceChildren(this.buildTable(columns.map((result) => result.node)));
  }

  buildTable(nodes) {
    const specs = nodes.map((node) => {
      const map = new Map();
      node.querySelectorAll('.oh-specs__table tr').forEach((row) => {
        const th = row.querySelector('th[scope="row"]');
        const td = row.querySelector('td');
        if (th && td) map.set(th.textContent.trim(), td.textContent.trim());
      });
      return map;
    });
    const labels = [];
    specs.forEach((map) => map.forEach((value, label) => { if (!labels.includes(label)) labels.push(label); }));

    const table = document.createElement('table');
    table.className = 'oh-compare__table';
    const head = table.createTHead().insertRow();
    head.append(document.createElement('td'));
    nodes.forEach((node) => {
      const th = document.createElement('th');
      th.scope = 'col';
      const card = node.querySelector('.oh-compare-card');
      if (card) th.append(document.importNode(card, true));
      head.append(th);
    });
    const body = table.createTBody();
    const addRow = (label, cells) => {
      const row = body.insertRow();
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = label;
      row.append(th);
      cells.forEach((cell) => {
        const td = row.insertCell();
        if (cell instanceof Node) td.append(cell); else td.textContent = cell;
      });
      const texts = cells.map((cell) => (cell instanceof Node ? cell.textContent : cell).replace(/\s+/g, ' ').trim());
      if (new Set(texts).size > 1) row.classList.add('is-diff');
    };
    addRow(this.dataset.price, nodes.map((node) => {
      const price = node.querySelector('[data-oh-compare-price] .oh-price');
      return price ? document.importNode(price, true) : this.dataset.missing;
    }));
    labels.forEach((label) => addRow(label, specs.map((map) => map.get(label) ?? this.dataset.missing)));
    table.classList.toggle('is-diff-only', Boolean(this.dialog.querySelector('[data-oh-compare-diff]')?.checked));
    return table;
  }
}

if (!customElements.get('oh-compare')) customElements.define('oh-compare', OhCompare);
