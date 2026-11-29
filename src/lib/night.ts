// The "night" pattern: a printed night sky with a crescent moon, stars, sparkles and a low horizon.
// Same printed look as the tiles (wobbly edges, grain), and drawn from a seed (the post's slug),
// so the sky is the same every build. The page component (theme colours) and the share image
// (fixed colours) both read it from here.
import { filtersSvg } from './tiles';

export type NightVariant = 'card' | 'banner' | 'og';
export type NightTone = 'star' | 'amber' | 'pink';

export const nightSizes: Record<NightVariant, { w: number; h: number }> = {
  card: { w: 400, h: 240 },
  banner: { w: 1200, h: 240 },
  og: { w: 480, h: 630 },
};

export const nightPalette = {
  light: { ground: '#22305a', hill: '#18213f', ink: '#0b0f1a', moon: '#f3dca2', star: '#f1e9d6', amber: '#e3a64d', pink: '#e3a3b3' },
  dark: { ground: '#121829', hill: '#0b0f1b', ink: '#05070c', moon: '#cdb27a', star: '#cfc6b0', amber: '#b98638', pink: '#b87689' },
} as const;

function seedOf(s: string) {
  let h = 2166136261 ^ s.length;
  for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 16777619); }
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v: number) => Math.round(v * 100) / 100;

const circle = (cx: number, cy: number, r: number) =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
const sparkle = (cx: number, cy: number, r: number) =>
  `M${n(cx)} ${n(cy - r)}Q${n(cx)} ${n(cy)} ${n(cx + r)} ${n(cy)}Q${n(cx)} ${n(cy)} ${n(cx)} ${n(cy + r)}Q${n(cx)} ${n(cy)} ${n(cx - r)} ${n(cy)}Q${n(cx)} ${n(cy)} ${n(cx)} ${n(cy - r)}Z`;

export interface NightScene {
  w: number; h: number;
  moon: { d: string; bite: string };
  hill: string;
  stars: { d: string; tone: NightTone; printed: boolean }[];
}

export function night(variant: NightVariant, seed: string): NightScene {
  const { w, h } = nightSizes[variant];
  const rand = rng(seedOf(`${seed}:${variant}:night`));
  const tall = h > w;

  // The moon: a full disc with a bite of sky taken out of it.
  const R = (tall ? w : h) * (tall ? 0.17 : 0.24);
  const mx = tall ? w * (0.62 + rand() * 0.12) : w * (0.68 + rand() * 0.16);
  const my = tall ? h * (0.2 + rand() * 0.06) : h * (0.34 + rand() * 0.08);
  const moon = { d: circle(mx, my, R), bite: circle(mx + R * 0.42, my - R * 0.22, R * 0.86) };

  // A low, rolling horizon along the bottom.
  const base = h * (tall ? 0.86 : 0.8);
  const amp = h * (tall ? 0.03 : 0.06);
  const waves = 2 + Math.floor(rand() * 2);
  const phase = rand() * Math.PI * 2;
  let hill = `M0 ${n(h)}`;
  for (let x = 0; x <= w; x += w / 48) {
    const y = base + amp * Math.sin((x / w) * Math.PI * 2 * waves + phase) + amp * 0.4 * Math.sin((x / w) * Math.PI * 9 + phase * 2);
    hill += `L${n(x)} ${n(y)}`;
  }
  hill += `L${n(w)} ${n(h)}Z`;

  // Stars: tiny dots everywhere, a few sparkles, kept off the moon and above the horizon.
  const stars: NightScene['stars'] = [];
  const free = (x: number, y: number, pad: number) => Math.hypot(x - mx, y - my) > R + pad && y < base - amp - 6;
  const area = (w * h) / (1200 * 240);
  for (let i = 0, tries = 0; i < Math.round(70 * area) && tries < 2000; tries++) {
    const x = rand() * w, y = rand() * h;
    if (!free(x, y, 8)) continue;
    stars.push({ d: circle(x, y, 0.8 + rand() * 1.6), tone: rand() < 0.15 ? 'amber' : 'star', printed: false });
    i++;
  }
  for (let i = 0, tries = 0; i < Math.round(9 * Math.max(area, 0.6)) && tries < 2000; tries++) {
    const x = rand() * w, y = rand() * h, r = 5 + rand() * 9;
    if (!free(x, y, r + 10)) continue;
    stars.push({ d: sparkle(x, y, r), tone: rand() < 0.3 ? 'pink' : rand() < 0.5 ? 'amber' : 'star', printed: true });
    i++;
  }
  return { w, h, moon, hill, stars };
}

/** The whole sky as a standalone SVG string, in fixed colours. Used for the share image. */
export function nightSvg(variant: NightVariant, seed: string, mode: 'light' | 'dark' = 'light'): string {
  const s = night(variant, seed);
  const c = nightPalette[mode];
  const stars = s.stars.map((t) => (t.printed ? `<path d="${t.d}" fill="none" stroke="${c.ink}" stroke-width="1.1" transform="translate(1.5 1.5)" />` : '') + `<path d="${t.d}" fill="${c[t.tone]}" />`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.w} ${s.h}" width="${s.w}" height="${s.h}"><defs>${filtersSvg('n')}</defs>`
    + `<rect width="${s.w}" height="${s.h}" fill="${c.ground}" /><g filter="url(#n-wob)">`
    + `<path d="${s.moon.d}" fill="none" stroke="${c.ink}" stroke-width="1.1" transform="translate(1.5 1.5)" /><path d="${s.moon.d}" fill="${c.moon}" /><path d="${s.moon.bite}" fill="${c.ground}" />`
    + `${stars}<path d="${s.hill}" fill="${c.hill}" /></g>`
    + `<rect width="${s.w}" height="${s.h}" fill="${c.ink}" filter="url(#n-grain)" opacity="0.35" /></svg>`;
}
