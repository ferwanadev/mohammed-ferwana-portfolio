/**
 * Draws the curtain's fabric with WebGL, away from the main thread: making a
 * WebGL context can stall a slow device for seconds.
 *
 * It takes the canvas first, then one message for every change to draw.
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

let paint = null;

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

/** Sets the fabric up on the canvas and returns how to draw it, or null. */
function weave(canvas, tones) {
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
  Object.entries(tones).forEach(([name, tone]) => gl.uniform3fv(uniform[name], tone));
  canvas.addEventListener('webglcontextlost', () => self.postMessage('failed'));

  return ({ width, height, ratio, closed, hem, rest, time, wave }) => {
    const pixels = [Math.round(width * ratio), Math.round(height * ratio)];
    if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) [canvas.width, canvas.height] = pixels;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uniform.size, width, height);
    gl.uniform1f(uniform.closed, closed);
    gl.uniform1f(uniform.hem, hem);
    gl.uniform1f(uniform.rest, rest);
    gl.uniform1f(uniform.time, time);
    gl.uniform1f(uniform.wave, wave);
    for (const side of [-1, 1]) {
      gl.uniform1f(uniform.side, side);
      gl.drawArrays(gl.TRIANGLES, 0, points.length / 2);
    }
  };
}

let first = true;

self.onmessage = ({ data }) => {
  if (data.canvas) {
    paint = weave(data.canvas, data.tones);
    self.postMessage(paint ? 'ready' : 'failed');
    return;
  }
  paint?.(data);
  // The page hides the flat folds only once there is fabric to see.
  if (paint && first) {
    first = false;
    self.postMessage('drawn');
  }
};
