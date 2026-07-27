const overlay = document.getElementById('overlay');
const loginBtn = document.getElementById('loginBtn');
const closeBtn = document.getElementById('closeBtn');
const refreshCaptcha = document.getElementById('refreshCaptcha');
const captchaText = document.getElementById('captchaText');
const nextBtn = document.getElementById('nextBtn');
const googleLogin = document.getElementById('googleLogin');
const registerLink = document.getElementById('registerLink');
const whoButtons = document.querySelectorAll('.who-btn');

const captchaValues = ['AB9K2', 'G7H3M', 'P2L9Q', 'Z4Y6T', 'RX1N8'];
function randomCaptcha() {
  return captchaValues[Math.floor(Math.random() * captchaValues.length)];
}

function setCaptcha() {
  if (captchaText) {
    captchaText.textContent = randomCaptcha();
  }
}

if (loginBtn && overlay) {
  loginBtn.addEventListener('click', () => {
    overlay.classList.add('show');
    setCaptcha();
  });
}

if (closeBtn && overlay) {
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('show');
  });
}

if (overlay) {
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      overlay.classList.remove('show');
    }
  });
}

if (refreshCaptcha) {
  refreshCaptcha.addEventListener('click', setCaptcha);
}

whoButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    whoButtons.forEach((item) => item.classList.remove('active'));
    btn.classList.add('active');
  });
});

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    const mobile = document.getElementById('mobileInput').value.trim();
    const captchaEntry = document.getElementById('captchaInput').value.trim();
    const captchaValue = captchaText ? captchaText.textContent.trim() : '';

    if (!/^\d{10}$/.test(mobile)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!captchaEntry) {
      alert('Please enter the captcha shown above.');
      return;
    }

    if (captchaEntry.toUpperCase() !== captchaValue) {
      alert('Captcha does not match. Please try again.');
      setCaptcha();
      return;
    }

    // call backend to send OTP
    fetch('http://localhost:3000/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile })
    }).then(r => r.json()).then(data => {
      if (data && data.success) {
        alert('OTP sent to ' + mobile + ' (demo, check server console)');
        overlay.classList.remove('show');
      } else {
        alert('Failed to send OTP: ' + (data.message || 'unknown'));
      }
    }).catch(err => {
      console.error(err);
      alert('Could not contact demo auth server. Make sure it is running on port 3000.');
    });
  });
}

if (googleLogin) {
  googleLogin.addEventListener('click', () => {
    // call demo google endpoint
    fetch('http://localhost:3000/api/google', { method: 'POST' })
      .then(r => r.json())
      .then(data => {
        if (data && data.success) {
          alert('Google login (demo) — token: ' + data.token);
        } else {
          alert('Google demo failed');
        }
      }).catch(err => {
        console.error(err);
        alert('Could not contact demo auth server.');
      });
  });
}

if (registerLink) {
  registerLink.addEventListener('click', (event) => {
    event.preventDefault();
    const mobile = document.getElementById('mobileInput').value.trim();
    fetch('http://localhost:3000/api/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mobile })
    }).then(r => r.json()).then(data => {
      alert((data && data.message) || 'Registered (demo)');
    }).catch(err => { console.error(err); alert('Could not contact demo auth server.'); });
  });
}

setCaptcha();
