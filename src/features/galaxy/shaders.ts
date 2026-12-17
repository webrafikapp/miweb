// Ink dots on paper: normal alpha blending, no glow, no pointer interaction.
export const VERTEX = /* glsl */ `
attribute vec3 aA;
attribute vec3 aB;
attribute vec4 aR;
uniform float uProg, uTime, uSize, uPR;
uniform vec3 uC1, uC2, uC3;
varying vec3 vC;
varying float vA;

vec3 sw(vec3 p, float t) {
  return vec3(
    sin(p.y * 1.7 + t) + sin(p.z * 1.3 - t * .7),
    sin(p.z * 1.5 + t * .8) + sin(p.x * 1.1 + t),
    sin(p.x * 1.9 - t * .6) + sin(p.y * 1.2 + t * .9));
}

void main() {
  float d0 = aR.x * .4;
  float p = clamp((uProg - d0) / .6, 0., 1.);
  p = p * p * (3. - 2. * p);
  vec3 pos = mix(aA, aB, p);
  float b = sin(p * 3.14159);
  pos += sw(pos * .5 + aR.yzw * 4., uTime * .6) * b * (.45 + aR.y * 1.1);
  pos += sw(pos * 1.3 + aR.xyz * 6., uTime * .5) * .01;
  vec4 mv = modelViewMatrix * vec4(pos, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPR * (.55 + aR.z * .8) / -mv.z;
  // mostly ink, about a third Majorelle blue, a few light-blue specks
  vC = aR.w < .66 ? uC1 : (aR.w < .95 ? uC2 : uC3);
  vA = .55 + .45 * aR.z;
}
`

export const FRAGMENT = /* glsl */ `
varying vec3 vC;
varying float vA;
void main() {
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  float a = smoothstep(.5, .32, d);
  gl_FragColor = vec4(vC, a * vA);
}
`
