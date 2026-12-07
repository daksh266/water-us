import { initPlantList } from '../features/plants/components/plant-list.js';
import { keepFresh } from '../features/plants/state/keep-fresh.js';
import { createPlantStore } from '../features/plants/state/plant-store.js';
import { initScene } from '../shared/ui/scene.js';

const store = createPlantStore();

initScene();
const list = initPlantList(document.getElementById('plant-list'), store, document.getElementById('status'));
keepFresh(store);

const sort = document.getElementById('plant-sort');
sort.addEventListener('change', () => list.sortBy(sort.value));
document.getElementById('reset-sorting').addEventListener('click', () => {
  sort.value = 'original';
  list.sortBy(sort.value);
});

document.getElementById('reset').addEventListener('click', () => {
  if (window.confirm('Put every plant back to where it started?')) {
    store.reset();
  }
});
