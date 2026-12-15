import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Product } from '../../src/domain/entities/Product.js';
import { RitualStep } from '../../src/domain/entities/RitualStep.js';
import { Money } from '../../src/domain/value-objects/Money.js';
import { DomainError } from '../../src/domain/errors/DomainError.js';

const validProduct = {
  id: 'serum',
  name: 'Sérum Ignição',
  description: 'Vitamina C',
  price: Money.fromReais(139),
  imageKey: 'serum',
};

test('Product é criado com dados válidos e é imutável', () => {
  const product = new Product(validProduct);
  assert.equal(product.name, 'Sérum Ignição');
  assert.ok(Object.isFrozen(product));
});

test('Product rejeita nome vazio e preço inválido', () => {
  assert.throws(() => new Product({ ...validProduct, name: ' ' }), DomainError);
  assert.throws(() => new Product({ ...validProduct, price: 139 }), DomainError);
});

test('RitualStep formata a ordem com dois dígitos', () => {
  assert.equal(new RitualStep({ order: 1, title: 'Limpar', description: 'x' }).label, '01');
  assert.throws(() => new RitualStep({ order: 0, title: 'a', description: 'b' }), DomainError);
});
