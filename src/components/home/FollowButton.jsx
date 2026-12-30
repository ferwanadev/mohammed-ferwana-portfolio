'use client';

import { useEffect, useRef } from 'react';
import { whatsappUrl } from '@/lib/site.mjs';

/** True while any part of the element is inside the window. */
const inView = (el) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
};

function follow(button, number, home, messages) {
  const root = document.documentElement;
  const stage = document.querySelector('.stage');
  const hero = stage.querySelector('.hero .button');
  const services = document.querySelector('.services');
  const shop = services.querySelector('ul');
  const me = document.querySelector('.me');
  const end = document.querySelector('#talk .button');
  let frame = 0;

  const update = () => {
    frame = 0;
    const h = window.innerHeight;
    const live = root.classList.contains('live');
    const inStage = stage.getBoundingClientRect().bottom > h * 0.55;
    const list = shop.getBoundingClientRect();
    // The first screen, the services and the closing section have their own buttons.
    const past = live ? window.scrollY > h * 0.45 : hero.getBoundingClientRect().bottom < 0;
    const inShop = list.top < h * 0.75 && list.bottom > h * 0.6;
    button.classList.toggle('on', past && !inShop && !inView(end));
    const message = (inStage && live && messages[Number(stage.dataset.scene)]) || home;
    button.href = whatsappUrl(number, message);
    // A dark button over the pale sections, a light one over wine.
    button.classList.toggle('dark', !inStage && (services.getBoundingClientRect().bottom > h - 60 || me.getBoundingClientRect().top < h - 60));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  // The stage reaches its scene a moment after the scroll that asked for it.
  const scene = new MutationObserver(schedule);
  scene.observe(stage, { attributeFilter: ['data-scene'] });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  schedule();

  return () => {
    cancelAnimationFrame(frame);
    scene.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

/** The WhatsApp button that stays within reach once the first screen is passed. */
export default function FollowButton({ number, label, home, messages }) {
  const ref = useRef(null);

  useEffect(() => follow(ref.current, number, home, messages), [number, home, messages]);

  return (
    <a ref={ref} className="button follow" href={whatsappUrl(number, home)} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
        />
      </svg>
      <span>{label}</span>
    </a>
  );
}
