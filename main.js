// Skills Data
const skillsData = [
  {
    category: 'Frontend',
    icon: '🌐',
    items: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript', level: 90 },
      { name: 'Tailwind CSS', level: 85 },
    ]
  },
  {
    category: 'Tools & DevOps',
    icon: '🛠',
    items: [
      { name: 'Git', level: 85 },
      { name: 'VS Code', level: 95 },
      { name: 'Linux', level: 80 },
    ]
  },
  {
    category: 'Research',
    icon: '🔬',
    items: [
      { name: 'System Analysis', level: 85 },
      { name: 'Documentation', level: 80 },
      { name: 'Problem Solving', level: 90 },
    ]
  }
];

// Projects Data
const projectsData = [
  {
    id: 1,
    title: '개인 프로필 웹사이트',
    description: 'HTML, CSS, JavaScript, Tailwind CSS를 활용하여 제작한 개인 포트폴리오 사이트. 다크모드 및 반응형 레이아웃 지원.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    category: 'Web',
    gradient: 'from-blue-500 to-cyan-400',
    featured: true,
  },
  {
    id: 2,
    title: '시스템 모니터링 대시보드',
    description: '서버 리소스(CPU, 메모리, 네트워크)를 실시간으로 시각화하는 웹 기반 모니터링 도구.',
    tags: ['JavaScript', 'Chart.js', 'REST API'],
    category: 'Research',
    gradient: 'from-purple-500 to-pink-400',
    featured: true,
  },
  {
    id: 3,
    title: '업무 자동화 스크립트 모음',
    description: '반복적인 리포트 생성, 파일 정리, 데이터 변환 등을 자동화하는 스크립트 컬렉션.',
    tags: ['Python', 'Shell', 'Automation'],
    category: 'Research',
    gradient: 'from-green-500 to-teal-400',
    featured: false,
  },
  {
    id: 4,
    title: '반응형 랜딩 페이지 템플릿',
    description: 'Tailwind CSS 기반의 재사용 가능한 랜딩 페이지 컴포넌트 라이브러리.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    category: 'Web',
    gradient: 'from-orange-500 to-yellow-400',
    featured: false,
  },
  {
    id: 5,
    title: '기술 문서 포털',
    description: '사내 기술 연구 결과물을 체계적으로 정리하고 검색할 수 있는 문서 포털 시스템.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'Research',
    gradient: 'from-red-500 to-rose-400',
    featured: false,
  },
  {
    id: 6,
    title: '날씨 정보 위젯',
    description: '공공 API를 활용한 현재 위치 기반 날씨 정보 표시 위젯.',
    tags: ['JavaScript', 'Fetch API', 'CSS'],
    category: 'Web',
    gradient: 'from-sky-500 to-indigo-400',
    featured: false,
  }
];

// Typing Effect for Hero Section
const roles = ['System Research Engineer', 'Web Developer', 'Problem Solver'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const typingText = document.getElementById('typing-text');
  const current = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingText.textContent = current.substring(0, charIndex);

  let typeSpeed = isDeleting ? 60 : 120;

  if (!isDeleting && charIndex === current.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 500;
  }

  setTimeout(typeEffect, typeSpeed);
}

