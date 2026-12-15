import { DomainError } from '../errors/DomainError.js';

/**
 * Value object imutável que representa um valor monetário em centavos.
 * Trabalhar em centavos evita erros de ponto flutuante.
 */
export class Money {
  #cents;
  #currency;

  constructor(cents, currency = 'BRL') {
    if (!Number.isInteger(cents) || cents < 0) {
      throw new DomainError('O valor deve ser um inteiro não negativo em centavos.');
    }
    this.#cents = cents;
    this.#currency = currency;
    Object.freeze(this);
  }

  static fromReais(reais, currency = 'BRL') {
    return new Money(Math.round(reais * 100), currency);
  }

  get cents() {
    return this.#cents;
  }

  get currency() {
    return this.#currency;
  }

  equals(other) {
    return other instanceof Money && other.cents === this.#cents && other.currency === this.#currency;
  }
}
