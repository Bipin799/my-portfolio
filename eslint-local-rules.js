module.exports = {
  'sort-imports-with-comments': {
    meta: {
      type: 'layout',
      docs: {
        description:
          'Auto-sort imports and inject group comments (react, third-party, mui, project-imports, assets)',
      },
      fixable: 'code',
      schema: [],
    },
    create(context) {
      const sourceCode = context.getSourceCode ? context.getSourceCode() : context.sourceCode;

      return {
        Program(node) {
          const imports = node.body.filter((n) => n.type === 'ImportDeclaration');
          if (imports.length === 0) return;

          const firstImport = imports[0];
          const lastImport = imports[imports.length - 1];

          const groups = {
            react: [],
            'third-party': [],
            mui: [],
            'project-imports': [],
            assets: [],
          };

          imports.forEach((imp) => {
            const source = imp.source.value;
            let group = 'third-party';

            const isAsset =
              /\.(css|scss|png|svg|jpe?g|webp|ico|gif|json)$/i.test(source) ||
              source.startsWith('@mui/icons-material');
            const isProject =
              source.startsWith('.') ||
              source.startsWith('/') ||
              source.startsWith('src/') ||
              source.startsWith('~');

            if (source.startsWith('react')) {
              group = 'react';
            } else if (isAsset) {
              group = 'assets';
            } else if (source.startsWith('@mui/') && !source.startsWith('@mui/icons-material')) {
              group = 'mui';
            } else if (isProject) {
              group = 'project-imports';
            }

            const text = sourceCode.getText(imp);

            if (source === '@mui/material') {
              const namedImports = [];
              imp.specifiers.forEach((spec) => {
                if (spec.type === 'ImportSpecifier') {
                  const importedName = spec.imported.name;
                  const localName = spec.local.name;
                  if (importedName[0] === importedName[0].toUpperCase()) {
                    // It's a component like Box, Drawer
                    let newText;
                    if (importedName === localName) {
                      newText = `import ${importedName} from '@mui/material/${importedName}';`;
                    } else {
                      newText = `import ${localName} from '@mui/material/${importedName}';`;
                    }
                    groups['mui'].push({
                      node: imp,
                      text: newText,
                      source: `@mui/material/${importedName}`,
                      name: importedName,
                      sortKey: importedName === 'Box' ? 'z_Box' : `a_${importedName}`,
                    });
                  } else {
                    // Function like useTheme, alpha
                    if (importedName === localName) {
                      namedImports.push(importedName);
                    } else {
                      namedImports.push(`${importedName} as ${localName}`);
                    }
                  }
                }
              });
              if (namedImports.length > 0) {
                groups['mui'].push({
                  node: imp,
                  text: `import { ${namedImports.join(', ')} } from '@mui/material';`,
                  source: '@mui/material',
                  name: '',
                  sortKey: '',
                });
              }
            } else {
              let sortKey = source;
              if (source === '@mui/material/Box') {
                sortKey = 'z_Box';
              } else if (source.startsWith('@mui/material/')) {
                sortKey = `a_${source}`;
              }
              groups[group].push({ node: imp, text, source, name: source, sortKey });
            }
          });

          for (const key in groups) {
            groups[key].sort((a, b) => {
              if (a.sortKey < b.sortKey) return -1;
              if (a.sortKey > b.sortKey) return 1;
              return 0;
            });
          }

          const newImportBlock = [];

          if (groups['react'].length > 0) {
            newImportBlock.push(groups['react'].map((i) => i.text).join('\n'));
          }
          if (groups['third-party'].length > 0) {
            newImportBlock.push(
              '// third-party\n' + groups['third-party'].map((i) => i.text).join('\n')
            );
          }
          if (groups['mui'].length > 0) {
            newImportBlock.push('// material-ui\n' + groups['mui'].map((i) => i.text).join('\n'));
          }
          if (groups['project-imports'].length > 0) {
            newImportBlock.push(
              '// projects-imports\n' + groups['project-imports'].map((i) => i.text).join('\n')
            );
          }
          if (groups['assets'].length > 0) {
            newImportBlock.push('// assets\n' + groups['assets'].map((i) => i.text).join('\n'));
          }

          const newCode = newImportBlock.join('\n\n');

          const start = firstImport.range[0];
          const end = lastImport.range[1];

          const commentsBefore = sourceCode.getCommentsBefore(firstImport);
          let replaceStart = start;
          const groupCommentTexts = [
            'third-party',
            'material-ui',
            'mui',
            'projects-imports',
            'assets',
          ];

          if (commentsBefore.length > 0) {
            const lastComment = commentsBefore[commentsBefore.length - 1];
            const commentValue = lastComment.value.trim().toLowerCase();
            if (groupCommentTexts.includes(commentValue)) {
              replaceStart = lastComment.range[0];
            }
          }

          const currentCodeSpan = sourceCode.text.slice(replaceStart, end);
          if (currentCodeSpan.replace(/\r\n/g, '\n') !== newCode.replace(/\r\n/g, '\n')) {
            context.report({
              loc: {
                start: firstImport.loc.start,
                end: lastImport.loc.end,
              },
              message: 'Imports are not sorted or commented according to project rules.',
              fix(fixer) {
                return fixer.replaceTextRange([replaceStart, end], newCode);
              },
            });
          }
        },
      };
    },
  },
};
