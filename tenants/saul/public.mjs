// Run from the repository root. Only dist/saul-public belongs on the public host.
import './generate.mjs';
import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  cpSync,
} from 'node:fs';
const output = 'dist/saul-public/';
const source = 'dist/saul/';
mkdirSync(output, { recursive: true });
cpSync(new URL('./assets', import.meta.url), output + 'assets', {
  recursive: true,
});
for (const file of readdirSync(source, { recursive: true }).filter((file) =>
  file.endsWith('index.html'),
)) {
  const html = readFileSync(source + file, 'utf8')
    .replaceAll('/saul/', '/')
    .replace('noindex,nofollow', 'index,follow')
    .replace(
      'href="/preview/customer-portal"',
      'href="https://eaglevision-contractor-staging.netlify.app/preview/customer-portal"',
    )
    .replace(
      'TEST preview. Use sample details only.',
      'Complete this form to open a draft in your email app. Review it and press Send there.',
    )
    .replace('Checking availability…', '')
    .replace('disabled class="btn">Send ', 'class="btn">Prepare email for ')
    .replace(
      'This sends a question to Saul 2 Paul.',
      'Email your question to Saul 2 Paul.',
    );
  mkdirSync(output + file.slice(0, -10), { recursive: true });
  writeFileSync(output + file, html);
}
const ui = readFileSync(source + 'assets/site.js', 'utf8')
  .split('if (form) setup();')[0]
  .replace('/saul/assets/', '/assets/');
writeFileSync(
  output + 'assets/site.js',
  ui +
    `
if (form) form.onsubmit = (event) => {
  event.preventDefault();
  const fields = [...new FormData(form)].filter(([key]) => key !== 'honeypot');
  const body = fields.map(([key, value]) => key.replaceAll('_',' ') + ': ' + value).join('\\n');
  form.querySelector('output').textContent = 'Send the draft from your email app. If it did not open, call 850-621-0757 or email info@saul2paulgutters.com.';
  location.href = 'mailto:info@saul2paulgutters.com?subject=' + encodeURIComponent(form.dataset.kind) + '&body=' + encodeURIComponent(body);
};
`,
);
cpSync(source + 'sitemap.xml', output + 'sitemap.xml');
writeFileSync(
  output + 'robots.txt',
  readFileSync(source + 'robots.txt', 'utf8').replace(
    'Disallow: /',
    'Allow: /',
  ),
);
