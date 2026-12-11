/** Returns plants in display order without changing the store's list. */
export function sortPlants(plants, order) {
  const sorted = [...plants];
  switch (order) {
    case 'original':
      return sorted;
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case 'interval':
      return sorted.sort((a, b) => a.wateringEveryDays - b.wateringEveryDays);
    default:
      throw new Error(`Unknown plant sort order: ${order}`);
  }
}
