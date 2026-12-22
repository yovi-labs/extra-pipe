import { freeze, snapshot } from './immutable-test-inputs';

type Call = (...args: never[]) => unknown;

/** Compare results; computed decimals may differ in the last binary digits. */
function expectSame(actual: unknown, expected: unknown): void {
  if (
    typeof actual === 'number' &&
    typeof expected === 'number' &&
    Number.isFinite(expected)
  )
    expect(Math.abs(actual - expected))
      .withContext(`${actual} should equal ${expected}`)
      .toBeLessThanOrEqual(Math.abs(expected) * 1e-13);
  else expect(actual).toEqual(expected);
}

/** Check documented examples through the function and its pipe, without input mutation. */
export function verifyPipe(
  name: string,
  transform: Call,
  pipe: { transform: Call },
  invalid: unknown,
  checkedParameters: readonly number[],
  examples: readonly (readonly [readonly unknown[], unknown])[]
): void {
  it(name, () => {
    for (const [args, expected] of examples) {
      const before = snapshot(args);
      freeze(args);
      expectSame(Reflect.apply(transform, undefined, args), expected);
      expectSame(Reflect.apply(pipe.transform, pipe, args), expected);
      expect(snapshot(args)).toEqual(before);
    }
    if (invalid === undefined) return;
    const [first, ...rest] = examples[0][0];
    for (const missing of [null, undefined, Symbol('invalid')])
      expect(Reflect.apply(transform, undefined, [missing, ...rest])).toEqual(
        invalid
      );
    for (const index of checkedParameters) {
      const args = [first, ...rest];
      args[index] = Symbol('invalid');
      expect(Reflect.apply(transform, undefined, args))
        .withContext('parameter ' + index)
        .toEqual(invalid);
    }
  });
}
