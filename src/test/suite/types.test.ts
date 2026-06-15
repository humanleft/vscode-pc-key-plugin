import * as assert from 'assert';
import { KeyCategory } from '../../core/types';

suite('Types', () => {
  test('KeyCategory enum has all values', () => {
    assert.strictEqual(KeyCategory.Control, 'control');
    assert.strictEqual(KeyCategory.Signal, 'signal');
    assert.strictEqual(KeyCategory.Navigation, 'navigation');
    assert.strictEqual(KeyCategory.Custom, 'custom');
  });
});
