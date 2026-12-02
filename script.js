/**
 * Portfolio Configuration & Interactive Logic
 * Edit PORTFOLIO_PROJECTS atau teks di index.html untuk menyesuaikan konten Anda.
 */

const PORTFOLIO_PROJECTS = [
  {
    category: 'UI/UX Design',
    title: 'Hamat Mahasiswa',
    client: 'Proyek Aplikasi Keuangan Mahasiswa',
    year: '2026',
    image: 'assets/project-hamat-uiux.png',
    link: 'https://meliafransiskasung.github.io/uangku/login/',
    description:
      'Desain splash screen dan antarmuka aplikasi Hamat Mahasiswa untuk membantu mahasiswa mengelola uang saku dengan mudah. Konsep visual menggunakan ilustrasi, palet hijau-biru segar, dan visualisasi keuangan yang sederhana agar aktivitas pencatatan terasa nyaman.',
    tools: ['Figma', 'UI Design', 'Prototype', 'Mobile App']
  },
  {
    category: 'Poster Design',
    title: 'Flash Sale Nasi Goreng Spesial',
    client: 'Proyek Desain Promosi',
    year: '2026',
    image: 'assets/poster-nasi-goreng.png',
    description:
      'Poster promosi flash sale Nasi Goreng Spesial seharga Rp15.000. Komposisi merah dan kuning, tipografi tegas, serta ilustrasi bahan makanan dirancang untuk menarik perhatian.',
    tools: ['Canva', 'Poster Design', 'Visual Promosi']
  },
  {
    category: 'UI/UX Design',
    title: 'Pilih Bunga - Aplikasi Buket Bunga',
    client: 'Konsep Desain Aplikasi Mobile',
    year: '2026',
    image: 'assets/flower-bouquet-app.jpg',
    description:
      'Konsep UI/UX aplikasi mobile untuk berbelanja buket bunga, dengan katalog dan promo, pencarian produk, pilihan warna dan ukuran buket, serta alur keranjang dan pemesanan.',
    tools: ['UI/UX Design', 'Mobile App', 'E-Commerce']
  },
  {
    category: 'Hackathon - Digital Queue',
    title: 'NextQ - Sistem Antrean Digital',
    client: 'Hackathon Internal UTDI - Tim 3 orang',
    year: '2026',
    image: 'assets/nextq-queue-system.png',
    description:
      'Proyek hackathon internal UTDI untuk membantu mengatasi antrean di klinik dan rumah sakit melalui sistem digital. Berkontribusi pada Operator Panel dan TV Display, termasuk pemilihan loket, pemanggilan nomor antrean, pemantauan status pasien, serta tampilan nomor panggilan dengan suara otomatis.',
    tools: ['Hackathon Internal UTDI', 'Operator Panel', 'TV Display', 'Digital Queue']
  },
  {
    category: 'UI/UX Design',
    title: 'MyPocket',
    client: 'Konsep Aplikasi Keuangan Mahasiswa',
    year: '2026',
    image: 'assets/mypocket-app.png',
    description:
      'MyPocket merupakan ide aplikasi yang ditujukan untuk membantu mahasiswa mengelola keuangan sehari-hari dengan lebih praktis. Aplikasi ini dirancang dengan fitur pencatatan pengeluaran, ringkasan anggaran, rekomendasi tempat makan terjangkau, dan pengingat batas pengeluaran. Perancangan dilakukan berdasarkan kebutuhan pengguna agar aplikasi mudah dipahami dan sesuai dengan kebiasaan mahasiswa.',
    tools: ['UI/UX Design', 'Mobile App', 'Personal Finance']
  },
  {
    category: 'Web Development',
    title: 'DeadlineBuddy',
    client: 'Proyek Mandiri',
    year: '2026',
    image: 'assets/deadlinebuddy.png',
    link: 'https://deadlinebuddy.meliafransiska9406.workers.dev/',
    description:
      'Website mandiri untuk membantu mahasiswa mengatur tugas dan mengingat deadline. Pengguna dapat mencatat tugas, mata kuliah atau kegiatan, serta waktu pengumpulan dan memantau hitung mundurnya. Tagline: “Teman setia pengingat tugas agar tidak terlewat.”',
    tools: ['Web Development', 'Manajemen Tugas', 'Pengingat Deadline']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initWelcomeIntro();
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initProjectModal();
  initCopyEmail();
});

