import Image from 'next/image';
import Stage from '@/components/stage/Stage';
import { siteMetadata } from '@/data/siteMetadata';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import FollowButton from './FollowButton';
import NextScreen from './NextScreen';
import Services from './Services';
import Start from './Start';
import { getContent } from '@/data/content';
import { projects } from '@/data/work.mjs';

export default function HomePage({ lang }) {
  const content = getContent(lang);
  const { hero, me, end, whatsapp } = content;
  const withText = projects.map((project) => ({ ...project, text: content.projects[project.slug] }));

  const large = withText.filter((project) => project.size === 'large');
  // One message for each scene of the stage: the first and the last are general.
  const messages = [
    whatsapp.home,
    ...large.map(({ slug, text }) => whatsapp.project.replace('{name}', whatsapp.names[slug] ?? text.name)),
    whatsapp.home,
  ];

  return (
    <>
      <Stage
        lang={lang}
        text={content.stage}
        large={large}
        small={withText.filter((project) => project.size === 'small')}
      >
        <h1>
          {hero.title.split('\n').map((line, i) => (
            <span key={line}>
              {i ? ' ' : null}
              <b>{line}</b>
            </span>
          ))}
        </h1>
        <p>{hero.intro}</p>
        <WhatsAppButton lang={lang} />
      </Stage>

      <Services lang={lang} />

      <Start lang={lang} />

      <section className="me">
        <div className="wrap">
          <div>
            <h2>{me.title}</h2>
            <p>{me.text}</p>
          </div>
          <Image src="/images/portrait-cut.webp" width={640} height={800} sizes="(max-width: 860px) 88vw, 460px" alt={me.alt} />
        </div>
      </section>

      <section className="finale" id="talk">
        <div className="beam" aria-hidden="true" />
        <h2>{end.title}</h2>
        <p>{end.text}</p>
        <NextScreen number={siteMetadata.whatsapp} words={end.screen} button={whatsapp.button} home={whatsapp.home} />
      </section>

      <FollowButton number={siteMetadata.whatsapp} label={whatsapp.button} home={whatsapp.home} messages={messages} />
    </>
  );
}
