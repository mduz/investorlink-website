const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Demo form behaviour: opens a pre-filled email. Connect a form service or backend before launch.
document.getElementById('inquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Business investment enquiry — ${data.get('company')}`);
  const body = encodeURIComponent(
`Name: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nSector: ${data.get('sector')}\nInvestment sought: ${data.get('amount')}\n\nBusiness overview:\n${data.get('message') || 'Not provided'}`
  );
  document.getElementById('formStatus').textContent = 'Opening your email app with your enquiry. Please send the message to complete your submission.';
  window.location.href = `mailto:hello@investorlink.lk?subject=${subject}&body=${body}`;
});
