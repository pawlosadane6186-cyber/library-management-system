/* ============================================================
   CONTACT.JS — form validation feature
   JS Feature: client-side validation with inline error messages
============================================================ */

const form          = document.getElementById('contactForm');
const successBanner = document.getElementById('successBanner');

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add('invalid');
  error.textContent = message;
  return false;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove('invalid');
  error.textContent = '';
}

// Clear errors on input
['fullName', 'email', 'subject', 'message'].forEach(id => {
  const errorId = id === 'fullName' ? 'nameError' : id + 'Error';
  document.getElementById(id).addEventListener('input', () => clearError(id, errorId));
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name    = document.getElementById('fullName').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value.trim();

  // Validate name
  if (!name) {
    showError('fullName', 'nameError', 'Full name is required.');
    valid = false;
  } else if (name.length < 3) {
    showError('fullName', 'nameError', 'Name must be at least 3 characters.');
    valid = false;
  } else {
    clearError('fullName', 'nameError');
  }

  // Validate email
  if (!email) {
    showError('email', 'emailError', 'Email address is required.');
    valid = false;
  } else if (!validateEmail(email)) {
    showError('email', 'emailError', 'Please enter a valid email address.');
    valid = false;
  } else {
    clearError('email', 'emailError');
  }

  // Validate subject
  if (!subject) {
    showError('subject', 'subjectError', 'Please select a subject.');
    valid = false;
  } else {
    clearError('subject', 'subjectError');
  }

  // Validate message
  if (!message) {
    showError('message', 'messageError', 'Message cannot be empty.');
    valid = false;
  } else if (message.length < 10) {
    showError('message', 'messageError', 'Message is too short (min 10 characters).');
    valid = false;
  } else {
    clearError('message', 'messageError');
  }

  if (valid) {
    form.reset();
    form.classList.add('hidden');
    successBanner.classList.remove('hidden');
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});
