/* =============================================
   BETHEL CAFE — JAVASCRIPT LOGIC
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. Navbar Scroll Effect ---- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* ---- 2. Mobile Menu Toggle ---- */
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ---- 3. Active Nav Link Highlighting on Scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }

  /* ---- 4. Menu Tabs Filter ---- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  if (tabBtns.length > 0 && menuItems.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-tab');

        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        menuItems.forEach(item => {
          if (item.getAttribute('data-category') === category) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ---- 5. Password Visibility Toggle ---- */
  const togglePasswordBtns = document.querySelectorAll('.password-toggle');
  togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (input && input.type === 'password') {
        input.type = 'text';
        btn.textContent = 'Hide';
      } else if (input) {
        input.type = 'password';
        btn.textContent = 'Show';
      }
    });
  });

  /* ---- 6. Password Strength Meter (Signup Page) ---- */
  const signupPassword = document.getElementById('signup-password');
  const strengthFill = document.getElementById('strength-fill');
  const strengthLabel = document.getElementById('strength-label');

  if (signupPassword && strengthFill && strengthLabel) {
    signupPassword.addEventListener('input', (e) => {
      const val = e.target.value;
      let score = 0;

      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      if (val.length === 0) {
        strengthFill.style.width = '0%';
        strengthFill.style.backgroundColor = 'transparent';
        strengthLabel.textContent = 'Password strength: too weak';
      } else if (score <= 1) {
        strengthFill.style.width = '25%';
        strengthFill.style.backgroundColor = '#ef4444';
        strengthLabel.textContent = 'Password strength: Weak';
      } else if (score === 2) {
        strengthFill.style.width = '50%';
        strengthFill.style.backgroundColor = '#f59e0b';
        strengthLabel.textContent = 'Password strength: Moderate';
      } else if (score === 3) {
        strengthFill.style.width = '75%';
        strengthFill.style.backgroundColor = '#3b82f6';
        strengthLabel.textContent = 'Password strength: Good';
      } else {
        strengthFill.style.width = '100%';
        strengthFill.style.backgroundColor = '#22c55e';
        strengthLabel.textContent = 'Password strength: Strong';
      }
    });
  }

  /* ---- 7. Sign Up Flow -> Proceed to Log In ---- */
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstName = document.getElementById('first-name');
      const lastName = document.getElementById('last-name');
      const email = document.getElementById('signup-email');
      const password = document.getElementById('signup-password');
      const terms = document.getElementById('terms-agree');

      let valid = true;

      if (!firstName.value.trim()) {
        firstName.classList.add('error');
        document.getElementById('firstname-error').classList.add('visible');
        valid = false;
      } else {
        firstName.classList.remove('error');
        document.getElementById('firstname-error').classList.remove('visible');
      }

      if (!lastName.value.trim()) {
        lastName.classList.add('error');
        document.getElementById('lastname-error').classList.remove('visible');
        valid = false;
      } else {
        lastName.classList.remove('error');
        document.getElementById('lastname-error').classList.remove('visible');
      }

      if (!email.value || !email.value.includes('@')) {
        email.classList.add('error');
        document.getElementById('signup-email-error').classList.add('visible');
        valid = false;
      } else {
        email.classList.remove('error');
        document.getElementById('signup-email-error').classList.remove('visible');
      }

      if (!password.value || password.value.length < 8) {
        password.classList.add('error');
        document.getElementById('signup-password-error').classList.add('visible');
        valid = false;
      } else {
        password.classList.remove('error');
        document.getElementById('signup-password-error').classList.remove('visible');
      }

      if (!terms.checked) {
        document.getElementById('terms-error').classList.add('visible');
        valid = false;
      } else {
        document.getElementById('terms-error').classList.remove('visible');
      }

      if (valid) {
        const btn = document.getElementById('signup-submit');
        btn.textContent = 'Account Created! Redirecting...';
        btn.style.opacity = '0.85';

        // Save email & name for login auto-fill
        localStorage.setItem('bethel_user_email', email.value);
        localStorage.setItem('bethel_user_name', firstName.value);

        // Redirect user to login after 1 second
        setTimeout(() => {
          window.location.href = 'login.html?registered=true';
        }, 1000);
      }
    });
  }

  /* ---- 8. Log In Flow & Double Pop-Up Modals ---- */
  const loginForm = document.getElementById('login-form');
  const urlParams = new URLSearchParams(window.location.search);

  // Check if redirected from sign up page
  if (urlParams.get('registered') === 'true') {
    const banner = document.getElementById('signup-success-banner');
    if (banner) banner.classList.remove('hidden');

    const emailInput = document.getElementById('login-email');
    const savedEmail = localStorage.getItem('bethel_user_email');
    if (emailInput && savedEmail) {
      emailInput.value = savedEmail;
    }
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email');
      const password = document.getElementById('login-password');
      const emailError = document.getElementById('email-error');
      const passwordError = document.getElementById('password-error');

      let valid = true;

      if (!email.value || !email.value.includes('@')) {
        email.classList.add('error');
        emailError.classList.add('visible');
        valid = false;
      } else {
        email.classList.remove('error');
        emailError.classList.remove('visible');
      }

      if (!password.value || password.value.length < 6) {
        password.classList.add('error');
        passwordError.classList.add('visible');
        valid = false;
      } else {
        password.classList.remove('error');
        passwordError.classList.remove('visible');
      }

      if (valid) {
        const modalBackdrop = document.getElementById('custom-modal');
        const modalIcon = document.getElementById('modal-icon');
        const modalTitle = document.getElementById('modal-title');
        const modalMessage = document.getElementById('modal-message');
        const modalBtn = document.getElementById('modal-btn');

        // POPUP 1: User Logged In Successfully
        modalTitle.textContent = 'Success!';
        modalMessage.textContent = 'User logged in successfully.';
        modalIcon.className = 'modal-icon-wrap';
        modalIcon.innerHTML = `<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>`;
        modalBtn.textContent = 'Next';

        modalBackdrop.classList.add('active');

        // Handler when user clicks Next on Pop-up 1
        const handlePop1Next = () => {
          modalBtn.removeEventListener('click', handlePop1Next);

          // POPUP 2: Account Created - User Dashboard Coming Soon
          modalTitle.textContent = 'Welcome to Bethel Cafe!';
          modalMessage.textContent = 'Account created successfully! User dashboard coming soon.';
          modalIcon.className = 'modal-icon-wrap info-mode';
          modalIcon.innerHTML = `<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm1-5a1 1 0 0 1-2 0V7a1 1 0 0 1 2 0z"/></svg>`;
          modalBtn.textContent = 'Explore Website';

          // Handler when user clicks Explore on Pop-up 2
          const handlePop2Next = () => {
            modalBackdrop.classList.remove('active');
            localStorage.setItem('bethel_logged_in', 'true');
            window.location.href = 'index.html';
          };

          modalBtn.addEventListener('click', handlePop2Next);
        };

        modalBtn.addEventListener('click', handlePop1Next);
      }
    });
  }

  /* ---- 9. Header Logged-In User Banner on Landing Page ---- */
  const isLoggedIn = localStorage.getItem('bethel_logged_in') === 'true';
  const savedName = localStorage.getItem('bethel_user_name');
  if (isLoggedIn && savedName) {
    const navActions = document.querySelector('.nav-actions');
    if (navActions) {
      navActions.innerHTML = `
        <span style="font-size:0.9rem; font-weight:600; color:var(--clr-green-700); background:var(--clr-green-50); padding:0.4rem 1rem; border-radius:999px;">
          Welcome, ${savedName}!
        </span>
        <button id="logout-btn" class="btn btn-ghost" style="font-size:0.85rem;">Log Out</button>
      `;
      document.getElementById('logout-btn')?.addEventListener('click', () => {
        localStorage.removeItem('bethel_logged_in');
        window.location.reload();
      });
    }
  }

});
