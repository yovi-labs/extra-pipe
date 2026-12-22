// Generated from colors.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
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
import {
  HexToRgbPipe,
  RgbToHexPipe,
  HexToHslPipe,
  HslToHexPipe,
  HexToCmykPipe,
  LightenColorPipe,
  DarkenColorPipe,
  SaturateColorPipe,
  GrayscaleColorPipe,
  InvertColorPipe,
  RotateHuePipe,
  MixColorsPipe,
  WithOpacityPipe,
  ReadableTextColorPipe,
  ContrastRatioPipe,
  MeetsContrastPipe,
  IsDarkColorPipe,
  ColorTintsPipe,
  ColorHarmonyPipe,
  ColorFromTextPipe,
  KelvinToColorPipe,
} from './colors.pipes';

describe('colors pipes', () => {
  verifyPipe(
    'hexToRgb',
    hexToRgb,
    new HexToRgbPipe(),
    '',
    [],
    [
      [['#ff8800'], 'rgb(255, 136, 0)'],
      [['#f80'], 'rgb(255, 136, 0)'],
      [['orange'], ''],
    ]
  );
  verifyPipe(
    'rgbToHex',
    rgbToHex,
    new RgbToHexPipe(),
    '',
    [],
    [
      [['rgb(255, 136, 0)'], '#ff8800'],
      [['rgb(300, 0, 0)'], ''],
    ]
  );
  verifyPipe(
    'hexToHsl',
    hexToHsl,
    new HexToHslPipe(),
    '',
    [],
    [
      [['#3366cc'], 'hsl(220, 60%, 50%)'],
      [['#808080'], 'hsl(0, 0%, 50%)'],
      [['#00ff00'], 'hsl(120, 100%, 50%)'],
      [['#ff0000'], 'hsl(0, 100%, 50%)'],
    ]
  );
  verifyPipe(
    'hslToHex',
    hslToHex,
    new HslToHexPipe(),
    '',
    [],
    [
      [['hsl(220, 60%, 50%)'], '#3366cc'],
      [['hsl(1)'], ''],
    ]
  );
  verifyPipe(
    'hexToCmyk',
    hexToCmyk,
    new HexToCmykPipe(),
    '',
    [],
    [
      [['#ff8800'], '0%, 47%, 100%, 0%'],
      [['#000'], '0%, 0%, 0%, 100%'],
    ]
  );
  verifyPipe(
    'lightenColor',
    lightenColor,
    new LightenColorPipe(),
    '',
    [1],
    [[['#3366cc', 20], '#85a3e0']]
  );
  verifyPipe(
    'darkenColor',
    darkenColor,
    new DarkenColorPipe(),
    '',
    [1],
    [
      [['#3366cc', 20], '#1f3d7a'],
      [['#3366cc', NaN], ''],
    ]
  );
  verifyPipe(
    'saturateColor',
    saturateColor,
    new SaturateColorPipe(),
    '',
    [1],
    [
      [['#3366cc', 40], '#0055ff'],
      [['#3366cc', -60], '#808080'],
    ]
  );
  verifyPipe(
    'grayscaleColor',
    grayscaleColor,
    new GrayscaleColorPipe(),
    '',
    [],
    [[['#ff0000'], '#4c4c4c']]
  );
  verifyPipe(
    'invertColor',
    invertColor,
    new InvertColorPipe(),
    '',
    [],
    [[['#ff8800'], '#0077ff']]
  );
  verifyPipe(
    'rotateHue',
    rotateHue,
    new RotateHuePipe(),
    '',
    [1],
    [
      [['#ff0000', 120], '#00ff00'],
      [['#ff0000'], '#00ffff'],
    ]
  );
  verifyPipe(
    'mixColors',
    mixColors,
    new MixColorsPipe(),
    '',
    [1, 2],
    [
      [['#ff0000', '#0000ff'], '#800080'],
      [['#fff', '#000', 25], '#bfbfbf'],
      [['#fff', 'no'], ''],
    ]
  );
  verifyPipe(
    'withOpacity',
    withOpacity,
    new WithOpacityPipe(),
    '',
    [1],
    [
      [['#ff8800', 0.5], 'rgba(255, 136, 0, 0.5)'],
      [['#ff8800', 2], ''],
    ]
  );
  verifyPipe(
    'readableTextColor',
    readableTextColor,
    new ReadableTextColorPipe(),
    '',
    [],
    [
      [['#ffcc00'], '#000000'],
      [['#1a237e'], '#ffffff'],
    ]
  );
  verifyPipe(
    'contrastRatio',
    contrastRatio,
    new ContrastRatioPipe(),
    null,
    [1],
    [
      [['#000', '#fff'], 21],
      [['#777777', '#ffffff'], 4.48],
      [['#000', 'x'], null],
    ]
  );
  verifyPipe(
    'meetsContrast',
    meetsContrast,
    new MeetsContrastPipe(),
    false,
    [1],
    [
      [['#767676', '#ffffff'], true],
      [['#767676', '#ffffff', 'AAA'], false],
      [['x', '#ffffff'], false],
    ]
  );
  verifyPipe(
    'isDarkColor',
    isDarkColor,
    new IsDarkColorPipe(),
    false,
    [],
    [
      [['#1a237e'], true],
      [['#ffcc00'], false],
      [['x'], false],
    ]
  );
  verifyPipe(
    'colorTints',
    colorTints,
    new ColorTintsPipe(),
    [],
    [1],
    [
      [
        ['#000000', 3],
        ['#000000', '#555555', '#aaaaaa'],
      ],
      [['#000', 0], []],
    ]
  );
  verifyPipe(
    'colorHarmony',
    colorHarmony,
    new ColorHarmonyPipe(),
    [],
    [1],
    [
      [
        ['#ff0000', 3],
        ['#ff0000', '#00ff00', '#0000ff'],
      ],
      [['#ff0000', 0], []],
    ]
  );
  verifyPipe(
    'colorFromText',
    colorFromText,
    new ColorFromTextPipe(),
    '',
    [],
    [
      [['Ana'], '#79c5d2'],
      [[''], ''],
    ]
  );
  verifyPipe(
    'kelvinToColor',
    kelvinToColor,
    new KelvinToColorPipe(),
    '',
    [],
    [
      [[6600], '#ffffff'],
      [[1900], '#ff8400'],
      [[10000], '#cadaff'],
      [[10], ''],
    ]
  );
});
