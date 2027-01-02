'use client';

import { useState } from 'react';
import { whatsappUrl } from '@/lib/site.mjs';

/**
 * An empty screen that takes the name of the visitor's project and puts it in
 * the WhatsApp message. Nothing leaves the browser until the button is pressed.
 */
export default function NextScreen({ number, words, button, home }) {
  const [name, setName] = useState('');
  const project = name.trim();
  const message = project ? words.message.replace('{name}', () => project) : home;

  return (
    <>
      <div className="next">
        {/* It only repeats the field below, so screen readers skip it. */}
        <div className="next-screen" data-lit={project ? '' : undefined} aria-hidden="true">
          <span>{words.kicker}</span>
          <strong dir="auto">{project || words.empty}</strong>
        </div>
        <label>
          {words.label}
          <input type="text" value={name} onChange={(event) => setName(event.target.value)} maxLength={32} autoComplete="off" dir={project ? 'auto' : undefined} />
        </label>
      </div>
      <a className="button" href={whatsappUrl(number, message)} target="_blank" rel="noopener">
        {button}
      </a>
    </>
  );
}
