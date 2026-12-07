// The Keeper's Lantern — dialogue bar: typewriter lines, one at a time.
// Clicking the bar finishes the line being typed, then advances the queue.

export class Dialogue {
  constructor(barEl, speakerEl, textEl) {
    this.barEl = barEl;
    this.speakerEl = speakerEl;
    this.textEl = textEl;
    this.queue = [];
    this.current = null;
    this.timer = null;
    this.onAdvance = null;
    this.onIdle = null;
    barEl.addEventListener('click', () => this.advance());
  }

  /** Queue lines; each is { speaker, text }. */
  say(lines) {
    this.queue.push(...lines);
    if (!this.current) this.next();
  }

  /** Show one line at once, no typing (used by screenshot states). */
  setInstant(line) {
    this.clearTimer();
    this.queue = [];
    this.current = { ...line, shown: line.text.length };
    this.speakerEl.textContent = line.speaker;
    this.textEl.textContent = line.text;
  }

  next() {
    this.current = this.queue.shift() || null;
    if (!this.current) {
      if (this.onIdle) this.onIdle();
      return;
    }
    this.speakerEl.textContent = this.current.speaker;
    this.textEl.textContent = '';
    let shown = 0;
    const full = this.current.text;
    this.clearTimer();
    this.timer = window.setInterval(() => {
      shown += 2;
      this.textEl.textContent = full.slice(0, shown);
      if (shown >= full.length) {
        this.clearTimer();
        this.textEl.textContent = full;
      }
    }, 18);
  }

  /** True while a line is typing or lines wait in the queue. */
  get busy() {
    return this.current !== null || this.queue.length > 0;
  }

  advance() {
    if (!this.current) return;
    if (this.timer !== null) {
      this.clearTimer();
      this.textEl.textContent = this.current.text;
      return;
    }
    if (this.onAdvance) this.onAdvance();
    this.next();
  }

  clearTimer() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}
