import { resetDiagnostics } from '../internal/diagnostics';
import { everyBy, findBy, someBy } from './collections/collections.functions';
import { EveryByPipe } from './collections/pipes/every-by.pipe';
import { FindByPipe } from './collections/pipes/find-by.pipe';
import { SomeByPipe } from './collections/pipes/some-by.pipe';
import { addDays, age, isToday } from './dates/dates.functions';
import { AddDaysPipe } from './dates/pipes/add-days.pipe';
import { AgePipe } from './dates/pipes/age.pipe';
import { IsTodayPipe } from './dates/pipes/is-today.pipe';
import { signedNumber, zeroPad } from './numbers/numbers.functions';
import { SignedNumberPipe } from './numbers/pipes/signed-number.pipe';
import { ZeroPadPipe } from './numbers/pipes/zero-pad.pipe';
import { isEmpty } from './objects/objects.functions';
import { IsEmptyPipe } from './objects/pipes/is-empty.pipe';
import { CamelCasePipe } from './text/pipes/camel-case.pipe';
import { KebabCasePipe } from './text/pipes/kebab-case.pipe';
import { StripHtmlPipe } from './text/pipes/strip-html.pipe';
import { camelCase, kebabCase, stripHtml } from './text/text.functions';

describe('findBy / someBy / everyBy', () => {
  const users = Object.freeze([
    { id: 1, role: 'admin', n: NaN },
    { id: 2, role: 'user', n: 0 },
    { id: 3, role: 'user', n: -0 },
  ]);

  it('finds the first matching record by identity', () => {
    expect(findBy(users, 'role', 'user')).toBe(users[1]);
    expect(findBy(users, 'role', 'nobody')).toBeNull();
    expect(findBy(users, 'n', NaN)).toBe(users[0]);
    expect(findBy(users, 'n', 0)).toBe(users[1]);
  });

  it('answers some/every without coercion', () => {
    expect(someBy(users, 'role', 'admin')).toBeTrue();
    expect(someBy(users, 'role', 'ghost')).toBeFalse();
    expect(everyBy(users, 'role', 'user')).toBeFalse();
    expect(everyBy([{ a: 1 }, { a: 1 }], 'a', 1)).toBeTrue();
    expect(everyBy([], 'a' as never, 1 as never)).toBeTrue();
  });

  it('returns safe empty answers for invalid input', () => {
    expect(findBy(null, 'id' as never, 1 as never)).toBeNull();
    expect(findBy([null] as never, 'id' as never, 1 as never)).toBeNull();
    expect(findBy(users, null as never, 1 as never)).toBeNull();
    expect(someBy(undefined, 'id' as never, 1 as never)).toBeFalse();
    expect(someBy(users, {} as never, 1 as never)).toBeFalse();
    expect(everyBy('x' as never, 'id' as never, 1 as never)).toBeFalse();
    expect(everyBy(users, 1.5 as unknown as never, 1 as never)).toBeFalse();
  });

  it('works through the pipes and reads own data only', () => {
    expect(new FindByPipe().transform(users, 'id', 2)).toBe(users[1]);
    expect(new SomeByPipe().transform(users, 'id', 9)).toBeFalse();
    expect(new EveryByPipe().transform(users, 'id', 9)).toBeFalse();
    const inherited = Object.create({ role: 'admin' });
    expect(someBy([inherited], 'role', 'admin')).toBeFalse();
  });
});

describe('camelCase', () => {
  it('normalizes separators, case styles and digits', () => {
    expect(camelCase('hello world')).toBe('helloWorld');
    expect(camelCase('Hello-World_foo bar')).toBe('helloWorldFooBar');
    expect(camelCase('XMLHttpRequest')).toBe('xmlHttpRequest');
    expect(camelCase('user_id2')).toBe('userId2');
    expect(camelCase('  ')).toBe('');
    expect(camelCase('café au lait')).toBe('caféAuLait');
  });

  it('returns empty text for non-text or oversized input', () => {
    expect(camelCase(null)).toBe('');
    expect(camelCase(undefined)).toBe('');
    expect(camelCase(12 as never)).toBe('');
    expect(camelCase('a'.repeat(10_001))).toBe('');
    expect(new CamelCasePipe().transform('foo bar')).toBe('fooBar');
  });
});

