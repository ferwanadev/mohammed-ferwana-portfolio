import Image from 'next/image';
import Stage from '@/components/stage/Stage';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import Services from './Services';
import { getContent } from '@/data/content';
import { projects } from '@/data/work.mjs';

export default function HomePage({ lang }) {
  const content = getContent(lang);
  const { hero, me, steps, end } = content;
  const withText = projects.map((project) => ({ ...project, text: content.projects[project.slug] }));

  return (
    <>
      <Stage
        lang={lang}
        text={content.stage}
        large={withText.filter((project) => project.size === 'large')}
        small={withText.filter((project) => project.size === 'small')}
      >
        <h1>
          {hero.title.split('\n').map((line, i) => (
            <span key={line}>{i ? ` ${line}` : line}</span>
          ))}
        </h1>
        <p>{hero.intro}</p>
        <WhatsAppButton lang={lang} />
      </Stage>

      <Services lang={lang} />

      <section className="me">
        <div className="wrap">
          <div>
            <h2>{me.title}</h2>
            <p>{me.text}</p>
          </div>
          <Image src="/images/portrait-cut.webp" width={640} height={800} sizes="(max-width: 860px) 88vw, 460px" alt={me.alt} />
        </div>
      </section>

      <section className="steps">
        <div className="wrap">
          <h2>{steps.title}</h2>
          <ol>
            {steps.items.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="finale" id="talk">
        <div className="beam" aria-hidden="true" />
        <h2>{end.title}</h2>
        <p>{end.text}</p>
        <WhatsAppButton lang={lang} />
      </section>
    </>
  );
}
