import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { services, cities, financing, acorn } from './content.mjs';
const root = 'dist/saul/',
  url = 'https://saul2paulgutters.com/',
  base = '/saul/',
  assets = base + 'assets/';
mkdirSync(root, { recursive: true });
cpSync(new URL('./assets', import.meta.url), root + 'assets', {
  recursive: true,
});
const slug = (s) => s.toLowerCase().replaceAll(' ', '-');
const path = (k) => base + (k ? k + '/' : '');
const logo =
  '<img width="126" height="84" src="' +
  assets +
  'saul-2-paul-builders-and-gutters-logo-transparent.png" alt="Saul 2 Paul Builders and Gutters">';
const icons = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  phone: 'M6 3H3C2 13 11 22 21 21v-5l-5-2-2 2q-4-2-6-6l2-2-2-5Z',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 6 0 0 1 16 0v2',
  star: 'M12 2l3 6.5 7 .9-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-.9Z',
  home: 'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
  shield: 'M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M8 12l3 3 5-6',
  award: 'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
};
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const call = `<a class="call" href="tel:+18506210757">${icon('phone')}850-621-0757</a>`;
const mail =
  '<a href="mailto:info@saul2paulgutters.com">info@saul2paulgutters.com</a>';
const cta = (label = 'Get a Free Estimate') =>
  `<a class="btn" href="${path('free-estimate')}">${label} ${icon('arrow')}</a>`;
const link = (k, l) => `<a href="${path(k)}">${l}</a>`;
const finance = `<section class="finance"><div class="wrap"><h2>${financing}</h2><p>Ask about gutter financing, fence financing or a construction loan through Acorn Finance. All financing is subject to lender approval. Your payment depends on the amount borrowed, rate and term.</p><a class="btn" href="${acorn.replace('&', '&amp;')}">Pre-qualify with Acorn Finance ${icon('arrow')}</a> ${link('free-estimate', 'Get a free estimate')}</div></section>`;
const trust = `<div class="trust"><div class="wrap">${[
  ['star', '4.8 Google', 'Rating'],
  ['home', '100+ Homes', 'Protected'],
  ['clock', '3 Years', 'Serving the Emerald Coast'],
  ['shield', 'Licensed', '& Insured'],
  ['award', 'Lifetime', 'Workmanship Warranty'],
]
  .map(([i, t, d]) => `<div>${icon(i)}<span><b>${t}</b>${d}</span></div>`)
  .join('')}</div></div>`;
const areas = `<section id="areas" class="wrap"><small>Service areas</small><h2>Across the Emerald Coast</h2><div class="cities">${Object.keys(
  cities,
)
  .map((c) => link(slug(c), c + icon('arrow')))
  .join('')}</div>${cta()}</section>`;
const cards = `<section class="wrap"><small>Our services</small><div class="row"><h2>What we do</h2>${cta()}</div><div class="grid">${Object.entries(
  services,
)
  .map(
    ([k, [n, , d, p]]) =>
      `<a href="${path(k)}"><img loading="lazy" src="${assets + p}.webp" alt=""><h3>${n} ${icon('arrow')}</h3><p>${d}</p></a>`,
  )
  .join('')}</div></section>`;
const details = (list) =>
  `<section class="wrap"><div class="grid">${list.map(([h, p]) => `<article><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>${cta()}</section>`;
const form = (
  contact,
  inquiry = false,
) => `<section class="wrap split"><div><small>Saul 2 Paul</small>${inquiry ? '<h2>Ask about financing</h2>' : contact ? '<h1>Contact us</h1>' : '<h1>Free estimate</h1>'}<p>${inquiry ? 'Ask us about financing a gutter, fence or construction project. This sends a question to Saul 2 Paul. It does not start a credit application. Leave out banking and credit details.' : contact ? 'What can we help you with?' : 'Tell us about your property and the work you have in mind.'}</p>${call}<p>${mail}</p>${contact ? cta() : ''}</div><form data-kind="${inquiry ? 'Financing inquiry' : contact ? 'Contact' : 'Estimate'}"><strong>TEST preview. Use sample details only.</strong>
${[
  ['Name', 'name', 200],
  ['Phone', 'phone', 40, 'tel'],
  ['Email', 'email', 254, 'email'],
  ['Street address', 'address', 500],
  ['City', 'city', 120],
  ['Florida ZIP code', 'postal_code', 5],
]
  .map(
    ([l, n, m, t]) =>
      `<label>${l}<input name="${n}" type="${t || 'text'}" required maxlength="${m}" ${m === 5 ? 'pattern="[0-9]{5}"' : ''}></label>`,
  )
  .join('')}
