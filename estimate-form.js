(function () {
  'use strict';
  var form = document.querySelector('.estimate-form');
  if (!form || !window.fetch || !window.AbortController) return;
  var button = form.querySelector('button[type="submit"]');
  var status = document.getElementById('estimate-status');
  var help = document.getElementById('estimate-help');
  var label = button.textContent;
  var busy = false;
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    if (form.elements._honey.value) return;
    busy = true;
    button.disabled = true;
    button.textContent = 'Sending request…';
    form.setAttribute('aria-busy', 'true');
    status.hidden = false;
    status.textContent = 'Sending your request. Please wait…';
    help.hidden = true;
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);
    try {
      var response = await fetch('https://formsubmit.co/ajax/stwaterprofing94@gmail.com', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Request failed');
      var result = await response.json();
      if (result.success !== true && result.success !== 'true') throw new Error('Not accepted');
      button.textContent = '✓ Request sent';
      status.textContent = '✓ Request sent successfully! Thank you for contacting ST Roofing. We will contact you about your estimate. You do not need to submit again.';
      status.style.cssText = 'padding:16px;border:2px solid #16703b;border-radius:8px;background:#edf9f0;color:#14532d;font-weight:600;';
      status.setAttribute('tabindex', '-1');
      status.focus();
    } catch (error) {
      status.textContent = 'We could not confirm your request. Your details are still here. Please contact us using the options below before submitting again.';
      help.hidden = false;
      busy = false;
      button.disabled = false;
      button.textContent = label;
    } finally {
      clearTimeout(timer);
      form.removeAttribute('aria-busy');
    }
  });
})();
