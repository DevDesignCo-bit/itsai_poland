const smsButton = document.querySelector('[data-sms]');

if (smsButton) {
  const shortCode = document.querySelector('[data-shortcode]').textContent.trim();
  if (/^\d+$/.test(shortCode)) {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    smsButton.href = 'sms:' + shortCode + (isIOS ? '&' : '?') + 'body=ITSAI';
    document.getElementById('sms-help').textContent =
      'Kliknięcie otworzy aplikację SMS i przygotuje numer oraz treść wiadomości. ' +
      'Po wysłaniu SMS operator naliczy opłatę, a Ty otrzymasz dostęp do serwisu.';
  }
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(contactForm);
    const subject = 'ITSAI · ' + fields.get('issue');
    const body = 'Adres e-mail: ' + fields.get('email') + '\r\n\r\n' + fields.get('message');
    window.location.href = 'mailto:support@itsai-online.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
}

const topicForm = document.querySelector('.topic-form');
if (topicForm) {
  topicForm.addEventListener('submit', async event => {
    event.preventDefault();
    const input = document.getElementById('topic');
    const destination = document.getElementById('continue-itsai');
    try {
      await navigator.clipboard.writeText(input.value);
    } catch {
      input.focus();
      input.select();
    }
    destination.hidden = false;
    destination.focus();
  });
}
