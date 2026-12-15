import { escapeHtml } from '../utils/escapeHtml.js';

/** @param {import('../../domain/entities/RitualStep.js').RitualStep} step */
export const ritualStep = (step) => `<div class="step">
  <b>${step.label}</b>
  <h3>${escapeHtml(step.title)}</h3>
  <p>${escapeHtml(step.description)}</p>
</div>`;
