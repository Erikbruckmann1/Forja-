import { ritualStep } from './ritualStep.js';

export class RitualSteps {
  constructor(container) {
    this.container = container;
  }

  render(steps) {
    this.container.innerHTML = steps.map(ritualStep).join('');
  }
}
