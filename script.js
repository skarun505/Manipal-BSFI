// ══════════════════════════════════════════
//   Manipal BFSI — script.js
// ══════════════════════════════════════════

// ── Program Details Data ─────────────────
const programDetails = {
  'axis-po': {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg',
    title: 'Axis Bank Probationary Officer Program',
    bank: 'Axis Bank',
    status: 'open',
    salary: '4.5 – 5.5 LPA CTC',
    location: 'Pan India',
    duration: '4 Months',
    deadline: '15 Oct 2026',
    role: 'Probationary Officer',
    eligibility: [
      'Any graduate with minimum 50% marks',
      'Age: 21–27 years as of the date of application',
      'No active backlogs at the time of application',
      'Good communication skills in English and local language',
      'Freshers and candidates with up to 1 year experience welcome'
    ],
    curriculum: [
      'Banking Products & Services (Liabilities & Assets)',
      'Customer Relationship Management',
      'Sales Skills & Business Development',
      'KYC & AML Compliance',
      'Core Banking System (CBS) operations',
      'Branch Banking Operations',
      'On-the-job training at Axis Bank branches'
    ],
    selection: [
      'Online Application & Resume Screening',
      'Online Aptitude & Reasoning Assessment',
      'Group Discussion (conducted by Axis Bank)',
      'Personal Interview with Axis Bank Panel',
      'Offer Letter Issued by Axis Bank',
      'Enrolment into Manipal BFSI Training'
    ]
  },
  'hdfc-fb': {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg',
    title: 'HDFC Future Bankers Program',
    bank: 'HDFC Bank',
    status: 'open',
    salary: '5.0 LPA CTC',
    location: 'Multiple Cities',
    duration: '6 Months',
    deadline: '22 Oct 2026',
    role: 'Relationship Manager',
    eligibility: [
      'Any graduate with minimum 50% marks',
      'Age: 21–27 years as of application date',
      'Strong interpersonal and communication skills',
      'Willingness to work in a retail banking environment',
      'Freshers preferred; up to 1 year experience acceptable'
    ],
    curriculum: [
      'Retail Banking Products (Savings, Current, FD, RD)',
      'HDFC Bank Sales Methodology',
      'Priority & Classic Customer Servicing',
      'Credit Cards and Loans cross-selling',
      'Digital Banking Tools & HDFC NetBanking',
      'Regulatory & Compliance training (RBI guidelines)',
      'Live project at HDFC Bank branch'
    ],
    selection: [
      'Online Application',
      'Aptitude Test (Quantitative + Verbal)',
      'HR Interview (virtual)',
      'Final Interview with HDFC Bank Panel',
      'Offer Letter from HDFC Bank',
      'Manipal BFSI Training begins'
    ]
  },
  'icici-rm': {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg',
    title: 'ICICI Relationship Manager Trainee',
    bank: 'ICICI Bank',
    status: 'open',
    salary: '4.2 LPA CTC',
    location: 'South India',
    duration: '3 Months',
    deadline: '30 Oct 2026',
    role: 'Relationship Manager',
    eligibility: [
      'Any graduate with minimum 50% marks (preference: Commerce/Management)',
      'Age: 21–26 years',
      'Proficiency in Tamil / Telugu / Kannada / Malayalam is an advantage',
      'Customer-centric mindset',
      'Freshers only'
    ],
    curriculum: [
      'ICICI Bank Products Portfolio',
      'Relationship Building Techniques',
      'ICICI Bank Sales Processes',
      'Wealth and Investment Products (basics)',
      'Compliance: SEBI, RBI & IRDAI guidelines',
      'Customer Complaint Handling',
      'Branch and Offsite Customer interactions'
    ],
    selection: [
      'Online Application',
      'Written Aptitude Test',
      'Communication Skills Assessment',
      'Interview with ICICI Bank Team',
      'Offer Letter from ICICI Bank',
      'Manipal BFSI Training commences'
    ]
  },
  'idfc-so': {
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/IDFC_First_Bank_logo.svg',
    title: 'IDFC FIRST Bank Sales Officer Program',
    bank: 'IDFC FIRST Bank',
    status: 'open',
    salary: '3.8 – 4.5 LPA CTC',
    location: 'West & South India',
    duration: '3 Months',
    deadline: '20 Oct 2026',
    role: 'Sales Officer',
    eligibility: [
      'Any graduate with minimum 50% marks',
      'Age: 21–27 years',
      'Sales-oriented mindset with good communication skills',
      'Two-wheeler with valid license preferred',
      'Freshers and candidates with up to 6 months experience'
    ],
    curriculum: [
      'IDFC FIRST Bank Products (LAP, Personal Loans, Credit Cards)',
      'Field Sales Techniques',
      'Lead Generation & Prospecting',
      'Documentation and KYC Verification',
      'Collections Basics',
      'Compliance & Ethics in Banking',
      'Field visits with senior sales officers'
    ],
    selection: [
      'Online Application',
      'Telephonic Screening',
      'Personal Interview with IDFC FIRST Bank',
      'Offer Letter from IDFC FIRST Bank',
      'Manipal BFSI Training begins'
    ]
  }
};

