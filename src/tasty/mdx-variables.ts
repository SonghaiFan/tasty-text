import type {} from 'micromark-extension-mdxjs-esm';
import { parse } from 'acorn';
import type { Processor } from 'unified';
import type { Extension, Tokenizer, State, Token } from 'micromark-util-types';
import type { Program, Expression, Pattern, Identifier, ObjectExpression, Property } from 'estree';
import type { Root } from 'mdast';
import type { VFile } from 'vfile';
import type { MdxJsxFlowElement, MdxJsxTextElement } from 'mdast-util-mdx-jsx';

type SliderNode = MdxJsxFlowElement | MdxJsxTextElement;
type Definition = { name: string; properties: Property[] };
const dataKey = 'tastySliderVariables';
const identifier = (name: string): Identifier => ({ type: 'Identifier', name });
const literal = (value: string | number): Expression => ({ type: 'Literal', value });
const property = (name: string, value: Expression): Property => ({ type: 'Property', key: identifier(name), value, kind: 'init', method: false, shorthand: false, computed: false });
const reserved = new Set('await break case catch class const continue debugger default delete do else enum export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with yield eval arguments'.split(' '));

function attribute(node: SliderNode, name: string): Expression | undefined {
  const attr = node.attributes.find(attr => attr.type === 'mdxJsxAttribute' && attr.name === name);
  if (!attr || attr.type !== 'mdxJsxAttribute') return undefined;
  if (typeof attr.value === 'string') return literal(attr.value);
  const statement = attr.value?.data?.estree?.body[0];
  return statement?.type === 'ExpressionStatement' ? statement.expression as Expression : undefined;
}

/** Parse standalone const blocks using Markdown's block boundaries, not source rewriting. */
export function remarkTastyConstants(this: Processor) {
  // remark-parse reads micromark extensions from processor data.
  const data = this.data() as { micromarkExtensions?: Extension[] };
  const extensions = data.micromarkExtensions || (data.micromarkExtensions = []);
  extensions.push({ flow: { 99: { tokenize: tokenizeConstants, concrete: true } } });
}

const isLineEnding = (code: number | null) => code !== null && code >= -5 && code <= -3;

const nextBlank: Tokenizer = function(effects, ok, nok) {
  return start;
  function start(code: number | null): State | undefined {
    effects.enter('lineEndingBlank');
    effects.consume(code!);
    effects.exit('lineEndingBlank');
    return whitespace;
  }
  function whitespace(code: number | null): State | undefined {
    if (code === null || isLineEnding(code)) return ok(code);
    if (code === 32 || code === -2 || code === -1) {
      effects.enter('linePrefix');
      effects.consume(code);
      effects.exit('linePrefix');
      return whitespace;
    }
    return nok(code);
  }
};

const tokenizeConstants: Tokenizer = function(effects, ok, nok) {
  const context = this;
  let token: Token;
  let word = '';
  return start;
  function start(code: number | null): State | undefined {
    // Never interrupt prose or treat indented/list/quoted code as declarations.
    if (context.interrupt || context.now().column !== 1) return nok(code);
    token = effects.enter('mdxjsEsm');
    effects.enter('mdxjsEsmData');
    return keyword(code);
  }
  function keyword(code: number | null): State | undefined {
    if (word.length < 5 && code === 'const'.charCodeAt(word.length)) {
      word += String.fromCharCode(code);
      effects.consume(code);
      return keyword;
    }
    if (word === 'const' && (code === 32 || code === -2)) return inside(code);
    return nok(code);
  }
  function inside(code: number | null): State | undefined {
    if (code === null || isLineEnding(code)) {
      effects.exit('mdxjsEsmData');
      return lineEnd(code);
    }
    effects.consume(code);
    return inside;
  }
  function lineEnd(code: number | null): State | undefined {
    if (code === null) return finish(code);
    return effects.check({ tokenize: nextBlank, partial: true }, finish, continuation)(code);
  }
  function continuation(code: number | null): State | undefined {
    effects.enter('lineEnding');
    effects.consume(code!);
    effects.exit('lineEnding');
    return nextLine;
  }
  function nextLine(code: number | null): State | undefined {
    if (code === null) return finish(code);
    if (isLineEnding(code)) return continuation(code);
    effects.enter('mdxjsEsmData');
    return inside(code);
  }
  function finish(code: number | null): State | undefined {
    const source = context.sliceSerialize({ start: token.start, end: context.now() });
    let program: ReturnType<typeof parse>;
    try {
      program = parse(source, { ecmaVersion: 'latest', sourceType: 'module' });
    } catch (error) {
      // Incomplete objects, strings and expressions can contain blank lines.
      const syntax = error as SyntaxError & { pos?: number };
      if (code !== null && (syntax.pos === source.length || /Unterminated (?:template|comment)/.test(syntax.message))) return continuation(code);
      throw new Error(`Invalid const block at line ${token.start.line}: ${syntax.message}`);
    }
    if (program.body.some(node => node.type !== 'VariableDeclaration' || node.kind !== 'const')) {
      throw new Error(`Const blocks only accept const declarations (line ${token.start.line}). Separate declarations from MDX with a blank line.`);
    }
    Object.assign(effects.exit('mdxjsEsm'), { estree: program });
    return ok(code);
  }
};

