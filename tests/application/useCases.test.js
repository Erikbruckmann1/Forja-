import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ListProducts } from '../../src/application/use-cases/ListProducts.js';
import { GetRitualSteps } from '../../src/application/use-cases/GetRitualSteps.js';
import { InMemoryProductRepository } from '../../src/infrastructure/repositories/InMemoryProductRepository.js';
import { InMemoryRitualRepository } from '../../src/infrastructure/repositories/InMemoryRitualRepository.js';
import { PRODUCTS_DATA } from '../../src/infrastructure/data/products.js';
import { Product } from '../../src/domain/entities/Product.js';

test('ListProducts devolve entidades Product do repositório', async () => {
  const products = await new ListProducts(new InMemoryProductRepository(PRODUCTS_DATA)).execute();
  assert.equal(products.length, PRODUCTS_DATA.length);
  assert.ok(products.every((p) => p instanceof Product));
  assert.equal(products[1].price.cents, 13900);
});

test('ListProducts depende só do contrato (aceita qualquer repositório)', async () => {
  const fakeRepository = { findAll: async () => ['fake'] };
  assert.deepEqual(await new ListProducts(fakeRepository).execute(), ['fake']);
});

test('GetRitualSteps ordena os passos', async () => {
  const repository = new InMemoryRitualRepository([
    { order: 3, title: 'Proteger', description: 'c' },
    { order: 1, title: 'Limpar', description: 'a' },
    { order: 2, title: 'Ativar', description: 'b' },
  ]);
  const steps = await new GetRitualSteps(repository).execute();
  assert.deepEqual(steps.map((s) => s.title), ['Limpar', 'Ativar', 'Proteger']);
});
