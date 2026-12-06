import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
  assert.equal(add(-2, -3), -5);
  assert.equal(add(-2, 1), -1);
});

test('subtracts positive and negative numbers', () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(-5, -3), -2);
  assert.equal(subtract(-2, 3), -5);
});

test('multiplies numbers', () => {
  assert.equal(multiply(3, 4), 12);
  assert.equal(multiply(-3, 4), -12);
});

test('divides numbers', () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(-10, 2), -5);
});

test('throws error when dividing by zero', () => {
  assert.throws(() => divide(10, 0), {
    message: 'Cannot divide by zero',
  });
});
test('divides zero by a non-zero number', () => {
  assert.equal(divide(0, 5), 0);
});