// ── Modal System ──────────────────────────
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
    });
    document.body.style.overflow = '';
  }
});

// ── Apply Now ─────────────────────────────
function openApply(program, bank) {
  document.getElementById('apply-title').textContent = `Apply — ${program}`;
  document.getElementById('apply-program').value = program;
  // Reset form & body
  const body = document.getElementById('apply-body');
  const form = document.getElementById('apply-form');
  if (form) form.reset();
  if (body && body.querySelector('.thank-you')) {
    body.innerHTML = getApplyFormHTML();
    document.getElementById('apply-form').addEventListener('submit', submitApply);
  }
  openModal('modal-apply');
}

function submitApply(e) {
  e.preventDefault();
  const phone = document.getElementById('apply-phone').value;
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById('apply-phone').classList.add('error');
    document.getElementById('apply-phone').placeholder = 'Enter a valid 10-digit number';
    return;
  }
  const name = document.getElementById('apply-name').value;
  document.getElementById('apply-body').innerHTML = getThankYouHTML(
    '🎉',
    `Application Submitted, ${name.split(' ')[0]}!`,
    `Your application for <strong>${document.getElementById('apply-program').value}</strong> has been received. Our counsellor will call you within <strong>24 hours</strong> to guide you through the next steps.`,
    'modal-apply',
    'green'
  );
}

// ── Pre-Book ──────────────────────────────
function openPrebook(program, bank) {
  document.getElementById('prebook-title').textContent = `Pre-Book — ${program}`;
  document.getElementById('prebook-program').value = program;
  const form = document.getElementById('prebook-form');
  const body = document.getElementById('prebook-body');
  if (form) form.reset();
  if (body && body.querySelector('.thank-you')) {
    location.reload(); // simple reset
  }
  openModal('modal-prebook');
}

function submitPrebook(e) {
  e.preventDefault();
  const phone = document.getElementById('prebook-phone').value;
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById('prebook-phone').classList.add('error');
    return;
  }
  const name = document.getElementById('prebook-name').value;
  document.getElementById('prebook-body').innerHTML = getThankYouHTML(
    '🏆',
    `Seat Pre-Booked, ${name.split(' ')[0]}!`,
    `Your seat has been pre-booked for <strong>${document.getElementById('prebook-program').value}</strong>. We'll notify you with the official launch date and next steps via SMS and WhatsApp.`,
    'modal-prebook',
    'blue'
  );
}

// ── Notify Me ─────────────────────────────
function openNotify(program) {
  document.getElementById('notify-subtitle').textContent = `We'll notify you the moment "${program}" opens.`;
  document.getElementById('notify-program').value = program;
  const form = document.getElementById('notify-form');
  if (form) form.reset();
  openModal('modal-notify');
}

function submitNotify(e) {
  e.preventDefault();
  const phone = document.getElementById('notify-phone').value;
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById('notify-phone').classList.add('error');
    return;
  }
  const name = document.getElementById('notify-name').value;
  document.getElementById('notify-body').innerHTML = getThankYouHTML(
    '🔔',
    `You're on the Waiting List!`,
    `Hi <strong>${name.split(' ')[0]}</strong>, we've added you to the waiting list for <strong>${document.getElementById('notify-program').value}</strong>. You'll get an SMS & WhatsApp notification the moment applications open.`,
    'modal-notify',
    'yellow'
  );
}

