const menu = document.querySelector('#menu');
menu.onclick = () =>
  menu.setAttribute(
    'aria-expanded',
    document.querySelector('nav').classList.toggle('open'),
  );
document.querySelector('nav').onclick = () => {
  if (menu.getAttribute('aria-expanded') === 'true') menu.click();
};
let current = 0;
const photos = ['gutter', 'fence', 'build', 'wood'];
document.querySelectorAll('.slides button').forEach(
  (button, i) =>
    (button.onclick = () => {
      current = (current + (i ? 1 : -1) + photos.length) % photos.length;
      document.querySelector('.hero img').src =
        '/saul/assets/' + photos[current] + '.webp';
    }),
);
const form = document.querySelector('form');
if (form) setup();
async function setup() {
  const slug = 'saul-2-paul-test',
    status = form.querySelector('output'),
    submit = form.querySelector('button');
  let token = '',
    key = crypto.randomUUID(),
    busy = false;
  const unavailable = () => {
    submit.disabled = true;
    status.textContent =
      'TEST intake is unavailable. Call 850-621-0757 for help.';
  };
  try {
    const response = await fetch('/api/intake-profile?slug=' + slug);
    const config = await response.json();
    if (!response.ok || !config.ready || !config.site_key) return unavailable();
    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onerror = unavailable;
    script.onload = () => {
      status.textContent = 'Complete verification to continue.';
      window.turnstile.render('#challenge', {
        sitekey: config.site_key,
        action: 'estimate_request',
        callback: (t) => {
          token = t;
          submit.disabled = busy;
          if (!busy && status.textContent.startsWith('Complete'))
            status.textContent = '';
        },
        'expired-callback': () => {
          token = '';
          submit.disabled = true;
        },
        'error-callback': unavailable,
      });
    };
    form.oninput = () => {
      if (!busy) key = crypto.randomUUID();
    };
    form.onsubmit = async (event) => {
      event.preventDefault();
      if (busy || !token || !form.reportValidity()) return;
      busy = true;
      submit.disabled = true;
      const { honeypot, ...values } = Object.fromEntries(new FormData(form));
      const payload = {
        ...values,
        description: form.dataset.kind + ': ' + values.description.trim(),
        region: 'FL',
        country_code: 'US',
        preferred_appointment: '',
        email_consent: values.contact_preference === 'email',
        sms_consent: false,
        consent_version: 'contact-v1',
      };
      status.textContent = 'Sending…';
      try {
        const res = await fetch('/api/intake-submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            slug,
            payload,
            verification_token: token,
            honeypot,
            idempotency_key: key,
          }),
        });
        if (res.status !== 202 || !(await res.json()).accepted) throw Error();
        form.replaceChildren(status);
        status.textContent = 'Contractor Suite accepted your TEST request.';
      } catch {
        status.textContent =
          'We could not confirm receipt. Check your details or call 850-621-0757.';
        busy = false;
        token = '';
        window.turnstile.reset();
      }
    };
    document.head.append(script);
  } catch {
    unavailable();
  }
}
