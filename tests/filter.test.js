import test from "node:test";
import assert from "node:assert/strict";
import { filterusers, sortusers } from "../js/filter.js";

const users = [
    { name: "shebnem", address: { city: "gence" } },
    { name: "mehemmed", address: { city: "baki" } },
];

test("filter by name", () => {
    assert.deepEqual(filterusers(users, "shebnem"), [users[0]]);
});

test("filter by city", () => {
    assert.deepEqual(filterusers(users, "baki"), [users[1]]);
});

test("sort by name", () => {
    assert.deepEqual(sortusers(users, "name"), [users[1], users[0]]);
});

test("sort by city", () => {
    assert.deepEqual(sortusers(users, "city"), [users[1], users[0]]);
});
