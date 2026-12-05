const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const header = document.querySelector('.site-header');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Give the navigation a light elevation after the page starts moving.
const updateHeader = () => {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
};
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Reveal content gently as sections enter the viewport.
const revealTargets = document.querySelectorAll(
  '.intro-grid > *, .section-heading > *, .step, .business-photo, .business-copy > *, .investor-grid > *, .contact-copy > *, .inquiry-form, .footer-top > *'
);
revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  if (element.classList.contains('step')) element.style.transitionDelay = `${(index % 3) * 90}ms`;
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Demo form behaviour: opens a pre-filled email. Connect a form service or backend before launch.
const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;
    const data = new FormData(inquiryForm);
    const subject = encodeURIComponent(`Business investment enquiry — ${data.get('company')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nSector: ${data.get('sector')}\nInvestment sought: ${data.get('amount')}\n\nBusiness overview:\n${data.get('message') || 'Not provided'}`
    );
    const status = document.getElementById('formStatus');
    if (status) status.textContent = 'Opening your email app with your enquiry. Please send the message to complete your submission.';
    window.location.href = `mailto:hello@investorlink.lk?subject=${subject}&body=${body}`;
  });
}
