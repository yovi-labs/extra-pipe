import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const source = new URL('../projects/test-app/', import.meta.url);
const read = (file) => readFileSync(new URL(file, source), 'utf8');
const theme = read('src/styles.css');
const layout = read('src/styles-layout.css');
const home = read('src/app/features/home.css');
const logo = read('public/extra-pipe-mark.svg');
function token(name) {
  const match = theme.match(new RegExp(`--${name}:\\s*(#[\\da-f]{6})`, 'i'));
  assert.ok(match, `Missing theme token: ${name}`);
  return match[1];
}
function rgb(hex) {
  return hex
    .slice(1)
    .match(/../g)
    .map((value) => parseInt(value, 16));
}
function luminance(color) {
  const linear = color.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}
function contrast(first, second) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}
function gradientSamples(names) {
  const stops = names.map((name) => rgb(token(name)));
  const samples = [];
  for (let segment = 0; segment < stops.length - 1; segment++) {
    for (let step = 0; step <= 100; step++) {
      const ratio = step / 100;
      samples.push(
        stops[segment].map((value, index) => value + (stops[segment + 1][index] - value) * ratio),
      );
    }
  }
  return samples;
}

test('theme text and control boundaries meet their contrast thresholds', () => {
  for (const surface of ['surface', 'surface-raised', 'canvas', 'accent-soft']) {
    for (const text of ['ink', 'muted', 'accent']) {
      assert.ok(contrast(rgb(token(text)), rgb(token(surface))) >= 4.5, `${text} on ${surface}`);
    }
    assert.ok(
      contrast(rgb(token('control-border')), rgb(token(surface))) >= 3,
      `control on ${surface}`,
    );
    assert.ok(contrast(rgb(token('accent')), rgb(token(surface))) >= 3, `focus on ${surface}`);
  }
  assert.ok(contrast(rgb(token('code-ink')), rgb(token('code-surface'))) >= 4.5);
});

test('the brand gradient keeps the dark primary-button text readable', () => {
  assert.match(layout, /\.button\.primary\s*\{[\s\S]*?color: #1a0b14;/);
  for (const color of gradientSamples(['brand-amber', 'brand-pink', 'brand-violet'])) {
    assert.ok(contrast(color, rgb('#1a0b14')) >= 4.5, 'Dark button text on gradient');
  }
  assert.match(theme, /@media \(forced-colors: active\)/);
  assert.match(theme, /color: CanvasText/);
  assert.match(layout, /min-height: 44px/);
});

test('the lighter heading gradient remains readable on all dark surfaces', () => {
  for (const color of gradientSamples(['heading-amber', 'heading-pink', 'heading-violet'])) {
    for (const background of ['canvas', 'surface', 'surface-raised', 'accent-soft']) {
      assert.ok(contrast(color, rgb(token(background))) >= 4.5, `Heading gradient on ${background}`);
    }
  }
  assert.match(theme, /color-scheme: dark/);
  assert.match(theme, /background: var\(--heading-gradient\)/);
});

test('the vector mark and lockups stay small and contain no active or external content', () => {
  const files = [
    ['public/extra-pipe-mark.svg', 4000],
    ['public/brand/extra-pipe-logo.svg', 12000],
    ['public/brand/extra-pipe-logo-light.svg', 12000],
    ['public/brand/extra-pipe-glyph.svg', 4000],
    ['public/brand/extra-pipe-glyph-mono.svg', 4000],
  ];
  for (const [file, max] of files) {
    const svg = read(file);
    assert.ok(Buffer.byteLength(svg) < max, `${file} size`);
    assert.match(svg, /<title>Extra Pipe/);
    assert.doesNotMatch(svg, /<(?:script|image|foreignObject|text)\b|\bon\w+=|\bhref=|font-family/i);
  }
  assert.match(logo, /viewBox="0 0 64 64"/);
  for (const name of ['brand-amber', 'brand-pink', 'brand-violet']) {
    assert.ok(logo.toLowerCase().includes(token(name)), `${name} is shared by logo and theme`);
  }
  assert.match(read('src/index.html'), /rel="icon"[^>]*href="extra-pipe-mark\.svg"/);
  assert.match(read('src/index.html'), /apple-touch-icon\.png/);
  assert.match(
    read('src/app/app.html'),
    /src="brand\/extra-pipe-logo\.svg" alt="" width="164" height="36"/,
  );
});

test('homepage motion is opt-in and disabled for reduced motion', () => {
  const [before, ...optIn] = home.split('@media (prefers-reduced-motion: no-preference)');
  assert.ok(optIn.length > 0);
  assert.doesNotMatch(before, /animation:/);
  assert.ok(optIn.join('').includes('animation:'));
  assert.doesNotMatch(home, /will-change|transition: all/);
  assert.match(
    theme,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*transition: none !important;[\s\S]*animation: none !important;/,
  );
});

test('wide-screen layout scales without fixing or clipping content', () => {
  assert.match(theme, /@media \(min-width: 1600px\)/);
  assert.match(theme, /min-height: 100svh/);
  assert.doesNotMatch(home, /height: 100(?:svh|vh);|overflow: hidden/);
});

test('button variants retain keyboard focus, readable colors and bounded transitions', () => {
  assert.match(layout, /\.button\.secondary\s*\{[\s\S]*?color: var\(--ink\);/);
  assert.match(layout, /\.button\.ghost\s*\{[\s\S]*?color: var\(--ink\);/);
  assert.match(layout, /\.button\.secondary:is\(:hover, :focus-visible\)/);
  assert.match(layout, /button:enabled:is\(:hover, :focus-visible\)/);
  assert.match(theme, /:focus-visible\s*\{\s*outline: 3px solid var\(--accent\);/);
  assert.match(layout, /@media \(forced-colors: active\)/);
  assert.doesNotMatch(layout, /transition: all|outline: (?:none|0)/);
});
