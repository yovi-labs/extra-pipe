// Generated from colors.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumber, MaybeText } from '../../internal/transform';
import {
  hexToRgb,
  rgbToHex,
  hexToHsl,
  hslToHex,
  hexToCmyk,
  lightenColor,
  darkenColor,
  saturateColor,
  grayscaleColor,
  invertColor,
  rotateHue,
  mixColors,
  withOpacity,
  readableTextColor,
  contrastRatio,
  meetsContrast,
  isDarkColor,
  colorTints,
  colorHarmony,
  colorFromText,
  kelvinToColor,
} from './colors.functions';
/** Hex color as a CSS rgb() value. */
@Pipe({ name: 'hexToRgb', standalone: true, pure: true })
export class HexToRgbPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return hexToRgb(value);
  }
}
/** CSS rgb() value as a hex color. */
@Pipe({ name: 'rgbToHex', standalone: true, pure: true })
export class RgbToHexPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return rgbToHex(value);
  }
}
/** Hex color as a CSS hsl() value. */
@Pipe({ name: 'hexToHsl', standalone: true, pure: true })
export class HexToHslPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return hexToHsl(value);
  }
}
/** CSS hsl() value as a hex color. */
@Pipe({ name: 'hslToHex', standalone: true, pure: true })
export class HslToHexPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return hslToHex(value);
  }
}
/** Hex color as cyan, magenta, yellow and black percentages. */
@Pipe({ name: 'hexToCmyk', standalone: true, pure: true })
export class HexToCmykPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return hexToCmyk(value);
  }
}
/** Make a color lighter by percentage points. */
@Pipe({ name: 'lightenColor', standalone: true, pure: true })
export class LightenColorPipe implements PipeTransform {
  transform(value: MaybeText, amount = 10): string {
    return lightenColor(value, amount);
  }
}
/** Make a color darker by percentage points. */
@Pipe({ name: 'darkenColor', standalone: true, pure: true })
export class DarkenColorPipe implements PipeTransform {
  transform(value: MaybeText, amount = 10): string {
    return darkenColor(value, amount);
  }
}
/** Change color intensity by percentage points; negative values mute it. */
@Pipe({ name: 'saturateColor', standalone: true, pure: true })
export class SaturateColorPipe implements PipeTransform {
  transform(value: MaybeText, amount = 10): string {
    return saturateColor(value, amount);
  }
}
/** Gray with the same perceived brightness (Rec. 601). */
@Pipe({ name: 'grayscaleColor', standalone: true, pure: true })
export class GrayscaleColorPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return grayscaleColor(value);
  }
}
/** Opposite of each color channel. */
@Pipe({ name: 'invertColor', standalone: true, pure: true })
export class InvertColorPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return invertColor(value);
  }
}
/** Rotate the hue around the color wheel; 180° gives the complement. */
@Pipe({ name: 'rotateHue', standalone: true, pure: true })
export class RotateHuePipe implements PipeTransform {
  transform(value: MaybeText, degrees = 180): string {
    return rotateHue(value, degrees);
  }
}
/** Blend two hex colors; 50 percent gives the middle. */
@Pipe({ name: 'mixColors', standalone: true, pure: true })
export class MixColorsPipe implements PipeTransform {
  transform(value: MaybeText, other: string, percent = 50): string {
    return mixColors(value, other, percent);
  }
}
/** Hex color with an opacity from 0 to 1. */
@Pipe({ name: 'withOpacity', standalone: true, pure: true })
export class WithOpacityPipe implements PipeTransform {
  transform(value: MaybeText, opacity: number): string {
    return withOpacity(value, opacity);
  }
}
/** Black or white, whichever is easier to read on a background. */
@Pipe({ name: 'readableTextColor', standalone: true, pure: true })
export class ReadableTextColorPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return readableTextColor(value);
  }
}
/** WCAG contrast ratio between two hex colors, from 1 to 21. */
@Pipe({ name: 'contrastRatio', standalone: true, pure: true })
export class ContrastRatioPipe implements PipeTransform {
  transform(value: MaybeText, other: string): number | null {
    return contrastRatio(value, other);
  }
}
/** Whether text and background meet a WCAG contrast level for normal text. */
@Pipe({ name: 'meetsContrast', standalone: true, pure: true })
export class MeetsContrastPipe implements PipeTransform {
  transform(
    value: MaybeText,
    background: string,
    level: 'AA' | 'AAA' = 'AA'
  ): boolean {
    return meetsContrast(value, background, level);
  }
}
/** Whether a color is dark enough to need light text. */
@Pipe({ name: 'isDarkColor', standalone: true, pure: true })
export class IsDarkColorPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isDarkColor(value);
  }
}
/** Steps from a color to a lighter tint, for chart palettes. */
@Pipe({ name: 'colorTints', standalone: true, pure: true })
export class ColorTintsPipe implements PipeTransform {
  transform(value: MaybeText, count = 5): string[] {
    return colorTints(value, count);
  }
}
/** Colors evenly spaced around the wheel, starting from one. */
@Pipe({ name: 'colorHarmony', standalone: true, pure: true })
export class ColorHarmonyPipe implements PipeTransform {
  transform(value: MaybeText, count = 3): string[] {
    return colorHarmony(value, count);
  }
}
/** Stable color for a name, for avatars and tags. */
@Pipe({ name: 'colorFromText', standalone: true, pure: true })
export class ColorFromTextPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return colorFromText(value);
  }
}
/** Approximate color of light at a temperature in kelvin. */
@Pipe({ name: 'kelvinToColor', standalone: true, pure: true })
export class KelvinToColorPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return kelvinToColor(value);
  }
}