/** Collect declarations before MDX lowers JSX, including sliders after their uses. */
export function remarkTastyVariables() {
  return (tree: Root, file: VFile) => {
    const definitions: Definition[] = [];
    function visit(node: { type: string; children?: unknown[] }) {
      if ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && (node as SliderNode).name === 'Slider') {
        const slider = node as SliderNode;
        const name = attribute(slider, 'name');
        if (name?.type === 'Literal' && typeof name.value === 'string') {
          if (!/^[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*$/u.test(name.value) || reserved.has(name.value)) {
            file.fail(`Slider name "${name.value}" must be a valid JavaScript variable name.`, slider);
          }
          if (definitions.some(definition => definition.name === name.value)) file.fail(`Slider variable "${name.value}" is declared more than once.`, slider);
          if (slider.attributes.some(attr => attr.type === 'mdxJsxExpressionAttribute')) file.fail('Named slider declarations must use explicit attributes instead of spread props.', slider);
          definitions.push({ name: name.value, properties: [property('name', name),
            ...['min', 'max', 'step', 'defaultValue'].flatMap(key => {
              const value = attribute(slider, key);
              return value ? [property(key, value)] : [];
            }),
          ] });
        }
      }
      node.children?.forEach(child => visit(child as typeof node));
    }
    visit(tree);
    file.data[dataKey] = definitions;
  };
}

function bindings(pattern: Pattern): string[] {
  switch (pattern.type) {
    case 'Identifier': return [pattern.name];
    case 'RestElement': return bindings(pattern.argument);
    case 'AssignmentPattern': return bindings(pattern.left);
    case 'ArrayPattern': return pattern.elements.flatMap(element => element ? bindings(element) : []);
    case 'ObjectPattern': return pattern.properties.flatMap(item => bindings(item.type === 'RestElement' ? item.argument : item.value as Pattern));
    default: return [];
  }
}

