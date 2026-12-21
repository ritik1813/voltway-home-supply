/* WhatsApp details form for the generated pages (blog, supplier, area, About). The home page has the
   React version in src/components/WaDetails.tsx; keep the two in step. Links marked data-wa-form open a
   short optional form (name, project type, order value, site) and then WhatsApp with those details typed
   in. Without this script the same links simply open WhatsApp. */
(function () {
  'use strict';
  var NUMBER = '919310765871';
  var TYPES = [
    ['Home / villa', 'Home or villa'],
    ['Office / fit-out', 'Office'],
    ['Factory / warehouse', 'Factory or warehouse'],
    ['Building / builder floor', 'Builder or contractor'],
    ['Architect / designer', 'Architect or designer'],
  ];
  var VALUES = ['₹50,000 – 1 lakh', '₹1–5 lakh', '₹5–25 lakh', '₹25 lakh+'];
  var WA_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';

  var dialog = null;
  var current = { place: 'PAGE', intro: '' };

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }

  function build() {
    var chips = TYPES.map(function (t) {
      return '<label class="qf-chip"><input type="radio" name="wa-type" value="' + t[0] + '"><span>' + t[1] + '</span></label>';
    }).join('');
    var options = VALUES.map(function (v) { return '<option>' + v + '</option>'; }).join('');
    dialog = el(
      '<dialog class="wa-dialog" aria-labelledby="wa-dialog-title">' +
      '<form class="wa-dialog-body">' +
      '<div class="wa-dialog-head"><span class="wa-dialog-icon">' + WA_ICON + '</span>' +
      '<div><h2 id="wa-dialog-title">Chat on WhatsApp</h2><p>A few details help us reply with prices faster. All optional.</p></div>' +
      '<button type="button" class="wa-dialog-close" aria-label="Close">×</button></div>' +
      '<div class="qf-field"><label for="wa-name">Your name</label><input id="wa-name" type="text" autocomplete="name" placeholder="Your name"></div>' +
      '<fieldset class="qf-field"><legend>What are you building?</legend><div class="qf-chips">' + chips + '</div></fieldset>' +
      '<div class="qf-row"><div class="qf-field"><label for="wa-value">Approx. order value</label><select id="wa-value"><option value="">Choose</option>' + options + '</select></div>' +
      '<div class="qf-field"><label for="wa-site">Site location</label><input id="wa-site" type="text" placeholder="e.g. Sector 82, Gurugram"></div></div>' +
      '<button type="submit" class="btn qf-wa-btn">' + WA_ICON + ' Open WhatsApp</button>' +
      '<button type="button" class="wa-dialog-skip">Skip and open WhatsApp</button>' +
      '</form></dialog>'
    );
    document.body.appendChild(dialog);
    dialog.querySelector('.wa-dialog-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); send(true); });
    dialog.querySelector('.wa-dialog-skip').addEventListener('click', function () { send(false); });
  }

  function value(sel) {
    var node = dialog.querySelector(sel);
    return node ? String(node.value || '').trim() : '';
  }

  function send(withDetails) {
    var typeInput = dialog.querySelector('input[name="wa-type"]:checked');
    var type = withDetails && typeInput ? typeInput.value : '';
    var orderValue = withDetails ? value('#wa-value') : '';
    var lines = ['Hi JP Pro Supply, ' + (current.intro || "I'd like a quote.")];
    if (withDetails) {
      var name = value('#wa-name');
      var site = value('#wa-site');
      lines.push('');
      if (name) lines.push('Name: ' + name);
      if (type) lines.push('Project: ' + type);
      if (orderValue) lines.push('Approx. order value: ' + orderValue);
      if (site) lines.push('Site location: ' + site);
      lines.push('', 'Page: ' + location.pathname, 'Sent from jpprosupply.com');
    }
    var url = 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    // Only the project type and value band go to analytics, never the name or site.
    if (window.jpTrack) {
      url = window.jpTrack.wa(url, current.place, 'contact_whatsapp', {
        project_type: type || 'none',
        order_value: orderValue || 'none',
        details: withDetails,
      });
    }
    window.open(url, '_blank', 'noopener');
    dialog.close();
  }

  function open(link) {
    if (!dialog) build();
    var tagged = link.closest('[data-track]');
    current = {
      place: tagged ? tagged.getAttribute('data-track') : 'PAGE',
      intro: link.getAttribute('data-wa-intro') || '',
    };
    if (window.jpTrack) window.jpTrack.event('wa_form_open', { place: current.place });
    dialog.showModal();
  }

  if (typeof HTMLDialogElement !== 'function') return; // very old browsers: links open WhatsApp directly
  window.jpWaFormReady = true; // tells track.js these links are counted when the form is sent
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[data-wa-form]') : null;
    if (!link) return;
    e.preventDefault();
    open(link);
  });
})();
