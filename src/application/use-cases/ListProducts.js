/**
 * Caso de uso: listar os produtos do catálogo.
 */
export class ListProducts {
  /** @param {import('../../domain/repositories/ProductRepository.js').ProductRepository} productRepository */
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async execute() {
    return this.productRepository.findAll();
  }
}
