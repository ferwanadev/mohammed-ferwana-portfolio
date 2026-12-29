import Image from 'next/image';
import Link from 'next/link';
import StageCard from '@/components/stage/StageCard';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import { getContent } from '@/data/content';
import { projects } from '@/data/work.mjs';
import { pathFor } from '@/lib/site.mjs';

export default function ProjectPage({ lang, slug }) {
  const content = getContent(lang);
  const labels = content.projectPage;
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  const text = content.projects[slug];
  const next = projects[(index + 1) % projects.length];
  const { live, code } = project.links;

  return (
    <article>
      <header className="show" style={{ '--h': 8 + project.hue }}>
        <div className="intro-text">
          <h1>{text.name}</h1>
          <p>{text.line}</p>
          {text.note && <p className="note">{text.note}</p>}
          {(live || code) && (
            <p className="project-links">
              {live && (
                <a className="text-link" data-kind="live" href={live} target="_blank" rel="noopener">
                  {labels.live}
                </a>
              )}
              {code && (
                <a className="text-link" data-kind="code" href={code} target="_blank" rel="noopener">
                  {labels.code}
                </a>
              )}
            </p>
          )}
        </div>
        <div className="set">
          <div className="beam" aria-hidden="true" />
          <div className="arch" aria-hidden="true" />
          <div className="podium" aria-hidden="true" />
          <StageCard project={project} index={0} alt={text.alt} priority />
        </div>
      </header>

      <div className="facts">
        <div className="wrap">
          {['problem', 'built', 'role'].map((key) => (
            <section key={key}>
              <h2>{labels[key]}</h2>
              <p>{text[key]}</p>
            </section>
          ))}
          {project.detail && (
            <figure>
              <Image src={project.detail.src} width={project.detail.width} height={project.detail.height} sizes="(max-width: 1280px) 92vw, 1150px" alt={text.detailAlt} />
              {text.note && <figcaption>{text.note}</figcaption>}
            </figure>
          )}
          <details>
            <summary>{labels.technical}</summary>
            <ul>
              {text.technical.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>

      <section className="finale">
        <div className="beam" aria-hidden="true" />
        <h2>{content.end.title}</h2>
        <p>{content.end.text}</p>
        <WhatsAppButton lang={lang} project={text.name} />
        <nav className="onward">
          <Link className="text-link" href={pathFor(lang, next.slug)}>
            {`${labels.next}: ${content.projects[next.slug].name}`}
          </Link>
          <Link className="text-link" href={pathFor(lang)}>
            {labels.back}
          </Link>
        </nav>
      </section>
    </article>
  );
}
