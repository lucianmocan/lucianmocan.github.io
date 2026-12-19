const filters = document.querySelector('.recipe-filters');
const recipes = [...document.querySelectorAll('#recipe-list li')].map(item => ({
    item,
    categories: new Set([].concat(JSON.parse(item.dataset.categories) || []))
}));

const counts = new Map();
for (const { categories } of recipes) {
    for (const category of categories) {
        counts.set(category, (counts.get(category) || 0) + 1);
    }
}

function addFilter(category, count) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = (category ?? 'All') + ' (' + count + ')';
    button.setAttribute('aria-pressed', String(category === null));
    button.addEventListener('click', () => {
        for (const choice of filters.children) {
            choice.setAttribute('aria-pressed', String(choice === button));
        }
        for (const { item, categories } of recipes) {
            item.hidden = category !== null && !categories.has(category);
        }
    });
    filters.append(button);
}

if (counts.size) {
    addFilter(null, recipes.length);
    for (const category of [...counts.keys()].sort((a, b) => a.localeCompare(b))) {
        addFilter(category, counts.get(category));
    }
    filters.hidden = false;
}
