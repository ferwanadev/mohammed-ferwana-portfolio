/**
 * The curtain as real fabric: two pieces of cloth with folds. The page decides
 * how the curtain hangs, and cloth.worker.mjs draws it.
 *
 * It only redraws while something moves, so it costs nothing while the curtain
 * hangs still. Until the fabric is drawn, and wherever it cannot be, the CSS
 * folds stay.
 */

/** Any CSS colour as three numbers from 0 to 1, or null if the canvas cannot read it. */
function colour(value) {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.canvas.width = probe.canvas.height = 1;
  probe.fillStyle = '#010203';
  probe.fillStyle = value;
  if (probe.fillStyle === '#010203') return null;
  probe.fillRect(0, 0, 1, 1);
  return [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map((part) => part / 255);
}

/** The fabric's three colours, from the theme of the element it hangs in. */
function tonesOf(host) {
  const theme = getComputedStyle(host);
  const [chroma, hue] = ['--c', '--h'].map((name) => theme.getPropertyValue(name).trim());
  const tones = Object.entries({ deep: 0.13, body: 0.37, lit: 0.55 }).map(([name, lightness]) => [name, colour(`oklch(${lightness} ${chroma} ${hue})`)]);
  return tones.every(([, tone]) => tone) ? Object.fromEntries(tones) : null;
}

/**
 * @param host the `.curtain` element. The canvas is added to it, and
 * `data-cloth` marks it while the fabric is there to see.
 */
export function createCloth(host) {
  if (!window.Worker || !HTMLCanvasElement.prototype.transferControlToOffscreen) return null;
  const tones = tonesOf(host);
  if (!tones) return null;

  const canvas = document.createElement('canvas');
  canvas.className = 'cloth';
  host.append(canvas);
  const worker = new Worker(new URL('./cloth.worker.mjs', import.meta.url), { type: 'module' });
  const offscreen = canvas.transferControlToOffscreen();

  let ready = false;
  let shown = null;
  let hem = null;
  let drawn = '';
  let wave = 0;
  // Touches since the last frame. They have not faded: nobody has seen them yet.
  let touched = 0;

  const remove = () => {
    ready = false;
    worker.terminate();
    canvas.remove();
    delete host.dataset.cloth;
  };
  worker.onmessage = ({ data }) => {
    if (data === 'ready') ready = true;
    else if (data === 'drawn') host.dataset.cloth = '';
    else remove();
  };
  worker.onerror = remove;
  worker.postMessage({ canvas: offscreen, tones }, [offscreen]);

  const follow = (from, to, speed, passed) => {
    const next = from === null ? to : from + (to - from) * (1 - Math.exp(-passed * speed));
    return Math.abs(to - next) < 0.002 ? to : next;
  };

  return {
    /**
     * @param closed 0 with the curtain gathered at the sides, 1 when it covers the stage.
     * @param passed seconds since the last call.
     */
    render(closed, { width, height, passed, now }) {
      // A jump, such as a skipped opening, is travelled rather than cut.
      shown = follow(shown, closed, 18, passed);
      hem = follow(hem, shown, 6, passed);
      wave = Math.min(1, (wave < 0.02 ? 0 : wave * Math.exp(-passed * 2.6)) + touched);
      touched = 0;
      if (!ready) return;

      const rest = width < 641 ? 14 : Math.max(24, width * 0.047);
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const state = `${width}x${height}x${ratio} ${shown.toFixed(4)} ${hem.toFixed(4)} ${wave.toFixed(3)}`;
      if (state === drawn) return;
      drawn = state;

      worker.postMessage({ width, height, ratio, closed: shown, hem, rest, time: (now / 1000) % 1000, wave });
      canvas.dataset.closed = shown.toFixed(3);
      canvas.dataset.wave = wave.toFixed(3);
    },
    /** A hand or a cursor passing over the fabric sets it swaying. */
    touch(x, width, strength) {
      const reach = Math.max(width * 0.047 + 40, (shown ?? 0) * width * 0.5 + 40);
      if (x < reach || x > width - reach) touched += strength;
    },
    remove,
  };
}
