/**
 * The curtain as real fabric: two pieces of cloth with folds, drawn with WebGL.
 *
 * It only redraws while something moves, so it costs nothing while the curtain
 * hangs still. Where WebGL is missing, createCloth() returns null and the CSS
 * folds stay as they are.
 */
const COLUMNS = 200;
const ROWS = 36;
const FOLDS = 9;

const VERTEX = `
attribute vec2 uv;
uniform vec2 size;
uniform float side, closed, hem, rest, time, wave;
varying vec2 at;
varying float tilt;

void main() {
  float u = uv.x;
  float v = uv.y;
  // The hem trails behind the rail while the curtain travels, either way.
  float moving = clamp(abs(hem - closed) * 6.0, 0.0, 1.0);
  float row = mix(closed, hem, v * v);
  float reach = mix(rest, size.x * 0.5 + 10.0, row);
  float gathered = 1.0 - clamp(reach / (size.x * 0.5), 0.0, 1.0);
  float depth = mix(12.0, 30.0, gathered);
  float phase = u * ${FOLDS}.0 * 6.28318 + sin(v * 3.2) * 0.5;
  float swell = (sin(v * 7.0 - time * 6.0 + u * 5.0) * wave * 26.0 + sin(v * 5.0 - time * 4.0) * moving * 16.0) * u * v;
  float x = u * reach + sin(phase) * min(depth * 0.3, reach / 60.0) + swell;
  float px = side < 0.0 ? x - 6.0 : size.x + 6.0 - x;
  float py = v * (size.y + 24.0) - 12.0 + sin(phase) * 5.0 * v * v;
  at = vec2(u, v);
  tilt = cos(phase + swell * 0.06) * clamp(depth * ${FOLDS}.0 * 6.28318 / max(reach, 1.0) * 0.55, 0.5, 1.5) * side;
  gl_Position = vec4(px / size.x * 2.0 - 1.0, 1.0 - py / size.y * 2.0, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;
uniform vec3 deep, body, lit;
varying vec2 at;
varying float tilt;

void main() {
  vec3 normal = normalize(vec3(tilt, 0.0, 1.0));
  float light = max(dot(normal, normalize(vec3(-0.45, 0.2, 0.87))), 0.0);
  vec3 colour = mix(deep, body, smoothstep(0.05, 0.85, light));
  colour = mix(colour, lit, pow(light, 9.0) * 0.8);
  // Darker under the rail and near the floor, as the flat folds were.
  float shade = mix(0.5, 1.0, smoothstep(0.0, 0.24, at.y)) * mix(1.0, 0.62, smoothstep(0.7, 1.0, at.y));
  shade *= mix(1.0, 0.72, smoothstep(0.965, 1.0, at.x));
  gl_FragColor = vec4(colour * shade, 1.0);
}
`;

/** Any CSS colour as three numbers from 0 to 1, or null if the canvas cannot read it. */
function colour(value) {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.canvas.width = probe.canvas.height = 1;
  probe.fillStyle = '#010203';
  probe.fillStyle = value;
  if (probe.fillStyle === '#010203') return null;
  probe.fillRect(0, 0, 1, 1);
  return [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map((part) => part / 255);
}

function program(gl) {
  const made = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  });
  gl.linkProgram(made);
  return gl.getProgramParameter(made, gl.LINK_STATUS) ? made : null;
}

/** Two triangles for every cell of the cloth. */
function mesh() {
  const points = [];
  const corner = (i, j) => points.push(i / COLUMNS, j / ROWS);
  for (let i = 0; i < COLUMNS; i += 1) {
    for (let j = 0; j < ROWS; j += 1) {
      corner(i, j);
      corner(i + 1, j);
      corner(i, j + 1);
      corner(i + 1, j);
      corner(i + 1, j + 1);
      corner(i, j + 1);
    }
  }
  return new Float32Array(points);
}

/**
 * @param host the `.curtain` element. The canvas is added to it.
 * @param onLost called if the browser takes the WebGL context away.
 */
export function createCloth(host, onLost) {
  const canvas = document.createElement('canvas');
  canvas.className = 'cloth';
  const gl = canvas.getContext('webgl', { antialias: true, premultipliedAlpha: true });
  const linked = gl && program(gl);
  if (!linked) return null;

  gl.useProgram(linked);
  const points = mesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(linked, 'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  const uniform = Object.fromEntries(['size', 'side', 'closed', 'hem', 'rest', 'time', 'wave', 'deep', 'body', 'lit'].map((name) => [name, gl.getUniformLocation(linked, name)]));

  const theme = getComputedStyle(host);
  const [chroma, hue] = ['--c', '--h'].map((name) => theme.getPropertyValue(name).trim());
  const tones = [
    ['deep', 0.13],
    ['body', 0.37],
    ['lit', 0.55],
  ].map(([name, lightness]) => [name, colour(`oklch(${lightness} ${chroma} ${hue})`)]);
  if (tones.some(([, tone]) => !tone)) return null;
  tones.forEach(([name, tone]) => gl.uniform3fv(uniform[name], tone));

  host.append(canvas);
  canvas.addEventListener('webglcontextlost', () => {
    canvas.remove();
    onLost();
  });

  let shown = null;
  let hem = null;
  let drawn = '';
  let wave = 0;

  const follow = (from, to, speed, passed) => {
    const next = from === null ? to : from + (to - from) * (1 - Math.exp(-passed * speed));
    return Math.abs(to - next) < 0.002 ? to : next;
  };

  return {
    /**
     * @param closed 0 with the curtain gathered at the sides, 1 when it covers the stage.
     * @param passed seconds since the last call.
     */
    render(closed, { width, height, passed, now }) {
      // A jump, such as a skipped opening, is travelled rather than cut.
      shown = follow(shown, closed, 18, passed);
      hem = follow(hem, shown, 6, passed);
      wave = wave < 0.02 ? 0 : wave * Math.exp(-passed * 2.6);

      const rest = width < 641 ? 14 : Math.max(24, width * 0.047);
      const state = `${width}x${height} ${shown.toFixed(4)} ${hem.toFixed(4)} ${wave.toFixed(3)}`;
      if (state === drawn) return;
      drawn = state;

      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const pixels = [Math.round(width * ratio), Math.round(height * ratio)];
      if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) [canvas.width, canvas.height] = pixels;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniform.size, width, height);
      gl.uniform1f(uniform.closed, shown);
      gl.uniform1f(uniform.hem, hem);
      gl.uniform1f(uniform.rest, rest);
      gl.uniform1f(uniform.time, (now / 1000) % 1000);
      gl.uniform1f(uniform.wave, wave);
      for (const side of [-1, 1]) {
        gl.uniform1f(uniform.side, side);
        gl.drawArrays(gl.TRIANGLES, 0, points.length / 2);
      }
      canvas.dataset.closed = shown.toFixed(3);
      canvas.dataset.wave = wave.toFixed(3);
    },
    /** A hand or a cursor passing over the fabric sets it swaying. */
    touch(x, width, strength) {
      const reach = Math.max(width * 0.047 + 40, (shown ?? 0) * width * 0.5 + 40);
      if (x < reach || x > width - reach) wave = Math.min(1, wave + strength);
    },
    remove() {
      canvas.remove();
    },
  };
}
