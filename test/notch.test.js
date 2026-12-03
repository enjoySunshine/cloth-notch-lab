const test = require("node:test");
const assert = require("node:assert/strict");
const { difference } = require("../index.js");
const { polygon, featureCollection } = require("@turf/helpers");

test("the first cloth keeps its name after the cut", () => {
  const cloth = polygon([[[0, 0], [4, 0], [4, 4], [0, 4], [0, 0]]], { name: "panel" });
  const blade = polygon([[[2, -1], [5, -1], [5, 2], [2, 2], [2, -1]]], { name: "knife" });
  const cut = difference(featureCollection([cloth, blade]));
  assert.equal(cut.properties.name, "panel");
  assert.equal(cut.properties.knife, undefined);
  assert.ok(cut.geometry.coordinates[0].length >= 4);
  assert.equal(cloth.geometry.coordinates[0][0][0], 0);
  assert.equal(cloth.properties.name, "panel");
});

test("a cloth covered completely comes back empty", () => {
  const cloth = polygon([[[1, 1], [2, 1], [2, 2], [1, 2], [1, 1]]], { name: "panel" });
  const cover = polygon([[[0, 0], [3, 0], [3, 3], [0, 3], [0, 0]]], { name: "lid" });
  assert.equal(difference(featureCollection([cloth, cover])), null);
  assert.equal(cloth.properties.name, "panel");
});