describe('stripHtml', () => {
  it('removes tags, comments, doctype and script/style content', () => {
    expect(stripHtml('<p>Hello <b>world</b></p>')).toBe('Hello world');
    expect(stripHtml('a<!-- hidden -->b')).toBe('ab');
    expect(stripHtml('a<!-- never closed')).toBe('a');
    expect(stripHtml('<!DOCTYPE html><p>x</p>')).toBe('x');
    expect(stripHtml('x<script>alert(1)</script>y')).toBe('xy');
    expect(stripHtml('x<STYLE>p{}</STYLE>y')).toBe('xy');
    expect(stripHtml('x<script src="a.js" />y')).toBe('xy');
    expect(stripHtml('x<script>never closed')).toBe('x');
  });

  it('respects quoted attributes and keeps plain angle brackets', () => {
    expect(stripHtml('<a title="a>b">link</a>')).toBe('link');
    expect(stripHtml("<a title='x>y'>z</a>")).toBe('z');
    expect(stripHtml('1 < 2 and 3<4 > 0')).toBe('1 < 2 and 3<4 > 0');
    expect(stripHtml('trailing <')).toBe('trailing <');
    expect(stripHtml('<div unclosed')).toBe('');
  });

  it('decodes a small set of entities once', () => {
    expect(stripHtml('Tom &amp; Jerry &lt;3 &quot;x&quot; &#39;y&#39;')).toBe(
      'Tom & Jerry <3 "x" \'y\''
    );
    expect(stripHtml('&amp;lt;')).toBe('&lt;');
    expect(stripHtml('a&nbsp;b')).toBe('a b');
  });

  it('rejects non-text and oversized input', () => {
    expect(stripHtml(null)).toBe('');
    expect(stripHtml(5 as never)).toBe('');
    expect(stripHtml('x'.repeat(200_001))).toBe('');
    expect(new StripHtmlPipe().transform('<i>x</i>')).toBe('x');
  });

  it('stays linear on repeated tags', () => {
    const hostile = '<script>'.repeat(20_000);
    const started = performance.now();
    expect(stripHtml(hostile)).toBe('');
    expect(performance.now() - started).toBeLessThan(1000);
  });
});

describe('kebabCase', () => {
  it('splits words and camelCase boundaries', () => {
    expect(kebabCase('Hello World')).toBe('hello-world');
    expect(kebabCase('fooBarBaz')).toBe('foo-bar-baz');
    expect(kebabCase('XMLHttpRequest')).toBe('xml-http-request');
    expect(kebabCase('snake_case-and spaces')).toBe('snake-case-and-spaces');
    expect(kebabCase('Café Crème')).toBe('café-crème');
    expect(kebabCase('--')).toBe('');
  });

  it('returns empty text for non-text or oversized input', () => {
    expect(kebabCase(null)).toBe('');
    expect(kebabCase(1 as never)).toBe('');
    expect(kebabCase('a'.repeat(10_001))).toBe('');
    expect(new KebabCasePipe().transform('fooBar')).toBe('foo-bar');
  });
});

describe('age / isToday / addDays', () => {
  const now = '2026-06-15T10:00:00Z';

  it('counts whole UTC calendar years', () => {
    expect(age('2000-06-15', now)).toBe(26);
    expect(age('2000-06-16', now)).toBe(25);
    expect(age('2000-07-01', now)).toBe(25);
    expect(age('2000-05-30', now)).toBe(26);
    expect(age('2026-06-15T23:00:00Z', now)).toBe(0);
    expect(age('2000-02-29', '2025-02-28')).toBe(24);
    expect(age('2000-02-29', '2025-03-01')).toBe(25);
  });

  it('is null for future births and invalid dates', () => {
    expect(age('2030-01-01', now)).toBeNull();
    expect(age(null, now)).toBeNull();
    expect(age('nope', now)).toBeNull();
    expect(age('2000-01-01', 'nope')).toBeNull();
  });

  it('compares UTC calendar days', () => {
    expect(isToday('2026-06-15T00:00:01Z', now)).toBeTrue();
    expect(isToday('2026-06-15T23:59:59Z', now)).toBeTrue();
    expect(isToday('2026-06-14T23:59:59Z', now)).toBeFalse();
    expect(isToday(null, now)).toBeFalse();
    expect(isToday('x', now)).toBeFalse();
  });

  it('shifts by whole days keeping the time of day', () => {
    expect(addDays('2026-01-31T12:30:00Z', 1)).toBe('2026-02-01T12:30:00.000Z');
    expect(addDays('2026-03-01T00:00:00Z', -1)).toBe(
      '2026-02-28T00:00:00.000Z'
    );
    expect(addDays('2024-02-28T00:00:00Z', 2)).toBe('2024-03-01T00:00:00.000Z');
    expect(addDays(0, 0)).toBe('1970-01-01T00:00:00.000Z');
  });

  it('returns empty text for invalid days or dates', () => {
    expect(addDays('2026-01-01', 1.5)).toBe('');
    expect(addDays('2026-01-01', 36_501)).toBe('');
    expect(addDays('2026-01-01', '1' as never)).toBe('');
    expect(addDays(null, 1)).toBe('');
    expect(addDays(8.64e15, 1)).toBe('');
  });

  it('works through the pipes', () => {
    expect(new AgePipe().transform('2000-06-15', now)).toBe(26);
    expect(new AgePipe().transform('1990-01-01')).toBeGreaterThan(30);
    expect(new IsTodayPipe().transform(new Date())).toBeTrue();
    expect(new IsTodayPipe().transform('2000-01-01', now)).toBeFalse();
    expect(new AddDaysPipe().transform('2026-01-01', 1)).toBe(
      '2026-01-02T00:00:00.000Z'
    );
  });
});

