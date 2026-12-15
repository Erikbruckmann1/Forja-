/**
 * Erro base para violações de regras de negócio.
 */
export class DomainError extends Error {
  constructor(message) {
    super(message);
    this.name = 'DomainError';
  }
}