// Dark Mode Toggle
function initDarkMode() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    html.classList.add('dark');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// Navbar Glassmorphism Effect
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });

  // Active Nav Link Detection
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const observerOptions = {
    threshold: 0.3,
    rootMargin: '-64px 0px -66% 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// Render Skills Section
function renderSkills() {
  const container = document.getElementById('skillsContainer');

  skillsData.forEach((skillGroup, groupIndex) => {
    const groupHtml = `
      <div class="data-animate" style="animation-delay: ${groupIndex * 100}ms;">
        <h3 class="text-2xl font-semibold mb-6 flex items-center gap-2">
          <span>${skillGroup.icon}</span>
          ${skillGroup.category}
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          ${skillGroup.items.map((skill, index) => `
            <div class="data-animate" style="animation-delay: ${(groupIndex * 100) + (index * 50)}ms;">
              <div class="flex justify-between items-center mb-2">
                <span class="font-semibold text-slate-900 dark:text-slate-100">${skill.name}</span>
                <span class="text-sm text-slate-600 dark:text-slate-400">${skill.level}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-bar-fill" data-width="${skill.level}"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.innerHTML += groupHtml;
  });
}

// Render Projects Section
function renderProjects(filter = 'all') {
  const container = document.getElementById('projectsContainer');

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === filter);

  container.innerHTML = '';

  filteredProjects.forEach((project, index) => {
    const projectHtml = `
      <div class="project-card bg-white dark:bg-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 data-animate show" data-category="${project.category}" style="animation-delay: ${index * 100}ms;">
        <div class="h-40 bg-gradient-to-br ${project.gradient} relative overflow-hidden">
          <div class="absolute inset-0 opacity-10 bg-pattern"></div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">${project.title}</h3>
          <p class="text-slate-600 dark:text-slate-400 mb-4 text-sm line-clamp-2">${project.description}</p>

          <div class="flex flex-wrap gap-2 mb-4">
            ${project.tags.map(tag => `
              <span class="text-xs px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">
                ${tag}
              </span>
            `).join('')}
          </div>

          <div class="flex gap-3">
            <a href="#" class="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-all text-center">
              코드
            </a>
            <a href="#" class="flex-1 px-4 py-2 border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-600 text-sm font-semibold rounded-lg transition-all text-center">
              데모
            </a>
          </div>
        </div>
      </div>
    `;

    container.innerHTML += projectHtml;
  });
}

// Project Filter
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-slate-200', 'dark:bg-slate-700', 'text-slate-900', 'dark:text-slate-100');
      });

      button.classList.remove('bg-slate-200', 'dark:bg-slate-700', 'text-slate-900', 'dark:text-slate-100');
      button.classList.add('bg-blue-600', 'text-white');

      const filter = button.dataset.filter;
      renderProjects(filter);
    });
  });
}

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  const observerOptions = { threshold: 0.5 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const increment = Math.ceil(target / 60);

        const interval = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          entry.target.textContent = current;
        }, 30);

        entry.target.setAttribute('data-animated', 'true');
      }
    });
  }, observerOptions);

  counters.forEach(counter => observer.observe(counter));
}

// Scroll Animation
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate]');
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');

        // Trigger skill bar animation
        const skillBarFill = entry.target.querySelector('.skill-bar-fill');
        if (skillBarFill) {
          const width = skillBarFill.dataset.width;
          setTimeout(() => {
            skillBarFill.style.width = width + '%';
          }, 50);
        }
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
}

// Contact Form Handling
function initContactForm() {
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    let isValid = true;

    if (!name) {
      showFieldError('name', '이름을 입력해주세요.');
      isValid = false;
    } else {
      clearFieldError('name');
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFieldError('email', '유효한 이메일을 입력해주세요.');
      isValid = false;
    } else {
      clearFieldError('email');
    }

    if (!message) {
      showFieldError('message', '메시지를 입력해주세요.');
      isValid = false;
    } else {
      clearFieldError('message');
    }

    if (isValid) {
      showToast(`감사합니다, ${name}님! 메시지를 받았습니다. 곧 연락드리겠습니다.`, 'success');
      contactForm.reset();
    }
  });

  function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = field.parentElement.querySelector('.error-message');
    errorSpan.textContent = message;
    errorSpan.classList.remove('hidden');
    field.classList.add('border-red-500', 'focus:ring-red-500');
  }

  function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = field.parentElement.querySelector('.error-message');
    errorSpan.classList.add('hidden');
    field.classList.remove('border-red-500', 'focus:ring-red-500');
  }
}

// Toast Notification
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initNavbar();
  typeEffect();
  renderSkills();
  renderProjects();
  initProjectFilters();
  animateCounters();
  initScrollAnimations();
  initContactForm();
});
