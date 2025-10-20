class SimpleMenu extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.render();
        this.setupEvents();
    }

    render() {
        this.innerHTML = `
            <div class="menu">
                ${this.getMenuItemsHTML()}
            </div>
        `;
    }

    getMenuItemsHTML() {
        return Array.from(this.children)
            .map(child => {
                if (child.tagName === 'HR') {
                    return '<hr>';
                }
                return `
                    <div class="menu-item" data-action="${child.dataset.action}">
                        ${child.textContent}
                    </div>
                `;
            }).join('');
    }

    setupEvents() {
        this.addEventListener('click', (e) => {
            const menuItem = e.target.closest('.menu-item');
            if (menuItem) {
                this.selectMenuItem(menuItem);
            }
        });
    }

    selectMenuItem(menuItem) {
        const action = menuItem.dataset.action;
        
        this.dispatchEvent(new CustomEvent('menu-select', {
            detail: { action }
        }));
    }
}

customElements.define('simple-menu', SimpleMenu);