import { createContainer } from './container.js';
import { ProductCarousel } from './presentation/components/ProductCarousel.js';
import { RitualSteps } from './presentation/components/RitualSteps.js';
import { HeroLightEffect } from './presentation/effects/HeroLightEffect.js';

const byId = (id) => document.getElementById(id);

const startHeroEffect = () => {
  new HeroLightEffect({
    hero: document.querySelector('.hero'),
    photo: document.querySelector('.hero__photo'),
    light: byId('light'),
    glow: byId('glow'),
    stopMid: byId('s1'),
    stopHigh: byId('s2'),
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
  }).start();
};

const renderProducts = async ({ listProducts }) => {
  const carousel = new ProductCarousel({ rail: byId('rail'), prevButton: byId('prev'), nextButton: byId('next') });
  carousel.render(await listProducts.execute());
};

const renderRitual = async ({ getRitualSteps }) => {
  new RitualSteps(byId('steps')).render(await getRitualSteps.execute());
};

const bootstrap = async () => {
  const container = createContainer();
  startHeroEffect();
  await Promise.all([renderProducts(container), renderRitual(container)]);
};

bootstrap().catch((error) => console.error('Falha ao iniciar a página FORJA:', error));
