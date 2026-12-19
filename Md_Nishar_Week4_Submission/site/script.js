// script.js - Md Nishar portfolio (Week 3)

// ---------- Variables: elements we need from the page ----------
const body = document.body;
const themeButton = document.getElementById('theme-toggle');
const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const formSuccess = document.getElementById('form-success');
const backToTop = document.getElementById('back-to-top');

// ============================================================
// Feature 1: Dark / light mode button
// ============================================================
function setTheme(isDark) {
  body.classList.toggle('dark', isDark);              // add or remove the "dark" class
  themeButton.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  themeButton.setAttribute('aria-pressed', String(isDark));
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');   // remember the choice
  } catch (e) {
    // storage not available: the theme still works for this visit
  }
}

// Event: clicking the button switches the theme
themeButton.addEventListener('click', function () {
  setTheme(!body.classList.contains('dark'));
});

// When the page loads, use the theme the visitor chose last time
try {
  if (localStorage.getItem('theme') === 'dark') {
    setTheme(true);
  }
} catch (e) {
  // ignore
}

// ============================================================
// Feature 2: Contact form email check
// ============================================================
function validateEmail(value) {
  const email = value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;     // text@text.text
  if (email === '') {
    return 'Email is required. Please enter your email address.';
  }
  if (!pattern.test(email)) {
    return 'Please enter a valid email address, for example name@example.com.';
  }
  return '';                                            // empty string = no error
}

function showEmailError(message) {
  emailError.textContent = message;
  emailInput.classList.toggle('invalid', message !== '');
}

// Event: runs when the visitor clicks "Send Message"
form.addEventListener('submit', function (event) {
  event.preventDefault();                               // stop the page from reloading
  formSuccess.textContent = '';

  const message = validateEmail(emailInput.value);
  showEmailError(message);

  if (message === '') {
    formSuccess.textContent = 'Thank you! Your message has been sent.';
    form.reset();
  } else {
    emailInput.focus();
  }
});

// Clear the error as soon as the visitor starts typing again
emailInput.addEventListener('input', function () {
  showEmailError('');
});

// ============================================================
// Feature 3: Back to top button
// ============================================================
// Event: runs every time the page is scrolled
window.addEventListener('scroll', function () {
  backToTop.classList.toggle('show', window.scrollY > 300);   // show after 300px
});

// Event: clicking the button scrolls smoothly to the top
backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
