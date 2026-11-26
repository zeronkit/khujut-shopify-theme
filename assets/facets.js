/* Khujut theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Filtering, sorting and pagination for collection and search pages without full reloads.
  Every control is a normal link or form field, so the page also works without this file.
*/

const { parseHTML, announce, routes = {} } = window.Khujut || {};

class OhFacets extends HTMLElement {
  connectedCallback() {
    this.sectionId = this.dataset.sectionId;
    this.addEventListener('change', (event) => {
      if (event.target.matches('[data-oh-per-page]')) {
        this.setPerPage(event.target.value);
        return;
      }
      if (!event.target.matches('[data-oh-facet-input]')) return;
      window.clearTimeout(this.timer);
      const delay = event.target.type === 'number' ? 600 : 150;
      this.timer = window.setTimeout(() => this.load(this.formUrl()), delay);
    });
    this.addEventListener('submit', (event) => {
      if (!event.target.matches('[data-oh-facets-form]')) return;
      event.preventDefault();
      event.target.closest('dialog')?.close();
      this.load(this.formUrl());
    });
    this.addEventListener('click', (event) => {
      const viewButton = event.target.closest('[data-kj-view]');
      if (viewButton) {
        if (viewButton.getAttribute('aria-pressed') !== 'true') this.setView(viewButton.dataset.kjView);
        return;
      }
      const more = event.target.closest('a[data-oh-more]');
      if (more && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        this.loadMore(more.href, true);
        return;
      }
      const link = event.target.closest('a[data-oh-facet-link]');
      if (!link || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      const fromPagination = Boolean(link.closest('.oh-pagination'));
      this.load(link.href, fromPagination);
    });
    window.addEventListener('popstate', () => this.load(window.location.href, false, false));
    this.watchInfinite();
  }

  formUrl() {
    const form = this.querySelector('[data-oh-facets-form]');
    const params = new URLSearchParams();
    if (form) {
      for (const [key, value] of new FormData(form)) {
        if (value !== '') params.append(key, value);
      }
    }
    return `${window.location.pathname}?${params}`;
  }

  async load(href, scrollUp = false, push = true) {
    const url = new URL(href, window.location.origin);
    const fetchUrl = new URL(url);
    fetchUrl.searchParams.set('section_id', this.sectionId);
    this.controller?.abort();
    this.controller = new AbortController();
    this.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(fetchUrl, { signal: this.controller.signal });
      const doc = parseHTML(await response.text());
      const fresh = doc.querySelector('oh-facets');
      if (!fresh) throw new Error('No facets in response');
      this.swap(fresh);
      if (push) window.history.pushState({}, '', `${url.pathname}${url.search}`);
      announce?.(this.querySelector('.oh-toolbar__count')?.textContent?.trim());
      if (scrollUp) this.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } catch (error) {
      if (error.name !== 'AbortError') window.location.href = url.href;
    } finally {
      this.removeAttribute('aria-busy');
    }
  }

  /* Appends the next page to the grid. Focus moves to the first new product after a button press. */
  async loadMore(href, moveFocus) {
    if (this.loadingMore) return;
    this.loadingMore = true;
    const block = this.querySelector('[data-oh-load-more]');
    const button = block?.querySelector('[data-oh-more]');
    button?.setAttribute('aria-busy', 'true');
    try {
      const url = new URL(href, window.location.origin);
      const fetchUrl = new URL(url);
      fetchUrl.searchParams.set('section_id', this.sectionId);
      const doc = parseHTML(await (await fetch(fetchUrl)).text());
      // Cards append list items, the table appends rows.
      const grid = this.querySelector('[data-oh-results] [data-kj-items]');
      const items = [...doc.querySelectorAll('[data-oh-results] [data-kj-items] > *')];
      const first = items[0];
      grid?.append(...items);
      const nextBlock = doc.querySelector('[data-oh-load-more]');
      if (block && nextBlock) block.replaceWith(nextBlock);
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
      announce?.(nextBlock?.querySelector('[role="status"]')?.textContent?.trim());
      if (moveFocus) first?.querySelector('a:not([tabindex="-1"])')?.focus({ preventScroll: true });
      document.dispatchEvent(new CustomEvent('oh:facets-swap'));
      this.watchInfinite();
    } catch (error) {
      window.location.href = href;
    } finally {
      this.loadingMore = false;
    }
  }

  watchInfinite() {
    this.infinite?.disconnect();
    const block = this.querySelector('[data-oh-load-more][data-mode="infinite"]');
    const more = block?.querySelector('[data-oh-more]');
    if (!more) return;
    this.infinite = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) this.loadMore(more.href, false);
    }, { rootMargin: '0px 0px 400px 0px' });
    this.infinite.observe(block);
  }

  /* Saves the "Show" choice in a hidden cart attribute, then reloads the first page. */
  async setPerPage(value) {
    if (!(await this.saveAttribute('_oh_per_page', String(value)))) return;
    const url = new URL(window.location.href);
    url.searchParams.delete('page');
    this.load(url.href, false);
  }

  /* Table or Cards: saved the same way, then the same page is drawn again. Focus returns to the switch. */
  async setView(value) {
    if (!(await this.saveAttribute('_kj_view', value))) return;
    await this.load(window.location.href, false, false);
    this.querySelector(`[data-kj-view="${value}"]`)?.focus({ preventScroll: true });
  }

  async saveAttribute(name, value) {
    try {
      await fetch(`${routes.cart || '/cart'}/update.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ attributes: { [name]: value } })
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  swap(fresh) {
    const focusedId = document.activeElement?.id;
    const openFolds = new Set([...this.querySelectorAll('details[open]')].map((el) => el.id).filter(Boolean));
    const head = this.querySelector('[data-oh-facets-head]');
    const results = this.querySelector('[data-oh-results]');
    const form = this.querySelector('[data-oh-facets-form]');
    head?.replaceWith(fresh.querySelector('[data-oh-facets-head]'));
    results?.replaceWith(fresh.querySelector('[data-oh-results]'));
    const freshForm = fresh.querySelector('[data-oh-facets-form]');
    if (form && freshForm) {
      // Keep the dialog element itself so it stays open while the shopper filters.
      form.replaceChildren(...freshForm.childNodes);
      form.querySelectorAll('details[id]').forEach((el) => { el.open = openFolds.has(el.id) || el.open; });
    }
    if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('oh:facets-swap'));
    this.watchInfinite();
  }
}

if (!customElements.get('oh-facets')) customElements.define('oh-facets', OhFacets);
