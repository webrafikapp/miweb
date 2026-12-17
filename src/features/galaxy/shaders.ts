export const VERTEX = /* glsl */ `
attribute vec3 aA;
attribute vec3 aB;
attribute vec4 aR;
uniform float uProg, uTime, uMS, uSize, uPR, uAlpha;
uniform vec3 uMouse, uC1, uC2, uC3;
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
  pos += sw(pos * 1.3 + aR.xyz * 6., uTime * .5) * .012;
  vec3 dm = pos - uMouse;
  float dl = length(dm.xy);
  float f = uMS * exp(-dl * dl * 1.5);
  vec2 n = dm.xy / max(dl, .001);
  pos.xy += n * f * .9;
  pos.z += f * 1.3;
  vec4 mv = modelViewMatrix * vec4(pos, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPR * (.45 + aR.z) * (1. + f * .8) / -mv.z;
  float h = clamp((pos.x + 3.8) / 7.6 + (aR.w - .5) * .35, 0., 1.);
  vC = mix(uC1, uC2, h);
  vC = mix(vC, uC3, clamp(step(.94, aR.y) + f * .7, 0., 1.));
  vA = (.3 + .7 * aR.z) * (1. + b * .6) * .55 * uAlpha;
}
`

export const FRAGMENT = /* glsl */ `
varying vec3 vC;
varying float vA;
void main() {
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  float a = pow(1. - d * 2., 1.6);
  gl_FragColor = vec4(vC * a * vA, 1.);
}
`
