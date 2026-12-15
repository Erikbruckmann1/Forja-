import { productCard } from './productCard.js';

const CARD_GAP_PX = 28;
const KEY_DIRECTIONS = { ArrowRight: 1, ArrowLeft: -1 };

/**
 * Carrossel horizontal de produtos. Só cuida de renderizar e navegar;
 * os dados chegam prontos via render().
 */
export class ProductCarousel {
  constructor({ rail, prevButton, nextButton }) {
    this.rail = rail;
    this.prevButton = prevButton;
    this.nextButton = nextButton;
  }

  render(products) {
    this.rail.innerHTML = products.map(productCard).join('');
    this.#bindEvents();
  }

  scrollBy(direction) {
    const card = this.rail.querySelector('.card');
    if (!card) return;
    this.rail.scrollBy({ left: direction * (card.offsetWidth + CARD_GAP_PX), behavior: 'smooth' });
  }

  #bindEvents() {
    this.prevButton.addEventListener('click', () => this.scrollBy(-1));
    this.nextButton.addEventListener('click', () => this.scrollBy(1));
    this.rail.tabIndex = 0;
    this.rail.addEventListener('keydown', (event) => {
      const direction = KEY_DIRECTIONS[event.key];
      if (direction) this.scrollBy(direction);
    });
  }
}
