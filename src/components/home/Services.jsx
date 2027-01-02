import { Fragment } from 'react';
import Link from 'next/link';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import { getContent } from '@/data/content';
import { pathFor } from '@/lib/site.mjs';
import Device from './Device';

const PICTURES = '/images/projects/';

// What stands in each window: real screenshots of my own work.
const SCREENS = {
  platform: [
    { kind: 'laptop', src: 'saios-academy.webp' },
    { kind: 'phone', src: 'saios-academy-phone.webp' },
  ],
  system: [{ kind: 'monitor', src: 'teamline.webp' }],
  website: [
    { kind: 'laptop', src: 'pced.webp' },
    { kind: 'phone', src: 'pced-phone.webp' },
  ],
  store: [{ kind: 'laptop', src: 'demo-salla-store.webp', position: '100% 0' }],
};

export default function Services({ lang }) {
  const { services, projects } = getContent(lang);

  return (
    <section className="services">
      <div className="wrap">
        <h2>{services.title}</h2>
        <ul>
          {services.items.map((item, i) => (
            <li key={item.key} className={`w${i + 1}`}>
              <div className="what">
                <p className="time">{item.time}</p>
                <h3>{item.name}</h3>
                <p>{item.line}</p>
              </div>
              <div className="scene" aria-hidden="true">
                {SCREENS[item.key].map((screen) => (
                  <Device key={screen.src} kind={screen.kind} src={PICTURES + screen.src} position={screen.position} />
                ))}
              </div>
              <div className="act">
                <WhatsAppButton lang={lang} want={item.want} label={item.ask} className="ask" />
                <span>
                  {services.from}{' '}
                  {item.proof.map((slug, j) => (
                    <Fragment key={slug}>
                      {j ? ` ${services.and}` : ''}
                      <Link href={pathFor(lang, slug)}>{services.proofNames[slug] ?? projects[slug].name}</Link>
                    </Fragment>
                  ))}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="note">{services.note}</p>
      </div>
    </section>
  );
}
