import assert from 'node:assert/strict';
import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { test } from 'node:test';
import ts from 'typescript';

const packages = fileURLToPath(new URL('../../', import.meta.url));
function* sourceFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(path);
    else if (entry.name.endsWith('.ts')) yield path;
  }
}
function validateImport(name, file, sourceRoot, allowed) {
  if (name.startsWith('.')) {
    assert.ok(name.endsWith('.js'), `Expected ESM .js specifier in ${file}`);
    const target = realpathSync(resolve(dirname(file), name.replace(/\.js$/, '.ts')));
    const rel = relative(sourceRoot, target);
    assert.ok(rel !== '..' && !rel.startsWith('..' + sep), `Import escapes source: ${file}`);
  } else assert.ok(allowed.includes(name), `Forbidden dependency in ${file}: ${name}`);
}
test('pure domain and protocol dependency arrows are enforced by AST and manifest checks', () => {
  for (const [name, allowed] of [
    ['domain', []],
    ['game-protocol', ['@tflcity/domain']],
  ]) {
    const root = join(packages, name);
    const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    assert.deepEqual(Object.keys(manifest.dependencies ?? {}).sort(), allowed);
    for (const key of allowed) assert.equal(manifest.dependencies[key], 'workspace:*');
    for (const key of ['optionalDependencies', 'peerDependencies'])
      assert.deepEqual(Object.keys(manifest[key] ?? {}), []);
    const sourceRoot = realpathSync(join(root, 'src'));
    for (const file of sourceFiles(sourceRoot)) {
      const tree = ts.createSourceFile(
        file,
        readFileSync(file, 'utf8'),
        ts.ScriptTarget.Latest,
        true,
      );
      assert.equal(tree.referencedFiles.length, 0, 'No triple slash path references');
      assert.equal(tree.typeReferenceDirectives.length, 0, 'No ambient type dependencies');
      const visit = (node) => {
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
          if (node.moduleSpecifier) {
            assert.ok(ts.isStringLiteral(node.moduleSpecifier));
            validateImport(node.moduleSpecifier.text, file, sourceRoot, allowed);
          }
        }
        if (ts.isImportEqualsDeclaration(node)) assert.fail('No import equals');
        if (
          ts.isCallExpression(node) &&
          (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
            (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
        )
          assert.fail('No dynamic module loading in contracts');
        if (ts.isImportTypeNode(node)) {
          assert.ok(
            ts.isLiteralTypeNode(node.argument) && ts.isStringLiteral(node.argument.literal),
          );
          validateImport(node.argument.literal.text, file, sourceRoot, allowed);
        }
        ts.forEachChild(node, visit);
      };
      visit(tree);
    }
  }
});
