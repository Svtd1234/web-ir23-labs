import { useEffect, useState } from 'react';
import CatalogFilters from '../components/CatalogFilters';
import CatalogGrid from '../components/CatalogGrid';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { getErrorMessage, getStadiums } from '../api/stadiumsApi';
import { DEFAULT_FILTERS } from '../utils/filters';
import './CatalogPage.css';

function CatalogPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [stadiums, setStadiums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);

    getStadiums(filters)
      .then((data) => {
        if (!ignore) setStadiums(data);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [filters, attempt]);

  return (
    <main className="page catalog">
      <h1 className="page__title">Каталог стадіонів</h1>
      <p className="page__lead">Оберіть стадіон за кількістю глядачів та потужністю освітлення.</p>

      <CatalogFilters onApply={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} />

      {loading && <Loader />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={() => setAttempt(attempt + 1)} />
      )}

      {!loading && !error && (
        <>
          <p className="catalog__count">
            Знайдено стадіонів: <strong>{stadiums.length}</strong>
          </p>
          <CatalogGrid stadiums={stadiums} />
        </>
      )}
    </main>
  );
}

export default CatalogPage;
