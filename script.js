const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const form = document.querySelector('#contact-form');
const emailInput = document.querySelector('#email');
const statusMessage = document.querySelector('#form-status');

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    navigation.classList.remove('is-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
  skillsSection.querySelectorAll('.skill-fill').forEach((fill) => {
    fill.style.setProperty('--target', `${fill.dataset.level}%`);
  });

  if ('IntersectionObserver' in window) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        skillsSection.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    skillsObserver.observe(skillsSection);
  } else {
    skillsSection.classList.add('is-visible');
  }
}

if (form && emailInput && statusMessage) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.removeAttribute('aria-invalid');
      if (field === emailInput) emailInput.setCustomValidity('');
      statusMessage.replaceChildren();
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    emailInput.setCustomValidity('');
    if (emailInput.value && !emailPattern.test(emailInput.value.trim())) {
      emailInput.setCustomValidity('Enter a valid email address, such as you@example.com.');
    }

    const invalidField = form.querySelector(':invalid');
    form.querySelectorAll('input, textarea').forEach((field) => {
      if (!field.checkValidity()) field.setAttribute('aria-invalid', 'true');
    });

    if (invalidField) {
      statusMessage.textContent = 'Please check the highlighted fields and try again.';
      invalidField.focus();
      invalidField.reportValidity();
      return;
    }

    const name = form.elements.name.value.trim();
    const senderEmail = emailInput.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${senderEmail})`);
    const emailLink = document.createElement('a');
    emailLink.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
    emailLink.textContent = 'open your email app to send it';

    statusMessage.append('Your details look good. ', emailLink, '.');
    form.reset();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());