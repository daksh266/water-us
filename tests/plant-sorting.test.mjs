import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sortPlants } from '../js/features/plants/rules/plant-sorting.js';

const PLANTS = Object.freeze([
  Object.freeze({ id: 1, name: 'Spike the Cactus', wateringEveryDays: 14, daysSinceWatered: 15 }),
  Object.freeze({ id: 2, name: 'Fernando the Fern', wateringEveryDays: 3, daysSinceWatered: 1 }),
  Object.freeze({ id: 3, name: 'Basil', wateringEveryDays: 2, daysSinceWatered: 3 }),
  Object.freeze({ id: 4, name: 'Monstera', wateringEveryDays: 7, daysSinceWatered: 2 }),
]);
const ids = (plants) => plants.map((plant) => plant.id);

test('sorts names in both directions and watering intervals numerically', () => {
  assert.deepEqual(ids(sortPlants(PLANTS, 'name-asc')), [3, 2, 4, 1]);
  assert.deepEqual(ids(sortPlants(PLANTS, 'name-desc')), [1, 4, 2, 3]);
  assert.deepEqual(ids(sortPlants(PLANTS, 'interval')), [3, 2, 4, 1]);
});

test('sorting leaves the source order and watering data untouched', () => {
  const before = structuredClone(PLANTS);
  for (const order of ['original', 'name-asc', 'name-desc', 'interval']) {
    const sorted = sortPlants(PLANTS, order);
    assert.notEqual(sorted, PLANTS);
    sorted.forEach((plant) => assert.equal(plant, PLANTS.find((p) => p.id === plant.id)));
    assert.deepEqual(PLANTS, before);
  }
});

test('original order is restored from the source after sorting', () => {
  sortPlants(PLANTS, 'name-asc');
  sortPlants(PLANTS, 'name-desc');
  assert.deepEqual(ids(sortPlants(PLANTS, 'original')), [1, 2, 3, 4]);
});

test('equal names and intervals keep their original relative order', () => {
  const plants = [
    { id: 1, name: 'Fern', wateringEveryDays: 7 },
    { id: 2, name: 'Basil', wateringEveryDays: 2 },
    { id: 3, name: 'Fern', wateringEveryDays: 7 },
  ];
  assert.deepEqual(ids(sortPlants(plants, 'name-asc')), [2, 1, 3]);
  assert.deepEqual(ids(sortPlants(plants, 'name-desc')), [1, 3, 2]);
  assert.deepEqual(ids(sortPlants(plants, 'interval')), [2, 1, 3]);
});

test('empty and single-plant lists can use every sort order', () => {
  for (const order of ['original', 'name-asc', 'name-desc', 'interval']) {
    assert.deepEqual(sortPlants([], order), []);
    assert.deepEqual(sortPlants([PLANTS[0]], order), [PLANTS[0]]);
  }
});
