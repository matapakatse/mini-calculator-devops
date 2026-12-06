const assert = require("node:assert/strict");
const { calculate } = require("./calculator.js");

assert.equal(calculate(2, 3, "add"), 5);
assert.equal(calculate(-2, 3, "multiply"), -6);
assert.equal(calculate(1.5, 2, "add"), 3.5);
assert.throws(() => calculate("hello", 2, "add"), /valid numbers/);
assert.throws(() => calculate(2, 3, "subtract"), /valid operation/);

console.log("All calculator tests passed.");
