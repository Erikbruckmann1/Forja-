/**
 * Caso de uso: obter os passos do ritual, sempre em ordem crescente.
 */
export class GetRitualSteps {
  /** @param {import('../../domain/repositories/RitualRepository.js').RitualRepository} ritualRepository */
  constructor(ritualRepository) {
    this.ritualRepository = ritualRepository;
  }

  async execute() {
    const steps = await this.ritualRepository.findSteps();
    return [...steps].sort((a, b) => a.order - b.order);
  }
}
