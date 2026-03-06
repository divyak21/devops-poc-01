'use strict';

const { MessageService } = require('../../src/services/messageService');

describe('MessageService', () => {

  beforeEach(() => {
    MessageService.clear();
  });

  describe('getAll()', () => {
    it('returns an empty array initially', () => {
      expect(MessageService.getAll()).toEqual([]);
    });

    it('returns a copy, not the internal array', () => {
      MessageService.add('hello');
      const result = MessageService.getAll();
      result.push({ id: 99, text: 'injected' });
      expect(MessageService.getAll()).toHaveLength(1);
    });
  });

  describe('add()', () => {
    it('adds a message and returns it with an id', () => {
      const msg = MessageService.add('Hello CI/CD!');
      expect(msg).toHaveProperty('id');
      expect(msg.text).toBe('Hello CI/CD!');
      expect(msg).toHaveProperty('createdAt');
    });

    it('auto-increments the id', () => {
      const a = MessageService.add('first');
      const b = MessageService.add('second');
      expect(b.id).toBe(a.id + 1);
    });
  });

  describe('getById()', () => {
    it('retrieves an existing message', () => {
      const added = MessageService.add('find me');
      const found = MessageService.getById(added.id);
      expect(found).toEqual(added);
    });

    it('returns null for a non-existent id', () => {
      expect(MessageService.getById(9999)).toBeNull();
    });
  });

  describe('clear()', () => {
    it('removes all messages and resets id counter', () => {
      MessageService.add('one');
      MessageService.add('two');
      MessageService.clear();
      expect(MessageService.getAll()).toHaveLength(0);
      // id counter resets to 1
      const msg = MessageService.add('after clear');
      expect(msg.id).toBe(1);
    });
  });
});
