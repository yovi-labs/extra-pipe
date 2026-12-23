// Turn documented functions into static pipes, specs, website examples and playground adapters.
// Each exported function carries a description and "@example call(...) // expected" lines.
// Run `npm run generate:pipes` after editing a *.functions.ts file listed below;
// `npm run check:generated` fails when the generated files are out of date.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';
import ts from 'typescript';

const DOMAINS = {
  calendar: 'Dates',
  checks: 'Checks',
  colors: 'Colors',
  finance: 'Finance',
  formats: 'Numbers',
  lists: 'Collections',
  math: 'Numbers',
  records: 'Utilities',
  science: 'Science',
  statistics: 'Statistics',
  strings: 'Text',
  units: 'Units',
  web: 'Web',
};
const root = fileURLToPath(new URL('../', import.meta.url));
const library = 'projects/extra-pipe/src/lib/domains';
const website = 'projects/test-app/src/app';
const check = process.argv.includes('--check');
const stale = [];
let total = 0;

const MAYBE = {
  MaybeNumber: 'number | null | undefined',
  MaybeText: 'string | null | undefined',
  MaybeDate: 'DateInput | null | undefined',
  MaybeNumbers: 'readonly number[] | null | undefined',
  MaybeTexts: 'readonly string[] | null | undefined',
  MaybeRecord: 'Readonly<Record<string, unknown>> | null | undefined',
};
const GUARDS = {
  number: 'number',
  string: 'text',
  boolean: 'boolean',
  unknown: 'unknownValue',
  T: 'unknownValue',
  S: 'unknownValue',
  K: 'text',
  DateInput: 'dateInput',
  'string | number': 'key',
  'readonly unknown[]': 'arrayOf(unknownValue)',
  'readonly T[]': 'arrayOf(unknownValue)',
  'readonly S[]': 'arrayOf(unknownValue)',
  'readonly number[]': 'arrayOf(number)',
  'readonly string[]': 'arrayOf(text)',
  'Readonly<Record<string, unknown>>': 'record',
  'Readonly<Record<string, string>>': 'recordOf(text)',
  'MaybeList<T>': 'nullable(arrayOf(unknownValue))',
  'MaybeList<readonly T[]>': 'nullable(arrayOf(arrayOf(unknownValue)))',
  'MaybeList<string | number>': 'nullable(arrayOf(key))',
  'MaybeList<string | number | null | undefined>':
    'nullable(arrayOf(nullable(key)))',
};

const capital = text => text[0].toUpperCase() + text.slice(1);
const expand = type =>
  (MAYBE[type] ?? type).replace(
    /MaybeList<(.+)>$/,
    (_, item) =>
      `readonly ${item.includes(' ') ? `(${item})` : item}[] | null | undefined`
  );
function guard(type, keyed) {
  if (keyed && type === 'MaybeList<T>') return 'nullable(arrayOf(record))';
  if (GUARDS[type]) return GUARDS[type];
  const plain = expand(type);
  if (plain.endsWith(' | null | undefined'))
    return `nullable(${guard(plain.slice(0, -' | null | undefined'.length))})`;
  if (/^'[^']+'(?: \| '[^']+')+$/.test(type))
    return `oneOf(${type.split(' | ').join(', ')})`;
  throw new Error('No playground guard for type ' + type);
}
/** JavaScript literals from trusted repository comments, never user input. */
const evaluate = source => new Function(`return (${source});`)();

