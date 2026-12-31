/**
 * Writes the words of one stage block letter by letter.
 *
 * The text stays in the page the whole time and only its colour is held back, so
 * nothing moves, Arabic letters stay joined and screen readers get whole
 * sentences. A browser without the highlight API simply shows the text.
 */
const NAME = 'unwritten';

export const canWrite = () => typeof Highlight === 'function' && typeof CSS !== 'undefined' && 'highlights' in CSS;

function registry() {
  let held = CSS.highlights.get(NAME);
  if (!held) {
    held = new Highlight();
    CSS.highlights.set(NAME, held);
  }
  return held;
}

function textNodes(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

/**
 * @param box the `.words` block. `data-writing` on it goes `held`, `writing`, `done`.
 * @param pieces `[{ element, duration }]`, written one after another (milliseconds).
 */
export function createWriter(box, pieces, { rtl }) {
  const held = registry();
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.setAttribute('aria-hidden', 'true');

  let clock = 0;
  const ends = [];
  const lines = pieces.flatMap(({ element, duration }) => {
    delete element.dataset.written;
    const nodes = textNodes(element);
    const total = nodes.reduce((sum, node) => sum + node.length, 0);
    ends.push({ element, at: clock + duration });
    return nodes.map((node) => {
      const range = new Range();
      range.selectNodeContents(node);
      held.add(range);
      const line = { node, range, element, from: clock, lasts: (duration * node.length) / total };
      clock += line.lasts;
      return line;
    });
  });

  let startAt = null;
  box.dataset.writing = 'held';

  function placeCaret({ node, element }, written) {
    const last = new Range();
    last.setStart(node, written - 1);
    last.setEnd(node, written);
    const letter = last.getBoundingClientRect();
    if (!letter.height) return;
    const home = box.getBoundingClientRect();
    caret.style.transform = `translate(${(rtl ? letter.left : letter.right) - home.left}px, ${letter.top - home.top}px)`;
    caret.style.height = `${letter.height}px`;
    caret.style.color = getComputedStyle(element).color;
    if (!caret.isConnected) box.append(caret);
  }

  // `data-written` on an element lets the styles follow it, such as the line under the headline.
  const markWritten = (passed) => ends.forEach(({ element, at }) => passed >= at && (element.dataset.written = ''));

  function finish() {
    if (box.dataset.writing === 'done') return;
    markWritten(Infinity);
    lines.forEach(({ range }) => held.delete(range));
    caret.remove();
    box.dataset.writing = 'done';
  }

  return {
    /** Starts writing `delay` milliseconds from `now`. Does nothing the second time. */
    start(now, delay = 0) {
      if (startAt === null && box.dataset.writing === 'held') startAt = now + delay;
    },
    step(now) {
      if (startAt === null || box.dataset.writing === 'done' || now < startAt) return;
      box.dataset.writing = 'writing';
      const passed = now - startAt;
      let current = null;
      let written = 0;
      lines.forEach((line) => {
        const count = Math.min(line.node.length, Math.floor(((passed - line.from) / line.lasts) * line.node.length));
        if (count <= 0) return;
        line.range.setStart(line.node, count);
        current = line;
        written = count;
      });
      markWritten(passed);
      if (passed >= clock) finish();
      else if (current) placeCaret(current, written);
    },
    finish,
    get started() {
      return startAt !== null;
    },
  };
}
