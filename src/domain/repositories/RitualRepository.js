/**
 * Contrato (porta) para acesso aos passos do ritual.
 *
 * @interface
 */
export class RitualRepository {
  /** @returns {Promise<import('../entities/RitualStep.js').RitualStep[]>} */
  async findSteps() {
    throw new Error('RitualRepository.findSteps() não implementado.');
  }
}
