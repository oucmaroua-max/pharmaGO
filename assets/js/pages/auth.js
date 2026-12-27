/* ==========================================================================
   PharmaGo — Logique Connexion / Inscription
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, getParam, toast, applyI18n, t } = window.PharmaGo;

  let mode = getParam('mode', 'signup') === 'login' ? 'login' : 'signup';
  let role = 'patient';

  const tabSignup = document.getElementById('tab-signup');
  const tabLogin = document.getElementById('tab-login');
  const fieldFullname = document.getElementById('field-fullname');
  const fieldConsent = document.getElementById('field-consent');
  const submitBtn = document.getElementById('auth-submit-btn');
  const rolePatient = document.getElementById('role-patient');
  const rolePharmacist = document.getElementById('role-pharmacist');
  const pharmacistNotice = document.getElementById('pharmacist-notice');
  const passwordInput = document.getElementById('input-password');
  const togglePwdBtn = document.getElementById('toggle-password');
  const form = document.getElementById('auth-form');

  function renderMode() {
    const isSignup = mode === 'signup';
    tabSignup.classList.toggle('is-active', isSignup);
    tabSignup.setAttribute('aria-selected', String(isSignup));
    tabLogin.classList.toggle('is-active', !isSignup);
    tabLogin.setAttribute('aria-selected', String(!isSignup));

    fieldFullname.hidden = !isSignup;
    fieldConsent.hidden = !isSignup;
    submitBtn.textContent = isSignup ? t('auth.create') : t('auth.signin');
  }

  function renderRole() {
    const isPatient = role === 'patient';
    rolePatient.classList.toggle('is-selected', isPatient);
    rolePatient.setAttribute('aria-pressed', String(isPatient));
    rolePatient.querySelector('[data-role-check]').textContent = isPatient ? 'check_circle' : 'radio_button_unchecked';
    rolePatient.querySelector('[data-role-check]').style.color = isPatient ? 'var(--color-primary)' : 'var(--color-sage)';

    rolePharmacist.classList.toggle('is-selected', !isPatient);
    rolePharmacist.setAttribute('aria-pressed', String(!isPatient));
    rolePharmacist.querySelector('[data-role-check]').textContent = !isPatient ? 'check_circle' : 'radio_button_unchecked';
    rolePharmacist.querySelector('[data-role-check]').style.color = !isPatient ? 'var(--color-primary)' : 'var(--color-sage)';

    pharmacistNotice.hidden = isPatient;
  }

  tabSignup.addEventListener('click', () => { mode = 'signup'; renderMode(); });
  tabLogin.addEventListener('click', () => { mode = 'login'; renderMode(); });
  rolePatient.addEventListener('click', () => { role = 'patient'; renderRole(); });
  rolePharmacist.addEventListener('click', () => { role = 'pharmacist'; renderRole(); });

  togglePwdBtn.addEventListener('click', () => {
    const visible = passwordInput.type === 'text';
    passwordInput.type = visible ? 'password' : 'text';
    togglePwdBtn.querySelector('.icon').textContent = visible ? 'visibility' : 'visibility_off';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('input-phone').value.trim();
    const fullName = document.getElementById('input-fullname').value.trim();
    const consent = document.getElementById('input-consent').checked;

    if (mode === 'signup' && !consent) {
      toast('Veuillez accepter le traitement des données pour continuer.', 'error');
      return;
    }

    store.update((s) => {
      if (mode === 'signup' && fullName) {
        s.user.name = fullName;
        s.user.firstName = fullName.split(/\s+/)[0];
        if (s.beneficiaries[0]) s.beneficiaries[0].name = fullName;
      }
      if (phone) s.user.phone = phone;
      s.user.isAuthenticated = true;
    });

    toast(mode === 'signup' ? 'Compte créé avec succès !' : 'Connexion réussie.', 'success');
    setTimeout(() => {
      window.location.href = 'accueil.html';
    }, 350);
  });

  document.querySelectorAll('.lang-toggle button').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setLang(btn.dataset.lang);
      renderMode();
    });
  });

  applyI18n();
  renderMode();
  renderRole();
});
