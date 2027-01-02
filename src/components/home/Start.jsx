import { getContent } from '@/data/content';

/** How a project starts, and what the client is promised. */
export default function Start({ lang }) {
  const { steps } = getContent(lang);

  return (
    <section className="start">
      <div className="wrap">
        <h2>
          {/* Each line break is a line of the headline. */}
          {steps.title.split('\n').map((line, i) => (
            <span key={line}>{i ? ` ${line}` : line}</span>
          ))}
        </h2>
        <ol>
          {steps.items.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
