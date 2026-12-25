import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

export const CRTShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uDistortion: { value: 0.095 },
    uScanline: { value: 0.1 },
    uGlitch: { value: 0.0 },
    uLightMode: { value: 0.0 },
    uGalleryFocus: { value: 0.0 },
    uEnabled: { value: 1.0 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uDistortion;
    uniform float uScanline;
    uniform float uGlitch;
    uniform float uLightMode;
    uniform float uGalleryFocus;
    uniform float uEnabled;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    vec2 barrelDistort(vec2 uv, float amt) {
      vec2 cc = uv - 0.5;
      float r2 = dot(cc, cc);
      return uv + cc * (r2 * amt + r2 * r2 * amt * 0.35);
    }

    void main() {
      if (uEnabled < 0.5) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }

      float focusClean = smoothstep(0.45, 0.96, uGalleryFocus);
      float overviewMix = clamp(uGalleryFocus / 0.45, 0.0, 1.0);
      vec2 uv = barrelDistort(vUv, uDistortion * mix(1.0, 0.25, overviewMix) * (1.0 - focusClean));

      // VHS horizontal tracking tear ONLY during active transitions (zero idle edge jitter!)
      if (uGlitch > 0.04) {
        float row = floor(uv.y * 190.0);
        float noise = hash(vec2(row, floor(uTime * 30.0))) - 0.5;
        float bandMask = uGlitch * exp(-pow((uv.y - 0.5) * 3.0, 2.0));
        uv.x += noise * 0.028 * bandMask;
      }

      // Outer CRT bezel mask (deep green-black)
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        gl_FragColor = vec4(0.006, 0.024, 0.014, 1.0);
        return;
      }

      // Refined radial RGB chromatic aberration (clean center, zeroed during single-screen reading)
      vec2 fromCenter = uv - 0.5;
      float edgeDist = length(fromCenter);
      float shift = (0.0011 + edgeDist * 0.0024 + uGlitch * 0.006)
        * mix(1.0, 0.55, uLightMode)
        * mix(1.0, 0.10, uGalleryFocus)
        * (1.0 - focusClean);

      float r = texture2D(tDiffuse, vec2(uv.x + shift, uv.y)).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, vec2(uv.x - shift, uv.y)).b;
      vec3 col = vec3(r, g, b);

      // Fine CRT horizontal scanlines (faded out during single-screen reading so text stays razor-sharp)
      float scan = sin(uv.y * 880.0 + uTime * 1.5) * 0.5 + 0.5;
      float scanStrength = mix(uScanline, uScanline * 0.42, uLightMode) * mix(1.0, 0.22, uGalleryFocus) * (1.0 - focusClean);
      col *= 1.0 - scanStrength * (1.0 - scan);

      // Subtle film grain
      float grain = (hash(uv * vec2(640.0, 360.0) + fract(uTime)) - 0.5)
        * (0.022 * mix(1.0, 0.25, uGalleryFocus) * (1.0 - focusClean) + uGlitch * 0.075);
      col += grain;

      // Occasional crisp 1px white horizontal micro-glitch dashes (suppressed during gallery inspection)
      if (uGalleryFocus < 0.35) {
        float dashRow = floor(uv.y * 280.0);
        float dashTick = floor(uTime * 10.0);
        float dashRand = hash(vec2(dashRow, dashTick));
        if (dashRand > 0.9972) {
          float dashStart = hash(vec2(dashRow * 1.7, dashTick + 3.0)) * 0.85;
          float dashLen = 0.012 + hash(vec2(dashRow * 2.3, dashTick)) * 0.028;
          if (uv.x > dashStart && uv.x < dashStart + dashLen) {
            col = mix(col, vec3(0.96, 0.92, 1.0), mix(0.65, 0.35, uLightMode));
          }
        }
      }

      // Soft CRT corner vignette
      vec2 vigUv = uv * (1.0 - uv.yx);
      float vig = clamp(pow(vigUv.x * vigUv.y * 19.0, 0.18), 0.0, 1.0);
      col *= mix(mix(0.62, 0.9, uLightMode), 1.0, vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

export function createCRTPass() {
  return new ShaderPass(CRTShader);
}
