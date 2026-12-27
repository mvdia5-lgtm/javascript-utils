import test from 'node:test'
import assert from 'node:assert/strict'
import { clamp } from './clamp.mjs'

test('keeps values within an inclusive range', () => {
  assert.equal(clamp(-4, 0, 100), 0)
  assert.equal(clamp(23.5, 0, 100), 23.5)
  assert.equal(clamp(123, 0, 100), 100)
  assert.equal(clamp(1, -2, -2), -2)
})

test('rejects invalid numbers and reversed bounds', () => {
  assert.throws(() => clamp(NaN, 0, 1), TypeError)
  assert.throws(() => clamp(Infinity, 0, 1), TypeError)
  assert.throws(() => clamp(0, -Infinity, 1), TypeError)
  assert.throws(() => clamp(0, 0, Infinity), TypeError)
  assert.throws(() => clamp('0', 0, 1), TypeError)
  assert.throws(() => clamp(5, 10, 0), RangeError)
})