// ── Program Details ───────────────────────
function openDetails(id) {
  const d = programDetails[id];
  if (!d) return;

  document.getElementById('details-modal-title').textContent = 'Program Details';

  const statusBadge = d.status === 'open'
    ? '<span class="badge badge--green">Open for Applications</span>'
    : '<span class="badge badge--yellow">Upcoming</span>';

  document.getElementById('details-modal-body').innerHTML = `
    <div class="details-hero">
      <img src="${d.logo}" alt="${d.bank}" />
      <div class="details-title">${d.title}</div>
      ${statusBadge}
    </div>

    <div class="details-grid">
      <div class="details-item">
        <div class="details-item__label">CTC Package</div>
        <div class="details-item__value">💰 ${d.salary}</div>
      </div>
      <div class="details-item">
        <div class="details-item__label">Location</div>
        <div class="details-item__value">📍 ${d.location}</div>
      </div>
      <div class="details-item">
        <div class="details-item__label">Training Duration</div>
        <div class="details-item__value">🕒 ${d.duration}</div>
      </div>
      <div class="details-item">
        <div class="details-item__label">Role</div>
        <div class="details-item__value">💼 ${d.role}</div>
      </div>
      ${d.deadline ? `<div class="details-item"><div class="details-item__label">Application Deadline</div><div class="details-item__value" style="color:#ef4444">📅 ${d.deadline}</div></div>` : ''}
    </div>

    <div class="details-section">
      <h4>Eligibility Criteria</h4>
      <ul>${d.eligibility.map(e => `<li>${e}</li>`).join('')}</ul>
    </div>

    <div class="details-section">
      <h4>Training Curriculum Highlights</h4>
      <ul>${d.curriculum.map(c => `<li>${c}</li>`).join('')}</ul>
    </div>

    <div class="details-section">
      <h4>Selection Process</h4>
      <ul>${d.selection.map((s, i) => `<li><strong>Step ${i+1}:</strong> ${s}</li>`).join('')}</ul>
    </div>

    <div style="padding-top:12px; border-top:1px solid #f1f5f9;">
      <button class="btn btn--primary btn--full" onclick="closeModal('modal-details'); openApply('${d.title}', '${d.bank}')">Apply for This Program</button>
    </div>
  `;

  openModal('modal-details');
}

// ── Thank You HTML helper ─────────────────
function getThankYouHTML(icon, title, msg, modalId, color) {
  const colors = {
    green: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
    blue: { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' },
    yellow: { bg: '#fefce8', text: '#a16207', border: '#fde68a' }
  };
  const c = colors[color] || colors.green;
  return `
    <div class="thank-you">
      <div class="thank-you__icon">${icon}</div>
      <div class="thank-you__title">${title}</div>
      <div class="thank-you__badge" style="background:${c.bg};color:${c.text};border-color:${c.border}">
        ✓ Submitted Successfully
      </div>
      <div class="thank-you__msg">${msg}</div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="https://wa.me/918069195600" target="_blank" class="btn btn--primary">💬 Chat with Counsellor</a>
        <button class="btn btn--outline" onclick="closeModal('${modalId}')">Close</button>
      </div>
    </div>
  `;
}

// ── Programs Filter (programs.html) ───────
let activeFilter = 'all';
let searchQuery = '';

function setFilter(btn, filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = filter;
  filterPrograms();
}

function filterPrograms() {
  searchQuery = (document.getElementById('searchInput') ? document.getElementById('searchInput').value : '').toLowerCase();
  const cards = document.querySelectorAll('#programsGrid .card');
  let visible = 0;

  cards.forEach(card => {
    const tags = (card.dataset.tags || '').toLowerCase();
    const title = card.querySelector('.card__title') ? card.querySelector('.card__title').textContent.toLowerCase() : '';
    const matchFilter = activeFilter === 'all' || tags.includes(activeFilter);
    const matchSearch = !searchQuery || tags.includes(searchQuery) || title.includes(searchQuery);

    if (matchFilter && matchSearch) {
      card.style.display = '';
      visible++;
    } else {
      card.style.display = 'none';
    }
  });

  const noResults = document.getElementById('noResults');
  if (noResults) noResults.classList.toggle('show', visible === 0);
}

function resetFilters() {
  activeFilter = 'all';
  searchQuery = '';
  if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
  filterPrograms();
}

// ── Mobile Menu ───────────────────────────
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
}
function closeMobileMenu() {
  if (mobileMenu) mobileMenu.classList.remove('open');
}

// ── FAQ Accordion ─────────────────────────
function toggleFaq(btn) {
  const item = btn.parentElement;
  const body = item.querySelector('.accordion__body');
  const isOpen = btn.classList.contains('open');
  document.querySelectorAll('.accordion__trigger.open').forEach(t => {
    t.classList.remove('open');
    t.parentElement.querySelector('.accordion__body').classList.remove('open');
  });
  if (!isOpen) {
    btn.classList.add('open');
    body.classList.add('open');
  }
}

// ── Scroll to Top ─────────────────────────
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
});

// ── Footer Year ───────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── Phone number: digits only ─────────────
document.querySelectorAll('input[type="tel"]').forEach(input => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
    input.classList.remove('error');
  });
});
