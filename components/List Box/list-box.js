class SimpleListbox extends HTMLElement {
    constructor() {
        super();
        this.selectedValue = null;
    }

    connectedCallback() {
        this.render();
        this.setupEvents();
    }

    render() {
        this.innerHTML = `
            <div class="listbox">
                ${this.getOptionsHTML()}
            </div>
        `;
    }

    getOptionsHTML() {
        return Array.from(this.children)
            .map(child => `
                <div class="listbox-option" data-value="${child.dataset.value}">
                    ${child.textContent}
                </div>
            `).join('');
    }

    setupEvents() {
        this.addEventListener('click', (e) => {
            const option = e.target.closest('.listbox-option');
            if (option) {
                this.selectOption(option);
            }
        });
    }

    selectOption(option) {
        // Remover selección anterior
        this.querySelectorAll('.listbox-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Seleccionar nueva opción
        option.classList.add('selected');
        this.selectedValue = option.dataset.value;

        // Disparar evento
        this.dispatchEvent(new CustomEvent('change', {
            detail: { value: this.selectedValue }
        }));
    }

    get value() {
        return this.selectedValue;
    }

    set value(newValue) {
        const option = this.querySelector(`[data-value="${newValue}"]`);
        if (option) {
            this.selectOption(option);
        }
    }
}

customElements.define('simple-listbox', SimpleListbox);