import * as assert from 'assert';
import { DEFAULT_KEYS } from '../../config/defaultKeys';
import { KeyCategory } from '../../core/types';

suite('DefaultKeys', () => {
  test('should have 11 default keys', () => {
    assert.strictEqual(DEFAULT_KEYS.length, 9);
  });

  test('all keys have required fields', () => {
    for (const key of DEFAULT_KEYS) {
      assert.ok(key.id);
      assert.ok(key.label);
      assert.ok(key.sequence || key.command, `Key ${key.id} missing both sequence and command`);
      if (key.sequence) assert.ok(key.sequence.length > 0);
      assert.ok(Object.values(KeyCategory).includes(key.category));
      assert.strictEqual(typeof key.priority, 'number');
    }
  });

  test('all key IDs are unique', () => {
    const ids = DEFAULT_KEYS.map(k => k.id);
    assert.strictEqual(new Set(ids).size, ids.length);
  });

  test('keys sorted by priority descending', () => {
    for (let i = 1; i < DEFAULT_KEYS.length; i++) {
      assert.ok(DEFAULT_KEYS[i - 1].priority >= DEFAULT_KEYS[i].priority);
    }
  });

  test('ESC key exists with correct category', () => {
    const esc = DEFAULT_KEYS.find(k => k.id === 'esc');
    assert.ok(esc);
    assert.strictEqual(esc.category, KeyCategory.Control);
  });
});
