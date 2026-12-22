import {
  clean,
  isText,
  mapText,
  MaybeNumber,
  MaybeText,
  measureText,
  round,
  testText,
} from '../../internal/transform';
import { finite, integer } from '../../internal/validation';

type Rgb = readonly [number, number, number];
type Hsl = readonly [number, number, number];
const limit = (value: number, maximum: number): number =>
  Math.min(maximum, Math.max(0, value));
function parse(value: unknown): Rgb | null {
  if (!isText(value)) return null;
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (!match) return null;
  const hex = match[1].length === 3 ? match[1].replace(/./g, '$&$&') : match[1];
  return [0, 2, 4].map(i =>
    parseInt(hex.slice(i, i + 2), 16)
  ) as unknown as Rgb;
}
const write = (rgb: readonly number[]): string =>
  '#' +
  rgb
    .map(v =>
      Math.round(clean(limit(v, 255)))
        .toString(16)
        .padStart(2, '0')
    )
    .join('');
/** Hue in degrees, saturation and lightness in percent. */
function toHsl([r, g, b]: Rgb): Hsl {
  const high = Math.max(r, g, b) / 255,
    low = Math.min(r, g, b) / 255,
    range = high - low,
    lightness = (high + low) / 2;
  if (range === 0) return [0, 0, lightness * 100];
  const top = high * 255;
  const sector =
    top === r
      ? (g - b) / 255 / range
      : top === g
        ? (b - r) / 255 / range + 2
        : (r - g) / 255 / range + 4;
  return [
    (sector * 60 + 360) % 360,
    (range / (1 - Math.abs(2 * lightness - 1))) * 100,
    lightness * 100,
  ];
}
function fromHsl([h, s, l]: Hsl): string {
  const light = limit(l, 100) / 100,
    amount = (limit(s, 100) / 100) * Math.min(light, 1 - light);
  return write(
    [0, 8, 4].map(n => {
      const k = (n + (((h % 360) + 360) % 360) / 30) % 12;
      return (light - amount * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
    })
  );
}
/** WCAG 2 relative luminance. */
function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map(v =>
    v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: Rgb, b: Rgb): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}
function mapColor(value: unknown, transform: (rgb: Rgb) => string): string {
  return mapText(value, v => {
    const rgb = parse(v);
    return rgb ? transform(rgb) : '';
  });
}
function adjust(value: unknown, change: (hsl: Hsl) => Hsl): string {
  return mapColor(value, rgb => fromHsl(change(toHsl(rgb))));
}

