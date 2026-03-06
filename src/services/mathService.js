'use strict';

/**
 * Pure math utilities — easy to unit-test, no side-effects.
 */
class MathService {
  static add(a, b) {
    return a + b;
  }

  static subtract(a, b) {
    return a - b;
  }

  static multiply(a, b) {
    return a * b;
  }

  static divide(a, b) {
    if (b === 0) throw new Error('Division by zero is not allowed.');
    return a / b;
  }

  static percentage(value, total) {
    if (total === 0) throw new Error('Total cannot be zero.');
    return (value / total) * 100;
  }
}

module.exports = { MathService };
