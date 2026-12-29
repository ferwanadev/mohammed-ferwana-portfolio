import Image from 'next/image';

/**
 * A screen with its body around one real screenshot. The text beside it says
 * what it shows, so the picture itself is silent to screen readers.
 */
export default function Device({ kind, src, position }) {
  if (kind === 'phone') {
    return (
      <div className="device d-phone">
        <Image src={src} alt="" width={520} height={1125} sizes="(max-width: 860px) 24vw, 170px" />
      </div>
    );
  }

  return (
    <div className={`device d-${kind}`}>
      <div className="d-lid">
        <Image src={src} alt="" width={1600} height={900} sizes="(max-width: 860px) 84vw, 540px" style={position ? { objectPosition: position } : undefined} />
      </div>
      {kind === 'laptop' ? (
        <div className="d-deck" />
      ) : (
        <>
          <div className="d-neck" />
          <div className="d-foot" />
        </>
      )}
    </div>
  );
}
