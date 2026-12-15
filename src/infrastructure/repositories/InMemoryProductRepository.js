import { ProductRepository } from '../../domain/repositories/ProductRepository.js';
import { Product } from '../../domain/entities/Product.js';
import { Money } from '../../domain/value-objects/Money.js';

/**
 * Adaptador em memória. Pode ser trocado por um repositório HTTP
 * sem alterar casos de uso nem a apresentação.
 */
export class InMemoryProductRepository extends ProductRepository {
  #records;

  constructor(records) {
    super();
    this.#records = records;
  }

  async findAll() {
    return this.#records.map(
      ({ priceInReais, ...rest }) => new Product({ ...rest, price: Money.fromReais(priceInReais) }),
    );
  }
}
