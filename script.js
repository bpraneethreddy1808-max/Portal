// Elements
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const applyBanner = document.getElementById('applyBanner');
const bannerApply = document.getElementById('bannerApply');
const form = document.getElementById('detailsForm');
const formMsg = document.getElementById('formMsg');
const roleSelect = document.getElementById('roleSelect');
const applyButtons = document.querySelectorAll('.apply-now');

// -- Sidebar toggle with animated hamburger classes
menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('active');
  menuBtn.classList.toggle('open');
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!expanded));
});

// -- Theme toggle with persistence
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark');
    themeToggle.textContent = '🌙';
  }
  localStorage.setItem('theme', theme);
}
themeToggle.addEventListener('click', () => {
  const current = document.body.classList.contains('dark') ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});
// load saved or system preference
const saved = localStorage.getItem('theme');
if (saved) applyTheme(saved);
else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');

// -- Back to top visibility & click
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 300);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// -- Smooth nav links: close sidebar on small screens
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', e => {
    // default scroll behavior via anchor - allow native behavior and close sidebar on small
    if (window.innerWidth < 900) {
      sidebar.classList.remove('active'); menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
});

// -- Cards: intersection observer for reveal
const cards = document.querySelectorAll('.intern-card');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.18 });
cards.forEach(c => obs.observe(c));

// -- Apply buttons: pre-fill role in form and scroll to form
applyButtons.forEach(btn => btn.addEventListener('click', () => {
  const role = btn.dataset.role || '';
  if (roleSelect) {
    roleSelect.value = role;
  }
  // smooth scroll to form
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'center' });
  // focus name input
  setTimeout(() => document.getElementById('name').focus(), 600);
}));

// Banner apply scrolls to form as well
if (bannerApply) bannerApply.addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => document.getElementById('name').focus(), 600);
});

// -- Form submit: save to localStorage & show message
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = {
    role: roleSelect.value,
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    message: document.getElementById('message').value.trim(),
    time: new Date().toISOString()
  };
  // simple local storage array
  const prev = JSON.parse(localStorage.getItem('applications') || '[]');
  prev.push(data);
  localStorage.setItem('applications', JSON.stringify(prev));

  // show confirmation
  formMsg.textContent = '✅ Your details were saved successfully!';
  formMsg.style.opacity = '1';
  // reset form (keep role selected optional)
  form.reset();
  setTimeout(() => {
    formMsg.style.opacity = '0';
    formMsg.textContent = '';
  }, 3500);
});

// -- Clear form
const clearBtn = document.getElementById('clearForm');
if (clearBtn) clearBtn.addEventListener('click', () => form.reset());

// accessibility: close sidebar on ESC
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape') {
    sidebar.classList.remove('active');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});
