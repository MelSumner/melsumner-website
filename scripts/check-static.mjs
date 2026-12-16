import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const pages = [
  ['index.html', 'Melanie Sumner, Chicago-based Accessibility Engineer, Global Speaker, and Author', 'My goal: make it easier to build accessible websites.', ['Toggle', 'AI Mode']],
  ['projects/index.html', 'Projects', 'Projects', ['A11y Automation Tracker', 'Please Fund A11y']],
  ['talks/index.html', 'Melanie Sumner&#39;s Talks', 'Talks', ['Accessibility is Reach', 'Ambitious For All']],
  ['resume/index.html', 'Melanie Sumner&#39;s Resume', 'Work Experience', ['Senior Design Systems Engineer', 'United States Navy']],
];

for (const [file, title, heading, content] of pages) {
  const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
  assert.ok(html.includes(`<title>${title}`), `${file} has the wrong title`);
  assert.match(html, new RegExp(`<h1(?:\\s[^>]*)?>${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h1>`), `${file} has the wrong heading`);
  for (const text of ['Skip to main content', 'id="main"', ...content]) {
    assert.ok(html.includes(text), `${file} is missing ${text}`);
  }
  console.log(`Checked ${file}`);
}
