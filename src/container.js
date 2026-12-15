import { InMemoryProductRepository } from './infrastructure/repositories/InMemoryProductRepository.js';
import { InMemoryRitualRepository } from './infrastructure/repositories/InMemoryRitualRepository.js';
import { PRODUCTS_DATA } from './infrastructure/data/products.js';
import { RITUAL_DATA } from './infrastructure/data/ritual.js';
import { ListProducts } from './application/use-cases/ListProducts.js';
import { GetRitualSteps } from './application/use-cases/GetRitualSteps.js';

/**
 * Composition root: único lugar que conhece as implementações concretas.
 */
export const createContainer = () => {
  const productRepository = new InMemoryProductRepository(PRODUCTS_DATA);
  const ritualRepository = new InMemoryRitualRepository(RITUAL_DATA);

  return {
    listProducts: new ListProducts(productRepository),
    getRitualSteps: new GetRitualSteps(ritualRepository),
  };
};