<label>Property<select name="property_type"><option value="residential">Residential</option><option value="commercial">Commercial</option></select></label>
${inquiry ? '<input type="hidden" name="service_category" value="Financing">' : `<label>Service<select name="service_category">${['Gutters', 'Privacy fences', 'Construction', 'Financing', 'Other'].map((s) => '<option>' + s + '</option>').join('')}</select></label>`}
<label>Project or question<textarea required minlength="10" maxlength="2500" name="description"></textarea></label>
<label>How should we reply?<select name="contact_preference"><option value="phone">Call me</option><option value="email">I agree to email about this request</option></select></label>
<input hidden name="honeypot" autocomplete="off"><div id="challenge"></div><button disabled class="btn">Send ${inquiry ? 'financing question' : contact ? 'message' : 'estimate request'} ${icon('arrow')}</button><output role="status">Checking availability…</output></form></section>`;
const pages = {
  '': [
    'Home',
    'Built to protect.<br><em>Built to last.</em>',
    'Seamless gutters, privacy fences and construction for homes and businesses along Florida’s Emerald Coast.',
    'gutter',
    trust +
      cards +
      finance +
      `<section class="dark"><div class="wrap"><small>Saul 2 Paul Builders and Gutters</small><h2>Built on Faith. Built to Last.</h2><div class="grid"><p><b>Integrity</b><br>We explain what can be repaired and what needs replacing.</p><p><b>Craftsmanship</b><br>We check the gutter pitch, gate swing and finish before we leave.</p><p><b>Service</b><br>Call us with questions about your work or warranty.</p></div>${cta()}</div></section>` +
      areas,
  ],
  ...Object.fromEntries(
    Object.entries(services).map(([k, [n, h, d, p, list]]) => [
      k,
      [
        n,
        h,
        d,
        p,
        (p === 'fence'
          ? `<img class="wood" src="${assets}wood.webp" alt="Wood privacy fence with a gate">`
          : '') +
          details(list) +
          finance +
          areas,
      ],
    ]),
  ),
  financing: [
    'Financing',
    '',
    'Compare monthly payments for gutters, privacy fences and construction on the Emerald Coast.',
    'fence',
    finance.replace('<h2>', '<h1>').replace('</h2>', '</h1>') +
      details([
        [
          '1. Get a quote',
          'Start with a written estimate for the work, including removal and materials.',
        ],
        [
          '2. Pre-qualify',
          'Use the Acorn Finance link to check options for your project amount.',
        ],
        [
          '3. Compare offers',
          'Review the APR, fees, payment schedule and total repayment before choosing a lender.',
        ],
      ]) +
      form(true, true),
  ],
  'free-estimate': [
    'Free Estimate',
    '',
    'Request a free estimate for seamless gutters, fences or construction on Florida’s Emerald Coast.',
    'gutter',
    form(false),
  ],
  contact: [
    'Contact',
    '',
    'Call 850-621-0757 or contact Saul 2 Paul about fence repairs, gutter installation and existing projects.',
    'build',
    form(true),
  ],
};
for (const [city, [a, b]] of Object.entries(cities))
  pages[slug(city)] = [
    city,
    'Gutters and privacy fences in ' + city,
    city + ', FL. ' + a,
    'gutter',
    details([
      ['Planning in ' + city, b],
      [
        'Gutters',
        link('gutters', 'Compare seamless gutter profiles') +
          ' and ask about cleaning, repairs or new outlets.',
      ],
      [
        'Fences',
        link('privacy-fences', 'Compare vinyl and wood privacy fences') +
          ' for a new yard or storm replacement.',
      ],
    ]) +
      finance +
      areas,
  ];
const nav = ['', ...Object.keys(services), 'financing', 'contact'];
for (const [k, [name, title, desc, pic, body]] of Object.entries(pages)) {
  const canonical = url + path(k).slice(base.length);
  const pageTitle =
    (cities[name]
      ? 'Gutters & Privacy Fences in ' + name + ', FL'
      : k === 'financing'
        ? 'Fence Financing & Gutter Financing in Florida'
        : k
          ? name + ' | Emerald Coast, FL'
          : 'Gutters, Privacy Fences & Construction | Emerald Coast, FL') +
    ' | Saul 2 Paul';
  const faqs = [
    [
      cities[name]
        ? 'What should I include for a project in ' + name + '?'
        : 'What should I include in my estimate request?',
      cities[name]?.[1] ||
        'Include your project address, the work you need and any damage you’ve noticed.',
    ],
    [
      'Can I finance gutters or a privacy fence?',
      'Yes. You can check options through Acorn Finance. All offers are subject to lender approval.',
    ],
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: 'Saul 2 Paul Builders and Gutters',
        telephone: '+18506210757',
        email: 'info@saul2paulgutters.com',
        url,
        image: url + 'assets/' + pic + '.webp',
        areaServed: Object.keys(cities).map((c) => c + ', FL'),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  };
  mkdirSync('dist' + path(k), { recursive: true });
  writeFileSync(
    'dist' + path(k) + 'index.html',
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${pageTitle}</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">${Object.entries(
      {
        type: 'website',
        title: pageTitle,
        description: desc,
        url: canonical,
        image: url + 'assets/' + pic + '.webp',
      },
    )
      .map(([p, v]) => `<meta property="og:${p}" content="${v}">`)
      .join(
        '',
      )}<link rel="stylesheet" href="${assets}site.css"><script type="application/ld+json">${JSON.stringify(schema)}</script><script defer src="${assets}site.js"></script></head>
<body><header><div class="wrap">${link('', logo)}<nav>${nav.map((n) => `<a ${k === n ? 'aria-current="page"' : ''} href="${path(n)}">${pages[n][0]}</a>`).join('')}<a href="${base}#areas">Service Areas</a></nav><a class="login" href="/preview/customer-portal">${icon('user')}Client Login <sup>Preview</sup></a>${cta('Free Estimate')}<button id="menu" aria-label="Menu" aria-expanded="false">☰</button></div></header>
<main>${title ? `<div class="hero ${k ? 'inner' : ''}"><img fetchpriority="high" src="${assets + pic}.webp" alt=""><div class="wrap"><small>${k ? name : 'Serving Florida’s Emerald Coast'}</small><h1>${title}</h1><p>${desc}</p><div class="actions">${cta()}${call}</div>${k ? '' : `<div class="slides"><button aria-label="Previous photo">${icon('arrow')}</button><button aria-label="Next photo">${icon('arrow')}</button></div>`}</div></div>` : ''}
${body}<section class="wrap faq"><small>Common questions</small>${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}${cta()}</section></main>
<footer><div class="wrap"><div>${link('', logo)}<p>Built on Faith. Built to Last.</p></div><div>${nav.map((n) => link(n, pages[n][0])).join('')}</div><div>${call}${mail}${cta()}</div></div><div class="wrap">© 2027 Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters. <a href="https://eaglevisiondigital.com/">Website created by Eagle Vision Digital</a></div></footer></body></html>`,
  );
}
writeFileSync(
  root + 'robots.txt',
  'User-agent: *\nDisallow: /\nSitemap: ' + url + 'sitemap.xml\n',
);
writeFileSync(
  root + 'sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.keys(pages)
      .map(
        (k) => '<url><loc>' + url + path(k).slice(base.length) + '</loc></url>',
      )
      .join('') +
    '</urlset>',
);
