/** Read the existing text in DOM order so emphasis, explicit breaks, and
 * browser line wrapping all use the same layout as the finished page. */
export function createTypedReveal(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const letters: Range[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    let offset = 0;
    for (const character of node.textContent ?? '') {
      const range = document.createRange();
      range.setStart(node, offset);
      offset += character.length;
      range.setEnd(node, offset);
      letters.push(range);
    }
  }
  if (!letters.length) return;

  const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
  const speed = el.hasAttribute('data-project-copy') ? 13 : 46;
  const duration = Math.max(380, letters.length * speed);
  return {
    duration,
    draw(progress: number, bounds: DOMRect) {
      const typed = Math.floor(progress * letters.length);
      const glyph = letters[Math.max(0, typed - 1)].getBoundingClientRect();
      const x = (typed ? glyph.right : glyph.left) - bounds.left;
      const height = Number.isFinite(lineHeight) ? lineHeight : glyph.height;
      const top = glyph.top - bounds.top + (glyph.height - height) / 2;
      const bottom = top + height;
      // Include every complete line and just the typed prefix on the current one.
      const mask = `polygon(0 0,100% 0,100% ${top}px,${x}px ${top}px,${x}px ${bottom}px,0 ${bottom}px)`;
      el.style.setProperty('--typed-mask', typed === 0 ? 'inset(0 100% 0 0)' : typed === letters.length ? 'none' : mask);
      return { x: bounds.left + x, y: glyph.top + glyph.height / 2, top, height };
    },
  };
}