/* ==================== THEME TOGGLE ==================== */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Aktifkan mode siang' : 'Aktifkan mode malam');
    toggle.title = isDark ? 'Aktifkan mode siang' : 'Aktifkan mode malam';
  }

  const savedTheme = localStorage.getItem('portfolioTheme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme === 'dark' || (savedTheme !== 'light' && prefersDark) ? 'dark' : 'light';
  applyTheme(initialTheme);

  toggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolioTheme', nextTheme);
    applyTheme(nextTheme);
  });
}

/* ==================== WELCOME INTRO ==================== */
function initWelcomeIntro() {
  const overlay = document.getElementById('welcomeOverlay');
  const closeButton = document.getElementById('welcomeClose');
  const startButton = document.getElementById('welcomeStart');
  const navBrand = document.querySelector('.nav-brand');

  if (!overlay || !closeButton || !startButton) return;
  if (sessionStorage.getItem('welcomeIntroSeen') === 'true') return;

  sessionStorage.setItem('welcomeIntroSeen', 'true');

  const previousOverflow = document.body.style.overflow;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    overlay.classList.add('open');
    startButton.focus();
  });

  function closeWelcome() {
    if (overlay.hidden) return;

    overlay.classList.remove('open');
    document.body.style.overflow = previousOverflow;
    if (navBrand) navBrand.focus();

    setTimeout(() => {
      if (!overlay.classList.contains('open')) {
        overlay.hidden = true;
      }
    }, 350);
  }

  closeButton.addEventListener('click', closeWelcome);
  startButton.addEventListener('click', closeWelcome);

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeWelcome();
  });

  overlay.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;

    if (event.shiftKey && document.activeElement === closeButton) {
      event.preventDefault();
      startButton.focus();
    } else if (!event.shiftKey && document.activeElement === startButton) {
      event.preventDefault();
      closeButton.focus();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeWelcome();
  });
}

/* ==================== MOBILE NAVIGATION ==================== */
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==================== ACTIVE NAV ON SCROLL ==================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navItems.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==================== SMOOTH REVEAL ON SCROLL ==================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) return;

  reveals.forEach((el) => {
    if (el.id !== 'hero') {
      el.classList.add('reveal-pending');
    }
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -20% 0px', threshold: 0.08 }
  );

  function observePendingReveals() {
    reveals.forEach((el) => {
      if (el.classList.contains('reveal-pending')) {
        observer.observe(el);
      }
    });
  }

  if (window.scrollY > 0) {
    observePendingReveals();
  } else {
    window.addEventListener('scroll', observePendingReveals, { once: true, passive: true });
  }
}

/* ==================== PROJECT MODAL PREVIEW ==================== */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalYear = document.getElementById('modalYear');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalDescription = document.getElementById('modalDescription');
  const modalProjectLink = document.getElementById('modalProjectLink');
  const modalTools = document.getElementById('modalTools');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const projectButtons = document.querySelectorAll('.project-item[data-project-index]');

  if (!modal) return;

  let currentIndex = 0;

  function renderProject(index) {
    const item = PORTFOLIO_PROJECTS[index];
    if (!item) return;

    currentIndex = index;
    modalImage.src = item.image;
    modalImage.alt = `${item.title} - ${item.category}`;
    modalCategory.textContent = item.category;
    modalYear.textContent = item.year;
    modalTitle.textContent = item.title;
    modalClient.textContent = `Klien: ${item.client}`;
    modalDescription.textContent = item.description;

    if (item.link) {
      modalProjectLink.href = item.link;
      modalProjectLink.hidden = false;
    } else {
      modalProjectLink.removeAttribute('href');
      modalProjectLink.hidden = true;
    }

    modalTools.innerHTML = '';
    item.tools.forEach((tool) => {
      const chip = document.createElement('span');
      chip.className = 'tool-chip';
      chip.textContent = tool;
      modalTools.appendChild(chip);
    });
  }

  function openModal(index) {
    renderProject(index);
    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('open')) {
        modal.hidden = true;
      }
    }, 240);
  }

  projectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.projectIndex) || 0;
      openModal(idx);
    });
  });

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  modalPrev.addEventListener('click', () => {
    const prevIdx = (currentIndex - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    renderProject(prevIdx);
  });

  modalNext.addEventListener('click', () => {
    const nextIdx = (currentIndex + 1) % PORTFOLIO_PROJECTS.length;
    renderProject(nextIdx);
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') modalPrev.click();
    if (event.key === 'ArrowRight') modalNext.click();
  });
}

/* ==================== EMAIL COPY FEEDBACK ==================== */
function initCopyEmail() {
  const triggers = document.querySelectorAll('.copy-email-trigger');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const email = el.dataset.email;
      if (email && navigator.clipboard) {
        navigator.clipboard.writeText(email).catch(() => {});
        showToast(`Email disalin: ${email}`);
      }
    });
  });
}
