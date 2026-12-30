import { openingTiles } from './openingTiles.mjs';

const OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const SOFT = 'cubic-bezier(0.45, 0, 0.15, 1)';
const LANDING = 'cubic-bezier(0.3, 0.05, 0.15, 1)';
const FLAT = 'rotateY(0deg) rotateX(0deg) scale(1)';
/** A slow picture is not waited for: the page appears without the opening. */
const PICTURE_WAIT = 1200;
const PIECES_LAND = 2060;
const END = 3110;
/**
 * The show runs at twice the pace the timings here are written in, so the SAIOS
 * picture is whole within a second. It is the largest thing on the first screen.
 */
const SPEED = 2;

const percent = (value) => `${value * 100}%`;

function add(parent, className, style) {
  const el = document.createElement('div');
  el.className = className;
  el.setAttribute('aria-hidden', 'true');
  if (style) Object.assign(el.style, style);
  parent.append(el);
  return el;
}

function crop(url, [x, y, w, h], radius) {
  return {
    left: percent(x / 1600),
    top: percent(y / 900),
    width: percent(w / 1600),
    height: percent(h / 900),
    borderRadius: radius,
    backgroundImage: `url(${url})`,
    backgroundSize: `${percent(1600 / w)} ${percent(900 / h)}`,
    backgroundPosition: `${percent(x / (1600 - w))} ${percent(y / (900 - h))}`,
  };
}

/**
 * The opening: an empty copper frame waits in the dark, the SAIOS screen comes
 * together in it, and the other screens slide out from behind.
 * The words appear through CSS, so they never wait for this.
 *
 * @returns stop() ends the opening at once, removes what it added and calls `onEnd`.
 */
export function playOpening(stage, { flip, stacked, onEnd }) {
  const animations = [];
  const added = [];
  const timers = [];
  let done = false;

  const stop = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    // Cancelled rather than finished: the page's own styles must apply again.
    animations.forEach((animation) => animation.cancel());
    added.forEach((el) => el.remove());
    delete stage.dataset.opening;
    INPUTS.forEach((type) => window.removeEventListener(type, stop));
    onEnd();
  };
  const INPUTS = ['wheel', 'touchstart', 'keydown', 'scroll'];
  INPUTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));

  const go = (el, frames, options) => animations.push(el.animate(frames, { fill: 'both', easing: OUT, ...options }));
  const fade = (el, to, duration, delay) => go(el, [{ opacity: 0 }, { opacity: to }], { duration, delay, easing: 'linear' });
  /** Moves an element from somewhere else to where the stage script holds it. */
  const from = (el, transform, options) => go(el, [{ transform }, { transform: 'translate3d(0,0,0)' }], { composite: 'add', ...options });

  function play() {
    const pin = stage.querySelector('.pin');
    const [card, ...others] = stage.querySelectorAll('.card');
    const face = card.querySelector('.face');
    const k = stacked ? 0.55 : 1;
    const near = stacked ? 0.8 : 0.62;
    const softCorner = stacked ? '5px' : '10px';

    go(pin, [{ opacity: 0.94 }, { opacity: 0.82, offset: 0.55 }, { opacity: 0 }], { duration: 2800, easing: 'ease-in-out', pseudoElement: '::after' });
    go(stage.querySelector('.curtain'), [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 2700, easing: 'linear' });
    fade(face, 1, 420, 1480);
    fade(card.querySelector('.reflection'), 0.34, 500, 1800);
    // The lifted parts of the interface stay away until the pieces have landed.
    card.querySelectorAll('.part, .gap').forEach((el) =>
      animations.push(el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: PIECES_LAND })),
    );

    const base = add(card, 'opening-base');
    face.before(base);
    added.push(base);

    const tiles = openingTiles.map(({ place, radius, from: [x, y, z], turn, delay }, i) => {
      // Nothing crosses the words: they stand to the side on a computer and below on a phone.
      const a = (stacked ? x : (x > 0 ? x * 0.5 : x) * flip) * k * near;
      const b = (stacked && y > 60 ? -y * 1.3 : y) * k * near;
      const star = i === 0;
      const tile = add(card, star ? 'opening-tile star' : 'opening-tile', crop(face.currentSrc || face.src, place, radius === 'soft' ? softCorner : radius));
      go(
        tile,
        [
          { opacity: 0.01, transform: `translate3d(${a}px,${b}px,${z * k * 0.6}px) rotateY(${turn}deg) rotateX(${turn / 2}deg) scale(${star ? 1.5 : 1.15})` },
          { opacity: 1, offset: 0.2 },
          { opacity: 1, offset: 0.8, transform: `translate3d(${a * -0.012}px,${b * -0.012}px,${star ? 60 : 24}px) ${FLAT}` },
          { opacity: 1, transform: `translate3d(0px,0px,1px) ${FLAT}` },
        ],
        { duration: star ? 1150 : 900, delay, easing: LANDING },
      );
      return tile;
    });
    added.push(...tiles, add(card, 'opening-sweep'));
    // Once they have landed, the real screen is there in their place.
    timers.push(setTimeout(() => [...tiles, base].forEach((el) => { el.hidden = true; }), PIECES_LAND / SPEED));

    others.forEach((el, i) => {
      from(el, `translate3d(${flip * (330 + i * 220) * k}px,0,-40px)`, { duration: 1000, delay: 1800 + i * 110 });
      fade(el, 1, 260, 1800 + i * 110);
    });
    from(card, 'translate3d(0,0,-160px) rotateY(-14deg)', { duration: 2600, easing: SOFT });

    // From here the animations hold the start of the show, not the style sheet.
    animations.forEach((animation) => { animation.playbackRate = SPEED; });
    stage.dataset.opening = '';
    timers.push(setTimeout(stop, END / SPEED));
  }

  // Someone who has already moved down the page does not want a show.
  if (window.scrollY > 0) stop();
  else {
    const slow = new Promise((resolve, reject) => timers.push(setTimeout(reject, PICTURE_WAIT)));
    Promise.race([stage.querySelector('.card .face').decode(), slow]).then(() => {
      if (!done) play();
    }, stop);
  }

  return stop;
}
