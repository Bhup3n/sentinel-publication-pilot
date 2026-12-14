import assert from 'node:assert/strict';
import {blocked} from './src/publication/coverage.ts';
assert.equal(blocked(0),false);
assert.equal(blocked(1),true);
