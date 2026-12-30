console.log("JS connected!");

// Дані
const projects = [
  {
    id: 1,
    title: "Розробка сайту",
    tech: "HTML/CSS/GitHub Pages",
    link: "https://slyzkyiandrii1624-wq.github.io/my-web-project/"
  },
  {
    id: 2,
    title: "Редагування сайту",
    tech: "HTML/Git",
    link: "https://github.com/slyzkyiandrii1624-wq/my-web-project"
  },
  {
    id: 3,
    title: "Професійні інтерфейси",
    tech: "CSS/Mobile First",
    link: ""
  }
];

function createProjectCard(project) {
  return `
    <article class="project-card">
      <h3>${project.title}</h3>
      <p>${project.tech}</p>
      ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" aria-label="Відкрити проєкт: ${project.title}">Відкрити проєкт</a>` : ''}
    </article>
  `;
}

// Рендеринг
const container = document.querySelector('#projects-container');

function renderProjects(list) {
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = '<p class="empty">Нічого не знайдено</p>';
    return;
  }

  container.innerHTML = list
    .map(project => createProjectCard(project))
    .join('');
}

renderProjects(projects);

// Пошук
const searchInput = document.querySelector('#search-input');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const value = searchInput.value.trim().toLowerCase();

    const filtered = projects.filter(project =>
      project.title.toLowerCase().includes(value) ||
      project.tech.toLowerCase().includes(value)
    );

    renderProjects(filtered);
  });
}

// Частина 3. Перемикач теми
const themeBtn = document.querySelector('#theme-toggle');
const bodyElement = document.body;

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    bodyElement.classList.toggle('dark-theme');
  });
}

// Частина 4. Модальне вікно
// Частина 4. Модальне вікно
const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');

function openModal() {
  modal.classList.add('is-open');
}

function closeModal() {
  modal.classList.remove('is-open');
  openBtn.focus();
}

if (openBtn && closeBtn && modal) {
  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  // клацання по затемненому фону (сам елемент #modal)
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

// Валідація форми
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#user-name');

if (form && nameInput) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (nameInput.value.trim().length < 2) {
      alert("Ім'я має містити щонайменше 2 символи");
    } else {
      alert("Форму відправлено!");
    }
  });
}