import { useState } from 'react';
import CatalogFilters from '../components/CatalogFilters';
import CatalogGrid from '../components/CatalogGrid';
import { useStadiums } from '../context/StadiumsContext';
import { filterStadiums } from '../utils/filterStadiums';
import { DEFAULT_FILTERS } from '../utils/filters';
import './CatalogPage.css';

function CatalogPage() {
  const { stadiums } = useStadiums();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filtered = filterStadiums(stadiums, filters);

  return (
    <main className="page catalog">
      <h1 className="page__title">Каталог стадіонів</h1>
      <p className="page__lead">Оберіть стадіон за кількістю глядачів та потужністю освітлення.</p>

      <CatalogFilters onApply={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} />

      <p className="catalog__count">
        Знайдено стадіонів: <strong>{filtered.length}</strong>
      </p>
      <CatalogGrid stadiums={filtered} />
    </main>
  );
}

export default CatalogPage;