/** Hex color as a CSS rgb() value. @example hexToRgb("#ff8800") // "rgb(255, 136, 0)" @example hexToRgb("#f80") // "rgb(255, 136, 0)" @example hexToRgb("orange") // "" */
export function hexToRgb(value: MaybeText): string {
  return mapColor(value, rgb => `rgb(${rgb.join(', ')})`);
}
/** CSS rgb() value as a hex color. @example rgbToHex("rgb(255, 136, 0)") // "#ff8800" @example rgbToHex("rgb(300, 0, 0)") // "" */
export function rgbToHex(value: MaybeText): string {
  return mapText(value, v => {
    const channels = (/^rgb\(([\d\s,]+)\)$/i.exec(v.trim())?.[1] ?? '')
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    return channels.length === 3 && channels.every(channel => channel <= 255)
      ? write(channels)
      : '';
  });
}
/** Hex color as a CSS hsl() value. @example hexToHsl("#3366cc") // "hsl(220, 60%, 50%)" @example hexToHsl("#808080") // "hsl(0, 0%, 50%)" @example hexToHsl("#00ff00") // "hsl(120, 100%, 50%)" @example hexToHsl("#ff0000") // "hsl(0, 100%, 50%)" */
export function hexToHsl(value: MaybeText): string {
  return mapColor(value, rgb => {
    const [h, s, l] = toHsl(rgb).map(Math.round);
    return `hsl(${h}, ${s}%, ${l}%)`;
  });
}
/** CSS hsl() value as a hex color. @example hslToHex("hsl(220, 60%, 50%)") // "#3366cc" @example hslToHex("hsl(1)") // "" */
export function hslToHex(value: MaybeText): string {
  return mapText(value, v => {
    const match =
      /^hsl\(\s*(\d{1,3})(?:deg)?[\s,]+(\d{1,3})%[\s,]+(\d{1,3})%\s*\)$/i.exec(
        v.trim()
      );
    return match
      ? fromHsl([Number(match[1]), Number(match[2]), Number(match[3])])
      : '';
  });
}
/** Hex color as cyan, magenta, yellow and black percentages. @example hexToCmyk("#ff8800") // "0%, 47%, 100%, 0%" @example hexToCmyk("#000") // "0%, 0%, 0%, 100%" */
export function hexToCmyk(value: MaybeText): string {
  return mapColor(value, rgb => {
    const high = Math.max(...rgb);
    return [...rgb.map(v => (high ? (high - v) / high : 0)), 1 - high / 255]
      .map(v => Math.round(v * 100) + '%')
      .join(', ');
  });
}
/** Make a color lighter by percentage points. @example lightenColor("#3366cc", 20) // "#85a3e0" */
export function lightenColor(value: MaybeText, amount = 10): string {
  return finite(amount) ? adjust(value, ([h, s, l]) => [h, s, l + amount]) : '';
}
/** Make a color darker by percentage points. @example darkenColor("#3366cc", 20) // "#1f3d7a" @example darkenColor("#3366cc", NaN) // "" */
export function darkenColor(value: MaybeText, amount = 10): string {
  return finite(amount) ? adjust(value, ([h, s, l]) => [h, s, l - amount]) : '';
}
/** Change color intensity by percentage points; negative values mute it. @example saturateColor("#3366cc", 40) // "#0055ff" @example saturateColor("#3366cc", -60) // "#808080" */
export function saturateColor(value: MaybeText, amount = 10): string {
  return finite(amount) ? adjust(value, ([h, s, l]) => [h, s + amount, l]) : '';
}
/** Gray with the same perceived brightness (Rec. 601). @example grayscaleColor("#ff0000") // "#4c4c4c" */
export function grayscaleColor(value: MaybeText): string {
  return mapColor(value, ([r, g, b]) =>
    write(Array(3).fill(0.299 * r + 0.587 * g + 0.114 * b))
  );
}
/** Opposite of each color channel. @example invertColor("#ff8800") // "#0077ff" */
export function invertColor(value: MaybeText): string {
  return mapColor(value, rgb => write(rgb.map(v => 255 - v)));
}
/** Rotate the hue around the color wheel; 180° gives the complement. @example rotateHue("#ff0000", 120) // "#00ff00" @example rotateHue("#ff0000") // "#00ffff" */
export function rotateHue(value: MaybeText, degrees = 180): string {
  return finite(degrees)
    ? adjust(value, ([h, s, l]) => [h + degrees, s, l])
    : '';
}
/** Blend two hex colors; 50 percent gives the middle. @example mixColors("#ff0000", "#0000ff") // "#800080" @example mixColors("#fff", "#000", 25) // "#bfbfbf" @example mixColors("#fff", "no") // "" */
export function mixColors(
  value: MaybeText,
  other: string,
  percent = 50
): string {
  const end = parse(other);
  return end && finite(percent)
    ? mapColor(value, rgb =>
        write(rgb.map((v, i) => v + ((end[i] - v) * limit(percent, 100)) / 100))
      )
    : '';
}
/** Hex color with an opacity from 0 to 1. @example withOpacity("#ff8800", 0.5) // "rgba(255, 136, 0, 0.5)" @example withOpacity("#ff8800", 2) // "" */
export function withOpacity(value: MaybeText, opacity: number): string {
  if (!finite(opacity)) return '';
  return opacity >= 0 && opacity <= 1
    ? mapColor(value, rgb => `rgba(${rgb.join(', ')}, ${opacity})`)
    : '';
}
/** Black or white, whichever is easier to read on a background. @example readableTextColor("#ffcc00") // "#000000" @example readableTextColor("#1a237e") // "#ffffff" */
export function readableTextColor(value: MaybeText): string {
  return mapColor(value, rgb =>
    contrast(rgb, [0, 0, 0]) >= contrast(rgb, [255, 255, 255])
      ? '#000000'
      : '#ffffff'
  );
}
/** WCAG contrast ratio between two hex colors, from 1 to 21. @example contrastRatio("#000", "#fff") // 21 @example contrastRatio("#777777", "#ffffff") // 4.48 @example contrastRatio("#000", "x") // null */
export function contrastRatio(value: MaybeText, other: string): number | null {
  return measureText(value, v => {
    const a = parse(v),
      b = parse(other);
    return a && b ? round(contrast(a, b), 2) : null;
  });
}
/** Whether text and background meet a WCAG contrast level for normal text. @example meetsContrast("#767676", "#ffffff") // true @example meetsContrast("#767676", "#ffffff", "AAA") // false @example meetsContrast("x", "#ffffff") // false */
export function meetsContrast(
  value: MaybeText,
  background: string,
  level: 'AA' | 'AAA' = 'AA'
): boolean {
  return testText(value, v => {
    const a = parse(v),
      b = parse(background);
    return !!a && !!b && contrast(a, b) >= (level === 'AAA' ? 7 : 4.5);
  });
}
/** Whether a color is dark enough to need light text. @example isDarkColor("#1a237e") // true @example isDarkColor("#ffcc00") // false @example isDarkColor("x") // false */
export function isDarkColor(value: MaybeText): boolean {
  return readableTextColor(value) === '#ffffff';
}
/** Steps from a color to a lighter tint, for chart palettes. @example colorTints("#000000", 3) // ["#000000", "#555555", "#aaaaaa"] @example colorTints("#000", 0) // [] */
export function colorTints(value: MaybeText, count = 5): string[] {
  const rgb = parse(value);
  return rgb && integer(count, 1, 100)
    ? Array.from({ length: count }, (_, i) =>
        write(rgb.map(v => v + ((255 - v) * i) / count))
      )
    : [];
}
/** Colors evenly spaced around the wheel, starting from one. @example colorHarmony("#ff0000", 3) // ["#ff0000", "#00ff00", "#0000ff"] @example colorHarmony("#ff0000", 0) // [] */
export function colorHarmony(value: MaybeText, count = 3): string[] {
  const rgb = parse(value);
  if (!rgb || !integer(count, 1, 36)) return [];
  const [h, s, l] = toHsl(rgb);
  return Array.from({ length: count }, (_, i) =>
    fromHsl([h + (360 / count) * i, s, l])
  );
}
/** Stable color for a name, for avatars and tags. @example colorFromText("Ana") // "#79c5d2" @example colorFromText("") // "" */
export function colorFromText(value: MaybeText): string {
  return mapText(value, v =>
    v
      ? fromHsl([
          [...v].reduce(
            (hash, c) => (hash * 31 + (c.codePointAt(0) as number)) % 360,
            7
          ),
          50,
          65,
        ])
      : ''
  );
}
/** Approximate color of light at a temperature in kelvin. @example kelvinToColor(6600) // "#ffffff" @example kelvinToColor(1900) // "#ff8400" @example kelvinToColor(10000) // "#cadaff" @example kelvinToColor(10) // "" */
export function kelvinToColor(value: MaybeNumber): string {
  if (!finite(value) || value < 1000 || value > 40000) return '';
  const t = value / 100;
  return write(
    t <= 66
      ? [
          255,
          99.4708025861 * Math.log(t) - 161.1195681661,
          t >= 66
            ? 255
            : t <= 19
              ? 0
              : 138.5177312231 * Math.log(t - 10) - 305.0447927307,
        ]
      : [
          329.698727446 * (t - 60) ** -0.1332047592,
          288.1221695283 * (t - 60) ** -0.0755148492,
          255,
        ]
  );
}
