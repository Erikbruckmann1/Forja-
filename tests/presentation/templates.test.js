import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productCard } from '../../src/presentation/components/productCard.js';
import { escapeHtml } from '../../src/presentation/utils/escapeHtml.js';
import { formatMoney } from '../../src/presentation/utils/formatMoney.js';
import { Product } from '../../src/domain/entities/Product.js';
import { Money } from '../../src/domain/value-objects/Money.js';

const normalizeSpaces = (text) => text.replace(/\s/g, ' ');

test('formatMoney omite centavos em valores inteiros', () => {
  assert.equal(normalizeSpaces(formatMoney(Money.fromReais(79))), 'R$ 79');
  assert.equal(normalizeSpaces(formatMoney(Money.fromReais(79.9))), 'R$ 79,90');
});

test('escapeHtml neutraliza tags', () => {
  assert.equal(escapeHtml('<b>"x"</b>'), '&lt;b&gt;&quot;x&quot;&lt;/b&gt;');
});

test('productCard renderiza nome escapado, imagem e carregamento correto', () => {
  const product = new Product({
    id: 'x', name: 'Balm <Forno>', description: 'Pantenol', price: Money.fromReais(89), imageKey: 'balm',
  });
  const eager = productCard(product, 0);
  assert.match(eager, /Balm &lt;Forno&gt;/);
  assert.match(eager, /assets\/img\/balm\.webp/);
  assert.match(eager, /loading="eager"/);
  assert.match(productCard(product, 3), /loading="lazy"/);
});
