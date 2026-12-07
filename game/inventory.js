// The Keeper's Lantern — the satchel: what Mira carries, shown as a strip.
// Items are tiny inline SVGs so the strip renders identically everywhere.

import { ITEMS } from './story.js';

const ICONS = {
  matches:
    '<svg width="30" height="30" viewBox="0 0 30 30"><rect x="5" y="12" width="20" height="12" rx="2" fill="#a33327"/><rect x="5" y="12" width="20" height="4" rx="2" fill="#c9a35c"/><rect x="8" y="6" width="3" height="8" rx="1" fill="#e8dcc0"/><rect x="13" y="4" width="3" height="10" rx="1" fill="#e8dcc0"/><rect x="18" y="6" width="3" height="8" rx="1" fill="#e8dcc0"/></svg>',
  key:
    '<svg width="30" height="30" viewBox="0 0 30 30"><circle cx="10" cy="12" r="6" fill="none" stroke="#e8c268" stroke-width="3"/><path d="M15 16 L26 27 M21 22 L24 19 M24 25 L27 22" stroke="#e8c268" stroke-width="3" stroke-linecap="round"/></svg>',
  oil:
    '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M8 14 h12 l3 10 a2 2 0 0 1 -2 2 h-14 a2 2 0 0 1 -2 -2 z" fill="#7a8a9a"/><path d="M20 14 l6 -6 -2 -3 -6 6" fill="#5a6a7a" stroke="#7a8a9a" stroke-width="1"/><rect x="7" y="10" width="14" height="4" rx="1" fill="#5a6a7a"/></svg>',
};

export class Inventory {
  constructor(slotsEl, onSelect) {
    this.slotsEl = slotsEl;
    this.onSelect = onSelect;
    this.items = [];
    this.selected = null;
    this.render();
  }

  has(id) {
    return this.items.includes(id);
  }

  add(id) {
    if (!this.items.includes(id)) this.items.push(id);
    this.render();
  }

  remove(id) {
    this.items = this.items.filter((item) => item !== id);
    if (this.selected === id) this.selected = null;
    this.render();
  }

  setAll(ids) {
    this.items = [...ids];
    this.selected = null;
    this.render();
  }

  select(id) {
    this.selected = this.selected === id ? null : id;
    this.render();
    if (this.onSelect) this.onSelect(this.selected);
  }

  render() {
    this.slotsEl.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const id = this.items[i];
      const slot = document.createElement('div');
      slot.className = 'inv-slot' + (id ? '' : ' empty') + (id && this.selected === id ? ' selected' : '');
      if (id) {
        const item = ITEMS[id];
        slot.innerHTML = `<span class="inv-icon">${ICONS[id]}</span><span class="inv-name">${item.name}</span>`;
        slot.title = `${item.name} — ${item.blurb}`;
        slot.addEventListener('click', () => this.select(id));
      } else {
        slot.innerHTML = '<span class="inv-icon"></span><span class="inv-name"></span>';
      }
      this.slotsEl.appendChild(slot);
    }
  }
}
