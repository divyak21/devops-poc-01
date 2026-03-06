'use strict';

const { MathService } = require('../../src/services/mathService');

describe('MathService', () => {

  // ---- add ----
  describe('add()', () => {
    it('adds two positive numbers', () => {
      expect(MathService.add(2, 3)).toBe(5);
    });

    it('adds a negative and a positive number', () => {
      expect(MathService.add(-5, 10)).toBe(5);
    });

    it('adds two negative numbers', () => {
      expect(MathService.add(-3, -7)).toBe(-10);
    });

    it('adds zero to a number', () => {
      expect(MathService.add(42, 0)).toBe(42);
    });

    it('handles floating point numbers', () => {
      expect(MathService.add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  // ---- subtract ----
  describe('subtract()', () => {
    it('subtracts two numbers', () => {
      expect(MathService.subtract(10, 4)).toBe(6);
    });

    it('returns negative when b > a', () => {
      expect(MathService.subtract(3, 10)).toBe(-7);
    });
  });

  // ---- multiply ----
  describe('multiply()', () => {
    it('multiplies two positive numbers', () => {
      expect(MathService.multiply(4, 5)).toBe(20);
    });

    it('multiplies by zero', () => {
      expect(MathService.multiply(99, 0)).toBe(0);
    });

    it('multiplies two negative numbers → positive result', () => {
      expect(MathService.multiply(-3, -4)).toBe(12);
    });
  });

  // ---- divide ----
  describe('divide()', () => {
    it('divides two numbers', () => {
      expect(MathService.divide(10, 2)).toBe(5);
    });

    it('returns a decimal', () => {
      expect(MathService.divide(7, 2)).toBe(3.5);
    });

    it('throws on division by zero', () => {
      expect(() => MathService.divide(5, 0)).toThrow('Division by zero is not allowed.');
    });
  });

  // ---- percentage ----
  describe('percentage()', () => {
    it('calculates percentage correctly', () => {
      expect(MathService.percentage(25, 200)).toBe(12.5);
    });

    it('throws when total is zero', () => {
      expect(() => MathService.percentage(10, 0)).toThrow('Total cannot be zero.');
    });
  });
});