describe('isEmpty', () => {
  it('treats nullish and empty containers as empty', () => {
    [
      null,
      undefined,
      '',
      [],
      {},
      new Map(),
      new Set(),
      Object.create(null),
    ].forEach(value => expect(isEmpty(value)).toBeTrue());
  });

  it('never treats values, numbers, booleans or class instances as empty', () => {
    [
      ' ',
      [0],
      { a: undefined },
      new Map([[1, 2]]),
      new Set([1]),
      0,
      false,
      NaN,
      new Date(),
      () => 1,
    ].forEach(value => expect(isEmpty(value)).toBeFalse());
    class Empty {}
    expect(isEmpty(new Empty())).toBeFalse();
    expect(new IsEmptyPipe().transform([])).toBeTrue();
  });
});

describe('zeroPad', () => {
  it('pads non-negative safe integers', () => {
    expect(zeroPad(7)).toBe('07');
    expect(zeroPad(7, 3)).toBe('007');
    expect(zeroPad(1234, 2)).toBe('1234');
    expect(zeroPad(0, 1)).toBe('0');
  });

  it('rejects everything else', () => {
    expect(zeroPad(-1)).toBe('');
    expect(zeroPad(1.5)).toBe('');
    expect(zeroPad(null)).toBe('');
    expect(zeroPad(NaN)).toBe('');
    expect(zeroPad(5, 0)).toBe('');
    expect(zeroPad(5, 21)).toBe('');
    expect(zeroPad(5, 2.5)).toBe('');
    expect(new ZeroPadPipe().transform(3, 3)).toBe('003');
  });
});

describe('signedNumber', () => {
  it('always shows the sign except for zero', () => {
    expect(signedNumber(12)).toBe('+12');
    expect(signedNumber(-3)).toBe('-3');
    expect(signedNumber(0)).toBe('0');
    expect(signedNumber(4.56, 1)).toBe('+4.6');
    expect(signedNumber(4.5, 0)).toBe('+5');
  });

  it('formats percentages and locales', () => {
    expect(signedNumber(0.125, 1, 'percent')).toBe('+12.5%');
    expect(signedNumber(-0.5, 0, 'percent')).toBe('-50%');
    expect(signedNumber(1234.5, 1, 'decimal', 'de')).toBe('+1.234,5');
    expect(signedNumber(1, 1, 'decimal', 'bad locale!!')).toBe('+1');
  });

  it('returns empty text for invalid input', () => {
    expect(signedNumber(null)).toBe('');
    expect(signedNumber(NaN)).toBe('');
    expect(signedNumber(1, -1)).toBe('');
    expect(signedNumber(1, 21)).toBe('');
    expect(signedNumber(1, 1, 'currency' as never)).toBe('');
  });

  it('uses the injected locale unless overridden', () => {
    const pipe = new SignedNumberPipe('en-US');
    expect(pipe.transform(5)).toBe('+5');
    expect(pipe.transform(1500.5, 1, 'decimal', 'de')).toBe('+1.500,5');
  });
});

describe('new pipes stay quiet for nullish input', () => {
  it('does not warn while data is loading', () => {
    resetDiagnostics();
    const warn = spyOn(console, 'warn');
    findBy(null, 'id' as never, 1 as never);
    someBy(undefined, 'id' as never, 1 as never);
    everyBy(null, 'id' as never, 1 as never);
    expect(warn).not.toHaveBeenCalled();
  });
});
