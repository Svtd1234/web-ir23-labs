import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import StadiumList from '../components/StadiumList';
import ViewMore from '../components/ViewMore';
import { stadiums as initialStadiums } from '../data/stadiums';
import './HomePage.css';

const INITIAL_COUNT = 6;
const STEP = 3;

function HomePage() {
  const [stadiums, setStadiums] = useState(initialStadiums);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [sortByViewers, setSortByViewers] = useState(false);

  const ordered = sortByViewers
    ? [...stadiums].sort((a, b) => b.spectators - a.spectators)
    : stadiums;
  const visible = ordered.slice(0, visibleCount);

  const handleRemove = (id) => {
    setStadiums(stadiums.filter((stadium) => stadium.id !== id));
  };

  return (
    <main className="page home">
      <Sidebar
        stadiums={visible}
        sortByViewers={sortByViewers}
        onSortChange={setSortByViewers}
      />
      <div className="home__content">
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
