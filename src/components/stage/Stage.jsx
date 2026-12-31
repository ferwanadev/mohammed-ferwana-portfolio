'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { pathFor } from '@/lib/site.mjs';
import { FOLLOW, SCENES, cardPose, clamp, ease, mix, sceneAt, scrollForScene, smooth } from '@/lib/stageMath.mjs';
import Curtain, { FOLDS } from './Curtain';
import StageCard from './StageCard';
import { createCloth } from './cloth.mjs';
import Watch from './Watch';
import { canWrite, createWriter } from './writer.mjs';

const STACKED = '(max-aspect-ratio: 1/1), (max-width: 640px)';
/** The headline waits for the screens to come close, then is written. */
const HERO_WAIT = 1900;
/** When the curtain, the camera and the drawing of the first screen have finished. */
const INTRO_END = 3200;
const OPENING_INPUTS = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll'];

function wallColours(shift, scene) {
  const hue = 8 + shift;
  const dim = scene % 2 ? 0.03 : 0;
  const colour = (light, chroma) => `oklch(${light.toFixed(3)} ${chroma.toFixed(3)} ${hue})`;
  return {
    '--wall-1': colour(0.6 - dim, 0.152),
    '--wall-2': colour(0.4 - dim, 0.145),
    '--wall-3': colour(0.225, 0.116),
    '--floor-1': colour(0.3, 0.123),
    '--floor-2': colour(0.15, 0.087),
  };
}

