import { readFileSync, writeFileSync } from 'node:fs';

const path = 'src/styles/global.css';
let css = readFileSync(path, 'utf8');
if (!css.includes("tokens.css")) {
  css = `@import './tokens.css';\r\n\r\n${css}`;
}
css = css.replace(/:root \{[\s\S]*?\r?\n\}\r?\n/, '');
writeFileSync(path, css, 'utf8');
console.log('global.css Ligado aos tokens; :root removido.');
