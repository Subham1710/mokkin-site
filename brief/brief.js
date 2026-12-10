// The one-page brief at mokkin.in/brief.
// No backend: on submit we open WhatsApp (or email) with the answers prefilled, so nothing is stored on the site.
// The answers themselves are never sent to analytics, only which channel and timing were picked.
(function () {
  var WHATSAPP = '918587057678';
  var EMAIL = 'hello@mokkin.in';
  var form = document.getElementById('brief');
  var main = document.getElementById('top');

  function val(name) {
    var el = form.elements[name];
    return el ? String(el.value || '').trim() : '';
  }

  function validate() {
    var ok = true;
    ['what', 'who', 'when'].forEach(function (name) {
      var card = form.querySelector('[data-field="' + name + '"]');
      var bad = !val(name);
      card.classList.toggle('invalid', bad);
      if (bad && ok) {
        ok = false;
        var input = card.querySelector('textarea, input');
        if (input) input.focus();
      }
    });
    return ok;
  }

  // Clear the error as soon as the field is filled.
  form.addEventListener('input', function (e) {
    var card = e.target.closest('[data-field]');
    if (card && val(card.getAttribute('data-field'))) card.classList.remove('invalid');
  });

  function message() {
    var name = val('name');
    return [
      'Hi Mokkin, here is my one-page brief.',
      '',
      'What I want to build: ' + val('what'),
      'Who it is for: ' + val('who'),
      'When I need it: ' + val('when'),
      name ? 'Name: ' + name : ''
    ].filter(function (line, i, all) { return line !== '' || (i === 1); }).join('\n');
  }

  function send(method) {
    if (!validate()) return;
    var text = message();
    var url = method === 'email'
      ? 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('One-page brief') + '&body=' + encodeURIComponent(text)
      : 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
    // analytics.js listens for this and sends brief_submitted to Mixpanel.
    document.dispatchEvent(new CustomEvent('mokkin:brief_submitted', { detail: { submit_method: method, timing: val('when') } }));
    main.classList.add('sent');
    window.scrollTo(0, 0);
    // Same tab: popup blockers on phones often stop window.open after a delay.
    window.location.href = url;
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); send('whatsapp'); });
  document.getElementById('by-email').addEventListener('click', function () { send('email'); });
  document.getElementById('again').addEventListener('click', function () { main.classList.remove('sent'); });
})();
