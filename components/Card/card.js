class SimpleCard extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const title = this.getAttribute('data-title') || '';
        const content = this.getAttribute('data-content') || '';
        const footer = this.getAttribute('data-footer') || '';

        this.innerHTML = `
            <div class="card">
                ${title ? `
                    <div class="card-header">
                        <div class="card-title">${title}</div>
                    </div>
                ` : ''}
                
                <div class="card-content">${content}</div>
                
                ${footer ? `
                    <div class="card-footer">${footer}</div>
                ` : ''}
            </div>
        `;
    }

    static get observedAttributes() {
        return ['data-title', 'data-content', 'data-footer'];
    }

    attributeChangedCallback() {
        this.render();
    }
}

customElements.define('simple-card', SimpleCard);