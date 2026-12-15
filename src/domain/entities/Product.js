import { DomainError } from '../errors/DomainError.js';
import { Money } from '../value-objects/Money.js';

/**
 * Entidade Produto do catálogo FORJA.
 */
export class Product {
  constructor({ id, name, description, price, imageKey }) {
    Product.#assertText(id, 'id');
    Product.#assertText(name, 'name');
    Product.#assertText(description, 'description');
    Product.#assertText(imageKey, 'imageKey');
    if (!(price instanceof Money)) {
      throw new DomainError('Produto precisa de um preço do tipo Money.');
    }

    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.imageKey = imageKey;
    Object.freeze(this);
  }

  static #assertText(value, field) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new DomainError(`Produto precisa de "${field}" válido.`);
    }
  }
}
