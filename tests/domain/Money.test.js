import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Money } from '../../src/domain/value-objects/Money.js';
import { DomainError } from '../../src/domain/errors/DomainError.js';

test('Money.fromReais converte para centavos', () => {
  assert.equal(Money.fromReais(139).cents, 13900);
  assert.equal(Money.fromReais(19.9).cents, 1990);
});

test('Money rejeita valores negativos ou fracionados', () => {
  assert.throws(() => new Money(-1), DomainError);
  assert.throws(() => new Money(1.5), DomainError);
});

test('Money compara por valor', () => {
  assert.ok(new Money(100).equals(Money.fromReais(1)));
  assert.ok(!new Money(100).equals(new Money(100, 'USD')));
});