function startStage(stage) {
  const pin = stage.querySelector('.pin');
  const all = (selector) => [...stage.querySelectorAll(selector)];
  const walls = all('.wall');
  const beams = all('.beam');
  const words = all('.words');
  const buttons = all('.stage-index button');
  const folds = all('.fold');
  const centred = all('[data-centre]');
  const arch = stage.querySelector('.arch');
  const trio = stage.querySelector('.trio');
  const trioItems = all('.trio li');
  const cards = all('.card').map((el) => ({
    el,
    shade: el.querySelector('.shade'),
    tour: el.querySelector('.tour'),
    mobile: el.querySelector('.mobile'),
    gaps: [...el.querySelectorAll('.gap')],
    parts: [...el.querySelectorAll('.part')].map((part) => ({ part, lift: Number(part.dataset.lift) })),
  }));
  const flip = document.documentElement.dir === 'rtl' ? 1 : -1;
  const stackedQuery = window.matchMedia(STACKED);
  const pointer = { x: 0, y: 0, goalX: 0, goalY: 0 };
  const started = performance.now();
  let progress = null;
  let previous = started;
  let frame = 0;
  // What is on the page now, so it is only written again when it changes.
  let hung = '';
  let shownScene = null;

  const root = document.documentElement;
  const rtl = flip === 1;
  const writer = (box, heading, pace) =>
    createWriter(
      box,
      [
        { element: box.querySelector(heading), duration: pace[0] },
        { element: box.querySelector('p'), duration: pace[1] },
      ],
      { rtl },
    );
  // The headline is written on the first visit only, each project when it is first reached.
  const hero = canWrite() && root.classList.contains('intro') ? writer(words[0], 'h1', [550, 750]) : null;
  const writers = canWrite() ? words.map((box, i) => (i === 0 ? hero : writer(box, 'h2', [300, 650]))) : [];
  let first = true;

  // The curtain as fabric where the browser can draw it, the flat folds where it cannot.
  const curtain = stage.querySelector('.curtain');
  const cloth = createCloth(curtain);
  /** How closed the opening is. CSS plays it, so it is read from the first fold. */
  const opened = () => clamp((new DOMMatrix(getComputedStyle(folds[0]).transform).a - 0.1) / 0.9);

  /** Adds a picture of a site the first time its project is reached. */
  function loadPicture(holder) {
    if (holder.firstElementChild) return;
    const picture = document.createElement('img');
    picture.alt = '';
    picture.decoding = 'async';
    picture.src = holder.dataset.src;
    holder.append(picture);
  }

  const loaded = (holder) => Boolean(holder.firstElementChild?.complete && holder.firstElementChild.naturalHeight);

  const goal = () => {
    const rect = stage.getBoundingClientRect();
    return clamp(-rect.top / (rect.height - pin.clientHeight));
  };

  function hang(gap, width) {
    const rest = width < 641 ? 14 : Math.max(24, width * 0.047);
    const step = mix(rest, width / 2 + 8, gap) / FOLDS;
    const full = width * 0.05 + 34;
    folds.forEach((fold, n) => {
      const i = n % FOLDS;
      const right = n >= FOLDS;
      const x = right ? width - (i + 1.55) * step : i * step;
      fold.style.transform = `translate3d(${x}px,0,0) scaleX(${(step * 1.55) / full})`;
    });
  }

  function draw(now) {
    frame = requestAnimationFrame(draw);
    const passed = Math.max(0, now - previous) / 1000;
    previous = now;
    const target = goal();
    progress = progress === null || Math.abs(target - progress) < 0.0004 ? target : mix(progress, target, ease(passed, FOLLOW));
    pointer.x = mix(pointer.x, pointer.goalX, ease(passed, 3.7));
    pointer.y = mix(pointer.y, pointer.goalY, ease(passed, 3.7));

    const time = (now - started) / 1000;
    const width = pin.clientWidth;
    const height = pin.clientHeight;
    const stacked = stackedQuery.matches;
    const { scene, exit } = sceneAt(progress);
    const opening = clamp(1 - scene);
    const small = clamp(scene - (SCENES - 2));

    walls.forEach((wall, i) => {
      wall.style.opacity = i === 0 ? 1 : clamp(scene - i + 1);
    });
    beams.forEach((beam, i) => {
      beam.style.opacity = 0.85 + 0.15 * Math.sin(time * 0.7 + i * 2);
      beam.style.transform = `rotate(${flip * ((i ? -9 : 5) + Math.sin(time * 0.28 + i * 2) * 4) + pointer.x * (i ? 6 : -6)}deg)`;
    });
    centred.forEach((el) => {
      el.style.transform = stacked ? '' : `translate3d(${flip * small * width * Number(el.dataset.centre)}px,0,0)`;
    });
    // The last scene has text where the arch stands, and on phones the podium too.
    centred.forEach((el) => {
      el.style.opacity = el === arch || stacked ? 1 - small : 1;
    });
    // The opening belongs to CSS, so the script leaves the folds alone until it ends.
    const folding = root.classList.contains('intro') ? '' : `${exit} ${width}`;
    if (folding && folding !== hung) hang(exit, width);
    hung = folding;
    cloth?.render(folding ? exit : opened(), { width, height, passed, now });

    cards.forEach(({ el, shade, gaps, parts, tour, mobile }, index) => {
      // Once a screen is settled in front and its words are written, it scrolls
      // through its own site, and the phone version steps up beside it.
      const away = Math.abs(scene - index - 1);
      const writing = words[index + 1].dataset.writing;
      const settled = away < 0.25 && writing !== 'held' && writing !== 'writing';
      [tour, mobile].forEach((holder) => holder && away < 0.5 && loadPicture(holder));
      if (tour) el.toggleAttribute('data-touring', settled && loaded(tour));
      if (mobile) el.toggleAttribute('data-front', settled && loaded(mobile));

      const pose = cardPose({ index, scene, width, height, stacked });
      el.style.visibility = pose.visible ? 'visible' : 'hidden';
      if (!pose.visible) return;
      const float = Math.sin(time * 0.75 + index) * 5;
      el.style.transform = `translate(-50%,-50%) translate3d(${flip * pose.x}px,${pose.y + float}px,${pose.z}px) rotateX(${pointer.y * -5}deg) rotateY(${flip * pose.rotateY + pointer.x * 10}deg) rotateZ(${flip * pose.rotateZ}deg)`;
      el.style.zIndex = pose.offset < -0.5 ? 1 : 5 - index;
      shade.style.opacity = mix(clamp(pose.offset * 0.5, 0, 0.8), index * 0.17, opening);
      // Parts of the interface lift off the screen when it reaches the front.
      const lifted = smooth(clamp(1 - Math.abs(pose.offset) * 1.7)) * (1 - opening) + opening * (index === 0 ? 0.45 : 0);
      gaps.forEach((gap) => {
        gap.style.opacity = clamp(lifted * 4);
      });
      parts.forEach(({ part, lift }, j) => {
        part.style.opacity = lifted > 0.01 ? 1 : 0;
        part.style.transform = `translateZ(${lifted * lift * (stacked ? 0.45 : 1) + lifted * Math.sin(time * 0.9 + j * 1.6) * 6}px)`;
      });
    });

    words.forEach((el, i) => {
      const distance = scene - i;
      const seen = clamp(1 - Math.abs(distance) * 2.7);
      el.style.opacity = seen;
      el.style.pointerEvents = seen > 0.5 ? 'auto' : 'none';
      // A block the page already opens on is shown whole. The others are written as they arrive.
      const own = i > 0 && writers[i];
      if (own && first && seen > 0.3) own.finish();
      else if (own && seen > 0.3) own.start(now);
      else if (own && own.started && seen === 0) own.finish();
      writers[i]?.step(now);
      el.style.transform = `translate3d(0,calc(${stacked ? '0px' : '-50%'} + ${-distance * 110}px),0)`;
    });

    const shown = smooth(clamp((small - 0.35) / 0.65));
    trio.style.opacity = shown;
    trio.style.pointerEvents = shown > 0.5 ? 'auto' : 'none';
    trioItems.forEach((item, i) => {
      item.style.transform = `translate3d(0,${(1 - shown) * (60 + i * 45)}px,0)`;
    });

    first = false;

    const near = Math.round(scene);
    if (near !== shownScene) {
      shownScene = near;
      stage.dataset.scene = near;
      buttons.forEach((button, i) => button.setAttribute('aria-current', near === i + 1));
    }
  }

  const goTo = (scene, behavior) =>
    window.scrollTo({
      top: stage.offsetTop + scrollForScene(scene) * (stage.offsetHeight - pin.clientHeight),
      behavior,
    });

  let lastX = null;
  const onPointer = (event) => {
    const moved = lastX === null ? 0 : Math.abs(event.clientX - lastX);
    lastX = event.clientX;
    cloth?.touch(event.clientX, pin.clientWidth, event.type === 'pointerdown' ? 0.7 : Math.min(0.3, moved / 150));
    if (event.pointerType !== 'mouse') return;
    pointer.goalX = event.clientX / window.innerWidth - 0.5;
    pointer.goalY = event.clientY / window.innerHeight - 0.5;
  };
  const onClick = (event) => {
    const button = event.target.closest('.stage-index button');
    if (button) goTo(Number(button.dataset.scene), 'smooth');
    const card = event.target.closest('.card');
    if (card && !event.defaultPrevented) stage.querySelector(`[data-project-link="${card.dataset.index}"]`)?.click();
  };
  // Keyboard users reach links in scenes that are not on show. Bring them forward.
  const onFocus = (event) => {
    const holder = event.target.closest('[data-scene-holder]');
    if (!holder || !event.target.matches(':focus-visible')) return;
    const scene = Number(holder.dataset.sceneHolder);
    if (Math.abs(sceneAt(goal()).scene - scene) > 0.05) goTo(scene, 'instant');
    writers[scene]?.finish();
  };

  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  const endIntro = () => root.classList.remove('intro');
  const introTimer = setTimeout(endIntro, INTRO_END);
  // A visitor who moves, taps or types gets the whole page at once.
  const skip = () => {
    OPENING_INPUTS.forEach((type) => window.removeEventListener(type, skip));
    clearTimeout(introTimer);
    hero?.finish();
    endIntro();
  };
  if (root.classList.contains('intro')) {
    if (window.scrollY > 0) skip();
    else {
      OPENING_INPUTS.forEach((type) => window.addEventListener(type, skip, { passive: true }));
      hero?.start(started, HERO_WAIT);
    }
  }

  observer.observe(stage);
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });
  stage.addEventListener('click', onClick);
  stage.addEventListener('focusin', onFocus);
  stage.dataset.ready = '';

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(introTimer);
    OPENING_INPUTS.forEach((type) => window.removeEventListener(type, skip));
    writers.forEach((item) => item?.finish());
    cards.forEach(({ el, tour, mobile }) => {
      el.removeAttribute('data-touring');
      el.removeAttribute('data-front');
      tour?.replaceChildren();
      mobile?.replaceChildren();
    });
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    cloth?.remove();
    stage.removeEventListener('click', onClick);
    stage.removeEventListener('focusin', onFocus);
  };
}

