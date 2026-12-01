const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const modal = document.getElementById('portal-modal');
const modalTitle = document.getElementById('modal-title');
const demoForm = document.getElementById('demo-form');
const demoStatus = document.getElementById('demo-status');
let previousFocus = null;

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mainNav.classList.toggle('open', open);
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
}

const portalNames = {
  student: 'Student portal preview',
  teacher: 'Teacher portal preview',
  parent: 'Parent portal preview',
  admin: 'Admin dashboard preview'
};

function openModal(type) {
  if (!modal) return;
  previousFocus = document.activeElement;
  modalTitle.textContent = portalNames[type] || 'Portal preview';
  demoStatus.textContent = 'Demo only — do not enter real credentials or personal information.';
  demoStatus.classList.remove('success');
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('input').focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
}

document.querySelectorAll('[data-login]').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.login));
});
document.querySelectorAll('[data-close-modal]').forEach((element) => element.addEventListener('click', closeModal));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
  if (event.key === 'Tab' && modal && !modal.hidden) {
    const focusable = [...modal.querySelectorAll('button, input')].filter((item) => !item.disabled);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
if (demoForm) {
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    demoStatus.textContent = 'Preview only: no sign-in was attempted and no information was sent or saved.';
    demoStatus.classList.add('success');
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
