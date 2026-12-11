/* Contact-section enquiry form. Posts to /api/enquiries (server.js). Builds DOM with text nodes only. */
(() => {
  const root = document.getElementById('enquiry');
  if (!root) return;
  const el = (t, a = {}, ...k) => {
    const n = document.createElement(t);
    for (const [key, v] of Object.entries(a)) { if (key === 'class') n.className = v; else if (key in n) n[key] = v; else n.setAttribute(key, v); }
    k.flat().forEach(c => n.append(c instanceof Node ? c : document.createTextNode(c)));
    return n;
  };
  const lab = (text, input) => el('label', { class: 'eq-f' }, el('span', {}, text), input);
  const name = el('input', { name: 'name', required: true, maxLength: 100, autocomplete: 'name' });
  const email = el('input', { name: 'email', type: 'email', maxLength: 150, autocomplete: 'email' });
  const phone = el('input', { name: 'phone', type: 'tel', maxLength: 30, autocomplete: 'tel' });
  const company = el('input', { name: 'company', maxLength: 120, autocomplete: 'organization' });
  const product = el('select', { name: 'product' }, el('option', { value: '' }, 'Not sure yet'));
  const prods = (window.GA_CONTENT && window.GA_CONTENT.products) || [];
  prods.forEach(p => product.append(el('option', { value: p.name }, p.name)));
  const message = el('textarea', { name: 'message', required: true, rows: 4, maxLength: 2000 });
  const trap = el('input', { name: 'website', tabIndex: -1, autocomplete: 'off', 'aria-hidden': 'true' });
  const status = el('p', { class: 'eq-s', role: 'status' });
  const btn = el('button', { type: 'submit', class: 'eq-b' }, 'Send enquiry');

  const form = el('form', { class: 'eq', novalidate: true },
    el('h3', {}, 'Send us ', el('em', {}, 'a message')),
    el('div', { class: 'eq-g' }, lab('Name', name), lab('Company', company), lab('Email', email), lab('Phone', phone)),
    lab('Interested in', product), lab('Message', message),
    el('div', { class: 'eq-hp', 'aria-hidden': 'true' }, trap),
    el('div', { class: 'eq-row' }, btn, status));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'eq-s'; status.textContent = '';
    if (!name.value.trim()) return fail('Please enter your name.', name);
    if (!email.value.trim() && !phone.value.trim()) return fail('Please share an email or phone number.', email);
    if (!message.value.trim()) return fail('Please write a short message.', message);
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const r = await fetch('/api/enquiries', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: name.value, email: email.value, phone: phone.value, company: company.value, product: product.value, message: message.value, website: trap.value })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Could not send. Please email us instead.');
      form.reset(); status.className = 'eq-s ok'; status.textContent = 'Thank you — we’ll get back to you shortly.';
    } catch (err) {
      status.className = 'eq-s bad'; status.textContent = err.message === 'Failed to fetch' ? 'Could not send. Please email us instead.' : err.message;
    } finally { btn.disabled = false; btn.textContent = 'Send enquiry'; }
  });
  function fail(msg, field) { status.className = 'eq-s bad'; status.textContent = msg; field.focus(); }
  root.append(form);
})();
