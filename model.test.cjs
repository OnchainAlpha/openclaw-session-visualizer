const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("per-channel-peer").count, 4));
test("single session", () => assert.equal(calculate("main").count, 1));
test("one per sender", () => assert.equal(calculate("per-peer").count, 2));
test("account scope", () => assert.equal(calculate("per-account-channel-peer").count, 5));
test("ignore no unknown scope", () => assert.throws(() => calculate("unknown")));
