import { filtersSvg } from './tiles';

type Variant = 'card' | 'banner' | 'og';
type Mode = 'light' | 'dark' | 'theme';
const sizes: Record<Variant, { w: number; h: number }> = {
  card: { w: 400, h: 240 }, banner: { w: 1200, h: 240 }, og: { w: 480, h: 630 },
};
const palette = {
  light: { ground: '#eee7d6', ink: '#283b37', teal: '#568779', blue: '#5277ad', amber: '#dba461', rose: '#bc7b8d' },
  dark: { ground: '#192521', ink: '#0a110f', teal: '#4b7669', blue: '#476998', amber: '#b7864b', rose: '#a96f80' },
} as const;

/** A screen-printed branching motif. The same drawing is reused for the article, home card, and OG panel. */
export function routerSvg(variant: Variant, mode: Mode = 'light', id = 'router-print'): string {
  const { w, h } = sizes[variant];
  const color = (name: keyof typeof palette.light) => mode === 'theme' ? `var(--rt-${name},${palette.light[name]})` : palette[mode][name];
  const g = color('ground'), ink = color('ink'), teal = color('teal'), blue = color('blue'), amber = color('amber'), rose = color('rose');
  const circle = (x: number, y: number, r: number, fill: string) =>
    `<circle cx="${x+1.5}" cy="${y+1.5}" r="${r}" fill="none" stroke="${ink}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const motif = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-30 83H83C135 83 126 34 176 34H430" stroke="${ink}" stroke-width="30" transform="translate(2 2)"/><path d="M-30 83H83C135 83 126 34 176 34H430" stroke="${blue}" stroke-width="28"/>
    <path d="M-30 120H111C145 120 154 120 200 120H430" stroke="${ink}" stroke-width="30" transform="translate(2 2)"/><path d="M-30 120H111C145 120 154 120 200 120H430" stroke="${teal}" stroke-width="28"/>
    <path d="M-30 157H83C135 157 126 206 176 206H430" stroke="${ink}" stroke-width="30" transform="translate(2 2)"/><path d="M-30 157H83C135 157 126 206 176 206H430" stroke="${rose}" stroke-width="28"/>
    <path d="M260 34C303 34 296 120 335 120M246 206C286 206 275 120 319 120" stroke="${amber}" stroke-width="16"/>
    </g>${circle(116,120,36,ink)}${circle(112,118,31,blue)}${circle(112,118,12,g)}${circle(340,120,23,amber)}${circle(340,120,8,g)}${circle(192,34,10,g)}${circle(192,206,10,g)}`;
  const drawing = variant === 'banner'
    ? `<g>${motif}</g><g transform="translate(800 0) scale(-1 1)">${motif}</g><g transform="translate(800 0)">${motif}</g>`
    : variant === 'og'
      ? `<g transform="translate(240 315) rotate(90) scale(1.55) translate(-200 -120)">${motif}</g>`
      : motif;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${filtersSvg(id)}</defs><rect width="${w}" height="${h}" fill="${g}"/><g filter="url(#${id}-wob)">${drawing}</g><rect width="${w}" height="${h}" fill="${ink}" filter="url(#${id}-grain)" opacity="0.32"/></svg>`;
}
