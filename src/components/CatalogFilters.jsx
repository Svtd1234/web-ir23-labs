import { useState } from 'react';
import TextInput from './ui/TextInput';
import Select from './ui/Select';
import AccentButton from './ui/AccentButton';
import SecondaryButton from './ui/SecondaryButton';
import { DEFAULT_FILTERS } from '../utils/filters';
import './CatalogFilters.css';

const sortOptions = [
  { value: 'name', label: 'За назвою' },
  { value: 'spectators', label: 'За кількістю глядачів' },
  { value: 'lighting', label: 'За освітленням' },
];

const sizeOptions = [
  { value: 'all', label: 'Усі стадіони' },
  { value: 'small', label: 'Малі (до 20 000)' },
  { value: 'medium', label: 'Середні (20 000 – 50 000)' },
  { value: 'large', label: 'Великі (понад 50 000)' },
];

function CatalogFilters({ onApply, onReset }) {
  const [search, setSearch] = useState(DEFAULT_FILTERS.search);
  const [sort, setSort] = useState(DEFAULT_FILTERS.sort);
  const [size, setSize] = useState(DEFAULT_FILTERS.size);

  const handleSubmit = (event) => {
    event.preventDefault();
    onApply({ search, size, sort });
  };

  const handleReset = () => {
    setSearch(DEFAULT_FILTERS.search);
    setSort(DEFAULT_FILTERS.sort);
    setSize(DEFAULT_FILTERS.size);
    onReset();
  };

  return (
    <form
      className="catalog-filters"
      aria-label="Фільтри каталогу"
      onSubmit={handleSubmit}
    >
      <TextInput
        id="catalog-search"
        label="Назва стадіону"
        placeholder="Введіть назву..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <Select
        id="catalog-size"
        label="Розмір"
        options={sizeOptions}
        value={size}
        onChange={(event) => setSize(event.target.value)}
      />
      <Select
        id="catalog-sort"
        label="Сортування"
        options={sortOptions}
        value={sort}
        onChange={(event) => setSort(event.target.value)}
      />
      <div className="catalog-filters__actions">
        <AccentButton type="submit">Застосувати</AccentButton>
        <SecondaryButton onClick={handleReset}>Скинути</SecondaryButton>
      </div>
    </form>
  );
}

export default CatalogFilters;
