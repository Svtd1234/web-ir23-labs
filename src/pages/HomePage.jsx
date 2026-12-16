import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import StadiumList from '../components/StadiumList';
import ViewMore from '../components/ViewMore';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { getErrorMessage } from '../api/stadiumsApi';
import { useStadiums } from '../context/StadiumsContext';
import './HomePage.css';

const INITIAL_COUNT = 6;
const STEP = 3;

function HomePage() {
  const { stadiums, loading, error, reload, removeStadium } = useStadiums();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [sortByViewers, setSortByViewers] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const ordered = sortByViewers
    ? [...stadiums].sort((a, b) => b.spectators - a.spectators)
    : stadiums;
  const visible = ordered.slice(0, visibleCount);

  const handleRemove = async (id) => {
    try {
      await removeStadium(id);
      setDeleteError('');
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    }
  };

  if (loading) {
    return (
      <main className="page">
        <Loader />
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <ErrorMessage message={error} onRetry={reload} />
      </main>
    );
  }

  return (
    <main className="page home">
      <Sidebar
        stadiums={visible}
        sortByViewers={sortByViewers}
        onSortChange={setSortByViewers}
      />
      <div className="home__content">
        {deleteError && <p className="home__error" role="alert">{deleteError}</p>}
        <StadiumList stadiums={visible} onRemove={handleRemove} />
        <ViewMore
          shown={visible.length}
          total={ordered.length}
          onClick={() => setVisibleCount(visibleCount + STEP)}
        />
      </div>
    </main>
  );
}

export default HomePage;
