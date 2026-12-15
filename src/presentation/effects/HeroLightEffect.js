const EASING = 0.05;
const SETTLE_THRESHOLD = 0.001;
const IDLE_SWAY_SPEED = 0.35;
const IDLE_SWAY_AMPLITUDE = 0.35;
const INITIAL = { x: 0.5, y: 0.4 };

const clamp01 = (value) => Math.min(1, Math.max(0, value));

/**
 * Efeito de luz/parallax do hero: segue o ponteiro e, ocioso, oscila sozinho.
 * Respeita prefers-reduced-motion.
 */
export class HeroLightEffect {
  #target = { ...INITIAL };
  #current = { ...INITIAL };
  #auto = true;
  #rafId = 0;
  #startedAt = performance.now();

  constructor({ hero, photo, light, glow, stopMid, stopHigh, reducedMotion }) {
    Object.assign(this, { hero, photo, light, glow, stopMid, stopHigh, reducedMotion });
  }

  start() {
    this.hero.addEventListener('pointermove', (e) => this.#aim(e.clientX, e.clientY));
    this.hero.addEventListener('touchmove', (e) => this.#aim(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    this.hero.addEventListener('pointerleave', () => this.#resumeAuto());
    addEventListener('scroll', () => this.#followScroll(), { passive: true });
    this.#kick();
  }

  #aim(clientX, clientY) {
    const rect = this.hero.getBoundingClientRect();
    this.#target.x = clamp01((clientX - rect.left) / rect.width);
    this.#target.y = clamp01((clientY - rect.top) / rect.height);
    this.#auto = false;
    this.#kick();
  }

  #resumeAuto() {
    this.#auto = true;
    this.#kick();
  }

  #followScroll() {
    if (!this.#auto) return;
    this.#target.y = INITIAL.y + Math.min(0.5, scrollY / this.hero.offsetHeight);
    this.#kick();
  }

  #kick() {
    if (!this.#rafId) this.#rafId = requestAnimationFrame((now) => this.#frame(now));
  }

  #isAnimatingIdle() {
    return this.#auto && !this.reducedMotion;
  }

  #frame(now) {
    if (this.#isAnimatingIdle()) {
      const seconds = (now - this.#startedAt) / 1000;
      this.#target.x = 0.5 + Math.sin(seconds * IDLE_SWAY_SPEED) * IDLE_SWAY_AMPLITUDE;
    }
    this.#current.x += (this.#target.x - this.#current.x) * EASING;
    this.#current.y += (this.#target.y - this.#current.y) * EASING;
    this.#paint(this.#current);

    const distance = Math.abs(this.#target.x - this.#current.x) + Math.abs(this.#target.y - this.#current.y);
    const keepGoing = this.#isAnimatingIdle() || distance > SETTLE_THRESHOLD;
    this.#rafId = keepGoing ? requestAnimationFrame((t) => this.#frame(t)) : 0;
  }

  #paint({ x, y }) {
    this.photo.style.transform = `translate3d(${((0.5 - x) * 24).toFixed(1)}px,${((0.5 - y) * 14).toFixed(1)}px,0) scale(1.04)`;
    this.light.setAttribute('transform', `translate(${((x - 0.72) * 700).toFixed(1)} 0)`);
    this.glow.setAttribute('cx', `${(62 + x * 32).toFixed(1)}%`);
    this.glow.setAttribute('cy', `${(18 + y * 30).toFixed(1)}%`);
    this.stopMid.setAttribute('offset', (0.25 + x * 0.35).toFixed(3));
    this.stopHigh.setAttribute('offset', (0.55 + x * 0.35).toFixed(3));
    this.stopHigh.setAttribute('stop-color', `hsl(${(12 + x * 14).toFixed(0)} 100% ${(52 + y * 8).toFixed(0)}%)`);
  }
}
