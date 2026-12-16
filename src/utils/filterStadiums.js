import { getSize } from './stadiumSize';

export function filterStadiums(stadiums, { search, size, sort }) {
  const query = search.trim().toLowerCase();

  const result = stadiums
    .filter((stadium) => stadium.name.toLowerCase().includes(query))
    .filter((stadium) => size === 'all' || getSize(stadium.spectators) === size);

  return result.sort((a, b) =>
    sort === 'name' ? a.name.localeCompare(b.name, 'uk') : b[sort] - a[sort]
  );
}