export default function Stage({ lang, text, large, small, children }) {
  const ref = useRef(null);

  useEffect(() => {
    // Without `live` the stage is a normal, still page: reduced motion or no script.
    if (!document.documentElement.classList.contains('live')) return undefined;
    return startStage(ref.current);
  }, []);

  return (
    <section className="stage" ref={ref}>
      <div className="pin">
        {[0, ...large.map((project) => project.hue), small[0].hue].map((hue, i) => (
          <div key={i} className="wall" style={wallColours(hue, i)} aria-hidden="true" />
        ))}
        <div className="arch" data-centre="0.16" aria-hidden="true" />
        <div className="podium" data-centre="0.15" aria-hidden="true" />
        <div className="beam" aria-hidden="true" />
        <div className="beam" aria-hidden="true" />
        <div className="pool" data-centre="0.15" aria-hidden="true" />

        <div className="words hero" data-scene-holder="0" style={{ '--row': 1 }}>
          {children}
        </div>

        {large.map((project, i) => (
          <StageCard key={project.slug} project={project} index={i} alt={project.text.alt} priority={i === 0} />
        ))}
        {large.map((project, i) => (
          <div key={project.slug} className="words" data-scene-holder={i + 1} style={{ '--row': i + 2 }}>
            <h2>{project.text.name}</h2>
            <p>{project.text.stageLine}</p>
            <Link className="text-link" href={pathFor(lang, project.slug)} data-project-link={i} aria-label={`${text.open}: ${project.text.name}`}>
              {text.open}
            </Link>
            {project.videos?.[lang] && <Watch video={project.videos[lang]} name={project.text.name} label={text.watch} close={text.close} />}
          </div>
        ))}

        <div className="trio" data-scene-holder={SCENES - 1}>
          <h2>{text.more}</h2>
          <ul>
            {small.map((project) => (
              <li key={project.slug}>
                <Link href={pathFor(lang, project.slug)}>
                  <span className="frame">
                    <Image src={project.image.src} width={project.image.width} height={project.image.height} sizes="(max-aspect-ratio: 1/1) 40vw, 27vw" alt={project.text.alt} />
                  </span>
                  <span className="caption">
                    <strong>{project.text.name}</strong>
                    <span>{project.text.line}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <nav className="stage-index" aria-label={text.index}>
          {[...large.map((project) => project.text.short), text.more].map((label, i) => (
            <button key={label} type="button" data-scene={i + 1}>
              {label}
            </button>
          ))}
        </nav>
        <Curtain />
      </div>
    </section>
  );
}
