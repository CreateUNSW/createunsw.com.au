// Category filter buttons on /projects (was js/project-filters.js).
// Each project card lists its categories in data-categories (JSON array);
// each button has data-filter set to a category, or "all".

const buttons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.filterDiv');

function filterSelection(category) {
  for (const project of projects) {
    const categories = JSON.parse(project.dataset.categories || '[]');
    project.classList.toggle('show', category === 'all' || categories.includes(category));
  }
  for (const button of buttons) {
    button.classList.toggle('active', button.dataset.filter === category);
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => filterSelection(button.dataset.filter));
}

filterSelection('all');
