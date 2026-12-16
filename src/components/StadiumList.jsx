import StadiumCard from './StadiumCard';
import './StadiumList.css';

function StadiumList({ stadiums, onRemove }) {
  if (stadiums.length === 0) {
    return <p className="stadium-list__empty">Нічого не знайдено.</p>;
  }

  return (
    <section className="stadium-list" aria-label="Список стадіонів">
      {stadiums.map((stadium) => (
        <StadiumCard key={stadium.id} stadium={stadium} onRemove={onRemove} />
      ))}
    </section>
  );
}

export default StadiumList;
