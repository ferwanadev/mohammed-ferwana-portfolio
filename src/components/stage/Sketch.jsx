/**
 * A screen as a drawing: its layout traced in lines, shown by CSS on a first
 * visit before the real screenshot takes its place.
 *
 * Shapes are in the screenshot's own pixels: [cx, cy, r] is a circle and
 * [x, y, width, height, radius] is a box.
 */
export default function Sketch({ shapes, width, height }) {
  return (
    <>
      <svg className="sketch" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <rect className="ground" width={width} height={height} />
        {shapes.map((shape, i) => {
          const drawing = { key: i, className: 'line', pathLength: 1, style: { '--n': i / shapes.length } };
          if (shape.length === 3) {
            const [cx, cy, r] = shape;
            return <circle {...drawing} key={i} cx={cx} cy={cy} r={r} />;
          }
          const [x, y, w, h, r] = shape;
          return <rect {...drawing} key={i} x={x} y={y} width={w} height={h} rx={r} />;
        })}
      </svg>
      <span className="sweep" aria-hidden="true" />
    </>
  );
}
