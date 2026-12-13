class PromoBanner extends HTMLElement {
  static observedAttributes = ['text'];

  private readonly root = this.attachShadow({ mode: 'open' });

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    const banner = document.createElement('div');
    banner.textContent = this.getAttribute('text') ?? '';

    const style = document.createElement('style');
    style.textContent =
      'div { background: #ffd54f; color: #222; padding: 8px 16px; font-weight: bold; }';

    this.root.replaceChildren(style, banner);
  }
}

if (!customElements.get('promo-banner')) {
  customElements.define('promo-banner', PromoBanner);
}

export default PromoBanner;