/** Bind the complete document render in one subscribed scope, preserving React children. */
export function recmaTastyVariables() {
  return (tree: Program, file: VFile) => {
    const definitions = file.data[dataKey] as Definition[] | undefined;
    if (!definitions?.length) return;
    const declared = new Set<string>();
    for (const statement of tree.body) {
      const node = statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement;
      if (node?.type === 'ImportDeclaration') node.specifiers.forEach(specifier => declared.add(specifier.local.name));
      if (node?.type === 'VariableDeclaration') node.declarations.forEach(item => bindings(item.id).forEach(name => declared.add(name)));
      if ((node?.type === 'FunctionDeclaration' || node?.type === 'ClassDeclaration') && node.id) declared.add(node.id.name);
    }
    for (const { name } of definitions) {
      if (declared.has(name) || name === 'props') file.fail(`Slider variable "${name}" conflicts with an existing MDX binding.`);
    }
    const content = tree.body.find(node => node.type === 'FunctionDeclaration' && node.id?.name === '_createMdxContent');
    if (!content || content.type !== 'FunctionDeclaration') file.fail('Unable to find the MDX content function for slider variables.');
    for (const statement of content.body.body) {
      if (statement.type === 'VariableDeclaration') statement.declarations.forEach(item => bindings(item.id).forEach(name => declared.add(name)));
    }
    for (const { name } of definitions) {
      if (declared.has(name)) file.fail(`Slider variable "${name}" conflicts with an existing MDX binding.`);
    }
    const returned = content.body.body.find(node => node.type === 'ReturnStatement');
    if (!returned || returned.type !== 'ReturnStatement' || returned.argument?.type !== 'CallExpression') file.fail('Slider variables require the standard compiled MDX JSX runtime.');
    const original = returned.argument;
    const component: Expression = { type: 'MemberExpression', object: {
      type: 'MemberExpression', object: identifier('props'), property: identifier('components'), computed: false, optional: false,
    }, property: identifier('VariableScope'), computed: false, optional: false };
    const options: ObjectExpression = { type: 'ObjectExpression', properties: [
      property('definitions', { type: 'ArrayExpression', elements: definitions.map(definition => ({ type: 'ObjectExpression', properties: definition.properties })) }),
      property('children', { type: 'ArrowFunctionExpression', async: false, expression: true,
        params: [{ type: 'ObjectPattern', properties: definitions.map(({name}) => ({ type: 'Property' as const, key: identifier(name), value: identifier(name), kind: 'init' as const, method: false, computed: false, shorthand: true })) }], body: original }),
    ] };
    // The wrapper has one dynamic child. Using jsxs would mark it as static.
    let runtimeName: Identifier | undefined;
    let development = false;
    for (const node of tree.body) {
      if (node.type === 'ImportDeclaration' && /\/jsx-(?:dev-)?runtime$/.test(String(node.source.value))) {
        development = String(node.source.value).endsWith('/jsx-dev-runtime');
        const imported = development ? 'jsxDEV' : 'jsx';
        const existing = node.specifiers.find(specifier => specifier.type === 'ImportSpecifier' && specifier.imported.type === 'Identifier' && specifier.imported.name === imported);
        if (existing) runtimeName = existing.local;
        else {
          let name = '_tastyJsx';
          while (declared.has(name)) name += '_';
          runtimeName = identifier(name);
          node.specifiers.push({ type: 'ImportSpecifier', imported: identifier(imported), local: runtimeName });
        }
      }
      if (node.type === 'VariableDeclaration') for (const declaration of node.declarations) {
        if (declaration.id.type !== 'ObjectPattern' || declaration.init?.type !== 'MemberExpression' ||
          declaration.init.object.type !== 'Identifier' || declaration.init.object.name !== 'arguments') continue;
        const properties = declaration.id.properties;
        development = properties.some(item => item.type === 'Property' && item.key.type === 'Identifier' && item.key.name === 'jsxDEV');
        const imported = development ? 'jsxDEV' : 'jsx';
        const existing = properties.find(item => item.type === 'Property' && item.key.type === 'Identifier' && item.key.name === imported);
        if (existing?.type === 'Property' && existing.value.type === 'Identifier') runtimeName = existing.value;
        else {
          let name = '_tastyJsx';
          while (declared.has(name)) name += '_';
          runtimeName = identifier(name);
          properties.push({ type: 'Property', key: identifier(imported), value: runtimeName, kind: 'init', method: false, computed: false, shorthand: false });
        }
      }
    }
    if (!runtimeName) file.fail('Slider variables require the automatic MDX JSX runtime.');
    returned.argument = { type: 'CallExpression', callee: runtimeName, optional: false,
      arguments: [component, options, ...(development ? [{ type: 'UnaryExpression' as const, operator: 'void' as const, prefix: true as const, argument: literal(0) }, { type: 'Literal' as const, value: false }] : [])] };

  };
}

/** Pass these options to @mdx-js/mdx or its Rollup/Vite integration. */
export const tastyVariablePlugins = { remarkPlugins: [remarkTastyConstants, remarkTastyVariables], recmaPlugins: [recmaTastyVariables] };
