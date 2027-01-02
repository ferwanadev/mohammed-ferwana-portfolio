'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/** The video over the page. It exists only while open, so nothing loads before. */
function Screening({ video, name, closeLabel, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  const close = () => dialog.current.close();

  return (
    <dialog ref={dialog} className="screening" aria-label={name} onClose={onClose} onClick={(event) => event.target === dialog.current && close()}>
      <button type="button" onClick={close}>
        {closeLabel}
      </button>
      <video src={video.src} poster={video.poster} controls autoPlay playsInline />
    </dialog>
  );
}

export default function Watch({ video, name, label, close }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="watch" aria-label={`${label}: ${name}`} onClick={() => setOpen(true)}>
        {label}
      </button>
      {/* Outside the stage, which fades and moves the words this button sits in. */}
      {open && createPortal(<Screening video={video} name={name} closeLabel={close} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
