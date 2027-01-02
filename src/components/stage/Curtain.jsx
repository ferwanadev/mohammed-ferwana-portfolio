export const FOLDS = 10;

/** Fabric folds on both sides. Stage.jsx moves them; CSS plays the opening. */
export default function Curtain({ ref }) {
  return (
    <div className="curtain" ref={ref} aria-hidden="true">
      {['left', 'right'].flatMap((side) =>
        Array.from({ length: FOLDS }, (_, i) => (
          <div key={`${side}${i}`} className={`fold ${side}`} style={{ '--i': i, zIndex: FOLDS - i }} />
        )),
      )}
    </div>
  );
}
