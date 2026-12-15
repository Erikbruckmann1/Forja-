import { RitualRepository } from '../../domain/repositories/RitualRepository.js';
import { RitualStep } from '../../domain/entities/RitualStep.js';

export class InMemoryRitualRepository extends RitualRepository {
  #records;

  constructor(records) {
    super();
    this.#records = records;
  }

  async findSteps() {
    return this.#records.map((record) => new RitualStep(record));
  }
}
