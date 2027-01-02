import Image from 'next/image';
import Sketch from './Sketch';

const percent = (value) => `${value * 100}%`;
const RADIUS = { card: 'var(--part-radius)', circle: '50%', pill: '99px' };

function box({ x, y, w, h }, image) {
  return {
    left: percent(x / image.width),
    top: percent(y / image.height),
    width: percent(w / image.width),
    height: percent(h / image.height),
  };
}

/**
 * One project screen with its metal frame, reflection and lifted parts.
 * The image file is used as it is, because the reflection and the lifted parts
 * reuse the same download.
 */
export default function StageCard({ project, index, alt, priority }) {
  const { image, crops, blank } = project;
  const url = `url(${image.src})`;

  return (
    <div className="card" data-index={index} data-sketch={project.sketch ? '' : undefined} style={{ '--i': index, '--row': index + 2, aspectRatio: image.width / image.height }}>
      <div className="reflection" style={{ backgroundImage: url }} aria-hidden="true" />
      <div className="edge" aria-hidden="true" />
      <div className="rim" aria-hidden="true" />
      <Image className="face" src={image.src} width={image.width} height={image.height} alt={alt} preload={priority} fetchPriority={priority ? 'high' : undefined} unoptimized />
      {blank && crops.map((crop) => <div key={`gap${crop.x}`} className="gap" style={{ ...box(crop, image), background: blank, borderRadius: RADIUS[crop.shape] }} aria-hidden="true" />)}
      {crops.map((crop) => (
        <div
          key={`part${crop.x}`}
          className="part"
          data-lift={crop.lift}
          aria-hidden="true"
          style={{
            ...box(crop, image),
            '--lift': `${crop.lift}px`,
            backgroundImage: url,
            backgroundSize: `${percent(image.width / crop.w)} ${percent(image.height / crop.h)}`,
            backgroundPosition: `${percent(crop.x / (image.width - crop.w))} ${percent(crop.y / (image.height - crop.h))}`,
            borderRadius: RADIUS[crop.shape],
          }}
        />
      ))}
      {/* The stage script puts these pictures in when the visitor reaches the project. */}
      {project.long && <div className="tour" data-src={project.long} aria-hidden="true" />}
      {project.sketch && <Sketch shapes={project.sketch} width={image.width} height={image.height} />}
      <div className="shade" aria-hidden="true" />
      {project.mobile && <div className="mobile" data-src={project.mobile} aria-hidden="true" />}
    </div>
  );
}
