import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const pages = [
  ['index.html', 'Melanie Sumner, Chicago-based Accessibility Engineer, Global Speaker, and Author', null, ['accessibility, design systems, web standards, and developer experience.']],
  ['projects/index.html', 'Projects', 'Projects', ['A11y Automation Tracker', 'Please Fund A11y']],
  ['talks/index.html', 'Melanie Sumner&#39;s Talks', 'Talks', ['Accessibility is Reach', 'Ambitious For All']],
  ['resume/index.html', 'Melanie Sumner&#39;s Resume', 'Work Experience', ['Senior Design Systems Engineer', 'United States Navy']],
];

for (const [file, title, heading, content] of pages) {
  const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
  assert.ok(html.includes(`<title>${title}`), `${file} has the wrong title`);
  assert.match(html, /<h1(?:\s[^>]*)?>Melanie Sumner<\/h1>/, `${file} has the wrong h1`);
  if (heading) {
    assert.match(html, new RegExp(`<h2(?:\\s[^>]*)?>${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h2>`), `${file} has the wrong page heading`);
  }
  assert.doesNotMatch(html, /AI Mode/, `${file} still mentions AI Mode`);
  for (const text of ['Skip to main content', 'id="main"', ...content]) {
    assert.ok(html.includes(text), `${file} is missing ${text}`);
  }
  if (file === 'index.html') {
    assert.match(
      html.replace(/<[^>]*>/g, ''),
      /I also really like to\s+build mechanical keyboards\./,
      'home page keyboard sentence is missing a space before the link',
    );
  }
  for (const [path, label] of [['/', 'home'], ['/projects', 'projects'], ['/talks', 'talks'], ['/resume', 'resume'], ['https://melsumner.github.io', 'blog']]) {
    assert.ok(html.includes(`href="${path}">${label}</a>`), `${file} is missing the ${label} navigation link`);
  }
  console.log(`Checked ${file}`);
}
