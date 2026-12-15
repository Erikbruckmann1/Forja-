import { DomainError } from '../errors/DomainError.js';

/**
 * Entidade que representa um passo do ritual de cuidados.
 */
export class RitualStep {
  constructor({ order, title, description }) {
    if (!Number.isInteger(order) || order < 1) {
      throw new DomainError('A ordem do passo deve ser um inteiro positivo.');
    }
    if (!title?.trim() || !description?.trim()) {
      throw new DomainError('O passo precisa de título e descrição.');
    }

    this.order = order;
    this.title = title;
    this.description = description;
    Object.freeze(this);
  }

  /** Ordem formatada com dois dígitos, ex.: "01". */
  get label() {
    return String(this.order).padStart(2, '0');
  }
}
