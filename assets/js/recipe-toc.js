const recipeToc = document.querySelector('.recipe-toc');
const headings = document.querySelectorAll('.recipe h2[id], .recipe h3[id]');

if (recipeToc && headings.length) {
    const list = recipeToc.querySelector('ul');
    for (const heading of headings) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent;
        if (heading.tagName === 'H2') item.classList.add('recipe-toc-section');
        item.append(link);
        list.append(item);
    }

    const desktop = window.matchMedia('(min-width: 72rem)');
    const updateLayout = () => { recipeToc.open = desktop.matches; };
    desktop.addEventListener('change', updateLayout);
    updateLayout();
    recipeToc.hidden = false;
    list.addEventListener('click', event => {
        if (!desktop.matches && event.target.closest('a')) recipeToc.open = false;
    });
}