function readFunctions(domain) {
  const file = `${library}/${domain}/${domain}.functions.ts`;
  const code = readFileSync(resolve(root, file), 'utf8');
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);
  return source.statements
    .filter(
      node =>
        ts.isFunctionDeclaration(node) &&
        node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)
    )
    .map(node => {
      const name = node.name.text;
      const range = ts.getLeadingCommentRanges(code, node.pos)?.at(-1);
      assert.ok(range, 'Missing description: ' + name);
      const comment = code
        .slice(range.pos + 3, range.end - 2)
        .replace(/\n\s*\* ?/g, ' ')
        .trim();
      const [description, ...rest] = comment
        .replace('@nullable', '')
        .split(/@example (?=\w+\()/)
        .map(part => part.trim());
      assert.ok(description && rest.length, 'Missing example: ' + name);
      const parameters = node.parameters.map(parameter => ({
        name: parameter.name.getText(),
        text: parameter.getText().replace(/\s+/g, ' '),
        type:
          parameter.type?.getText().replace(/\s+/g, ' ').replace(/^\| /, '') ??
          (/^['"]|^\w+ \+/.test(parameter.initializer.getText())
            ? 'string'
            : /^(?:true|false)$/.test(parameter.initializer.getText())
              ? 'boolean'
              : /^-?[\d.]+$/.test(parameter.initializer.getText())
                ? 'number'
                : 'string'),
        optional: !!parameter.initializer || !!parameter.questionToken,
      }));
      const examples = rest.map(line => {
        const split = line.lastIndexOf(' // ');
        assert.ok(
          split > 0 && line.startsWith(name + '('),
          `Write examples as "${name}(...) // expected": ${line}`
        );
        const args = line
          .slice(name.length + 1, split)
          .trim()
          .slice(0, -1);
        return { args, expected: line.slice(split + 4).trim() };
      });
      const returns = node.type.getText().replace(/\s+/g, ' ');
      return {
        name,
        className: capital(name) + 'Pipe',
        description,
        examples,
        parameters,
        returns,
        generics:
          node.typeParameters?.map(item => item.getText()).join(', ') ?? '',
        localized: parameters.at(-1).name === 'locale',
        nullable: comment.includes('@nullable'),
        invalid: returns.endsWith('[]')
          ? '[]'
          : ({ string: "''", boolean: 'false' }[returns] ?? 'null'),
      };
    });
}

const header = domain =>
  `// Generated from ${domain}.functions.ts by scripts/generate-pipes.mjs. Do not edit.\n`;
/** Import only the shared types a file mentions. */
function typeImports(body) {
  const maybe = [...new Set(body.match(/\bMaybe\w+/g) ?? [])].sort();
  return (
    (/\bDateInput\b/.test(body)
      ? "import { DateInput } from '../../internal/intl';\n"
      : '') +
    (/\bresolveLocale\b/.test(body)
      ? "import { resolveLocale } from '../../internal/intl';\n"
      : '') +
    (maybe.length
      ? `import { ${maybe.join(', ')} } from '../../internal/transform';\n`
      : '')
  );
}

function pipesFile(domain, items) {
  const body = items
    .map(item => {
      const generics = item.generics ? `<${item.generics}>` : '';
      const parameters = item.parameters.map(parameter =>
        item.localized && parameter.name === 'locale'
          ? 'locale?: string'
          : parameter.text
      );
      const names = item.parameters.map(parameter =>
        item.localized && parameter.name === 'locale'
          ? 'resolveLocale(locale, this.defaultLocale)'
          : parameter.name
      );
      return `/** ${item.description} */
@Pipe({ name: '${item.name}', standalone: true, pure: true })
export class ${item.className} implements PipeTransform {
${item.localized ? '  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}\n' : ''}  transform${generics}(${parameters.join(', ')}): ${item.returns} {
    return ${item.name}(${names.join(', ')});
  }
}`;
    })
    .join('\n');
  const angular = items.some(item => item.localized)
    ? 'Inject, LOCALE_ID, Pipe, PipeTransform'
    : 'Pipe, PipeTransform';
  return `${header(domain)}import { ${angular} } from '@angular/core';
${typeImports(body)}import { ${items.map(item => item.name).join(', ')} } from './${domain}.functions';
${body}
`;
}

function specFile(domain, items) {
  const names = key => items.map(item => item[key]).join(', ');
  return `${header(domain)}import { verifyPipe } from '../../testing/verify-pipe';
import { ${names('name')} } from './${domain}.functions';
import { ${names('className')} } from './${domain}.pipes';

describe('${domain} pipes', () => {
${items
  .map(
    item =>
      `verifyPipe('${item.name}', ${item.name}, new ${item.className}(${item.localized ? "'en-US'" : ''}), ${item.nullable ? 'undefined' : item.invalid}, [${item.parameters.flatMap((parameter, index) => (index && parameter.name !== 'locale' && ['number', 'string'].includes(parameter.type) ? [index] : [])).join(', ')}], [${item.examples.map(({ args, expected }) => `[[${args}], ${expected}]`).join(', ')}]);`
  )
  .join('\n')}
});
`;
}

/** Text that can sit inside a template expression without escaping. */
const inline = value =>
  typeof value === 'number' ||
  typeof value === 'boolean' ||
  (typeof value === 'string' && /^[^'"\\`{}<>&$\p{Cc}\u00a0]*$/u.test(value));
const literal = value =>
  typeof value === 'string' ? `'${value}'` : String(value);

function example(item, category) {
  const values = evaluate(`[${item.examples[0].args}]`);
  const expected = evaluate(item.examples[0].expected);
  const context = [];
  const [input, ...parameters] = values.map((value, index) => {
    if (inline(value)) return literal(value);
    const name = item.parameters[index].name;
    context.push(`readonly ${name} = ${JSON.stringify(value)};`);
    return name;
  });
  const structured = expected !== null && typeof expected === 'object';
  const visible = item.parameters.slice(1, item.localized ? -1 : undefined);
  const signature = item.parameters
    .map(parameter =>
      parameter.text.replace(/: (Maybe.+)$/, (_, type) => ': ' + expand(type))
    )
    .join(', ');
  return {
    selector: item.name,
    className: item.className,
    category,
    description: item.description,
    example: `{{ ${[`${input} | ${item.name}`, ...parameters].join(' : ')} }}`,
    output: typeof expected === 'string' ? expected : JSON.stringify(expected),
    contract: `Signature: ${item.name}(${signature}). Returns ${item.returns}.`,
    invalid: item.nullable
      ? 'Accepts missing values; see the examples.'
      : item.invalid === "''"
        ? '""'
        : item.invalid,
    locale: item.localized
      ? 'Injected LOCALE_ID; optional override.'
      : 'No locale argument.',
    pure: true,
    status: 'preview',
    json: structured,
    keyValue: false,
    sample: {
      input: values[0],
      parameters: values.slice(1, visible.length + 1),
    },
    parameterNames: visible.map(parameter => parameter.name),
    ...(item.localized ? { localeParameterIndex: visible.length } : {}),
    ...(context.length ? { componentContext: context.join('\n  ') } : {}),
  };
}
function examplesFile(domain, items) {
  return `${header(domain)}import type { PipeExample } from '../pipe-example.model';

export const ${domain.toUpperCase()}_EXAMPLES = ${JSON.stringify(
    items.map(item => example(item, DOMAINS[domain])),
    null,
    2
  ).replace(
    /^(\s*)"(\w+)":/gm,
    '$1$2:'
  )} as const satisfies readonly PipeExample[];
`;
}

function adaptersFile(domain, items) {
  const body = items
    .map(item => {
      const keyed = item.generics.includes('keyof');
      const guards = item.parameters.map(parameter => {
        const code = guard(parameter.type, keyed);
        return parameter.optional ? `optional(${code})` : code;
      });
      const count = item.parameters.length - 1 - (item.localized ? 1 : 0);
      const selected = [
        'value',
        ...Array.from({ length: count }, (_, i) => `parameters[${i}]`),
        ...(item.localized ? ['locale'] : []),
      ];
      const used = item.localized
        ? ['value', count ? 'parameters' : '_parameters', 'locale']
        : count
          ? ['value', 'parameters']
          : ['value'];
      const types = item.parameters.map(parameter => {
        const type =
          keyed && parameter.type === 'MaybeList<T>'
            ? 'readonly JsonRecord[] | null | undefined'
            : keyed && parameter.type === 'K'
              ? 'string'
              : expand(parameter.type)
                  .replace(/\b[TS]\b/g, 'unknown')
                  .replace('DateInput', 'string | number | Date');
        return `${parameter.name}: ${type}${parameter.optional ? ' | undefined' : ''}`;
      });
      const call = item.generics
        ? `(${types.join(', ')}) => ${item.name}(${item.parameters.map(p => p.name).join(', ')})`
        : item.name;
      return `${item.name}: adapt(${call}, [${guards.join(', ')}], (${used.join(', ')}) => [${selected.join(', ')}]),`;
    })
    .join('\n');
  const helpers = [
    'adapt',
    'arrayOf',
    'boolean',
    'dateInput',
    'key',
    'nullable',
    'number',
    'oneOf',
    'optional',
    'record',
    'recordOf',
    'text',
    'unknownValue',
  ].filter(name => new RegExp(`(?<![\\w.])${name}(?=[(,\\])])`).test(body));
  return `${header(domain)}import { ${items.map(item => item.name).join(', ')} } from 'extra-pipe';
import type { ${body.includes('JsonRecord') ? 'JsonRecord, ' : ''}PipeAdapter } from './json-contracts';
import { ${helpers.join(', ')} } from './json-contracts';

export const ${domain.toUpperCase()}_ADAPTERS = {
${body}
} satisfies Readonly<Record<string, PipeAdapter>>;
`;
}

function referenceFile(domains) {
  const cell = text => text.replaceAll('|', '\\|').replaceAll('\n', '↵');
  const code = text =>
    text.includes('`') ? `\`\` ${text} \`\`` : `\`${text}\``;
  return `<!-- Generated by scripts/generate-pipes.mjs. Do not edit. -->

# API reference: generated domains

${total} pure standalone pipes. Each has a typed function with the same name, and a class named after it with a \`Pipe\` suffix. Missing or invalid input and parameters give \`null\`, empty text, \`false\` or an empty list, depending on the return type.

${domains
  .map(
    ([domain, items]) => `## ${capital(domain)} (${items.length})

| Pipe | Description | Example | Result |
| --- | --- | --- | --- |
${items.map(item => `| ${code(item.name)} | ${cell(item.description)} | ${code(cell(`${item.name}(${item.examples[0].args})`))} | ${code(cell(item.examples[0].expected))} |`).join('\n')}
`
  )
  .join('\n')}`;
}

async function emit(file, content) {
  const path = resolve(root, file);
  const options = await prettier.resolveConfig(path);
  const output = await prettier.format(content, {
    ...options,
    plugins: [],
    parser: file.endsWith('.md') ? 'markdown' : 'typescript',
    endOfLine: 'lf',
  });
  const current = existsSync(path)
    ? readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
    : '';
  if (current === output) return;
  if (check) stale.push(file);
  else writeFileSync(path, output);
}

const documented = [];
for (const domain of Object.keys(DOMAINS)) {
  const items = readFunctions(domain);
  documented.push([domain, items]);
  total += items.length;
  await emit(
    `${library}/${domain}/${domain}.pipes.ts`,
    pipesFile(domain, items)
  );
  await emit(
    `${library}/${domain}/${domain}.pipes.spec.ts`,
    specFile(domain, items)
  );
  await emit(
    `${library}/${domain}/index.ts`,
    `${header(domain)}export * from './${domain}.functions';\nexport * from './${domain}.pipes';\n`
  );
  await emit(
    `${website}/data/examples/${domain}.examples.ts`,
    examplesFile(domain, items)
  );
  await emit(
    `${website}/features/playground/${domain}-adapters.ts`,
    adaptersFile(domain, items)
  );
}
await emit('docs/API-1000.md', referenceFile(documented));
assert.deepEqual(stale, [], 'Run npm run generate:pipes; out-of-date files');
console.log(`${check ? 'PASS: up to date,' : 'Generated'} ${total} pipes.`);
