// Run with: node test.js
const assert = require('assert');
const { calculate } = require('./calc.js');

let r = calculate({ price: 1000, cost: 450, shipping: 60, fee: 3, other: 20 });
assert.ok(r.ok);
assert.strictEqual(r.profit, 440);
assert.strictEqual(r.maxCpa, 440);
assert.strictEqual(r.breakeven.toFixed(2), '2.27');
assert.strictEqual((r.margin * 100).toFixed(1), '44.0');

r = calculate({ price: 100, cost: 80, shipping: 15, fee: 5, other: 5 }); // profit = -5
assert.ok(!r.ok);
assert.ok(Number.isNaN(r.breakeven));
assert.ok(Number.isNaN(r.maxCpa));

console.log('PASS: break-even ROAS calculator');
