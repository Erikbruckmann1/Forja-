/**
 * Contrato (porta) para acesso a produtos.
 * Implementações concretas ficam na camada de infraestrutura (DIP).
 *
 * @interface
 */
export class ProductRepository {
  /** @returns {Promise<import('../entities/Product.js').Product[]>} */
  async findAll() {
    throw new Error('ProductRepository.findAll() não implementado.');
  }
}
