'use strict';

/**
 * In-memory message store — simulates a lightweight data layer.
 * In a real app this would talk to a DB; keeping it simple for demo purposes.
 */
class MessageService {
  static #messages = [];
  static #nextId   = 1;

  static getAll() {
    return [...this.#messages];
  }

  static getById(id) {
    return this.#messages.find(m => m.id === id) || null;
  }

  static add(text) {
    const msg = {
      id:        this.#nextId++,
      text,
      createdAt: new Date().toISOString(),
    };
    this.#messages.push(msg);
    return msg;
  }

  static clear() {
    this.#messages = [];
    this.#nextId   = 1;
  }
}

module.exports = { MessageService };
