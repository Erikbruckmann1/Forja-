import { escapeHtml } from '../utils/escapeHtml.js';
import { formatMoney } from '../utils/formatMoney.js';

const EAGER_IMAGES = 2;
const IMAGE_BASE_PATH = 'assets/img';

/**
 * Template puro de um card de produto.
 * @param {import('../../domain/entities/Product.js').Product} product
 * @param {number} index posição no carrossel (define o carregamento da imagem)
 */
export const productCard = (product, index) => {
  const name = escapeHtml(product.name);
  const loading = index < EAGER_IMAGES ? 'eager' : 'lazy';

  return `<article class="card">
  <img class="card__art" src="${IMAGE_BASE_PATH}/${escapeHtml(product.imageKey)}.webp" alt="Embalagem ${name}" width="1120" height="840" loading="${loading}">
  <div class="card__info">
    <div><h3>${name}</h3><small>${escapeHtml(product.description)}</small></div>
    <span class="card__price">${escapeHtml(formatMoney(product.price))}</span>
  </div>
</article>`;
};
