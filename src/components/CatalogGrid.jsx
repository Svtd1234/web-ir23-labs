import CatalogCard from './CatalogCard';
import './CatalogGrid.css';

function CatalogGrid({ stadiums }) {
  if (stadiums.length === 0) {
    return <p className="catalog-grid__empty">Нічого не знайдено.</p>;
  }

  return (
    <section className="catalog-grid" aria-label="Каталог стадіонів">
      {stadiums.map((stadium) => (
        <CatalogCard key={stadium.id} stadium={stadium} />
      ))}
    </section>
  );
}

export default CatalogGrid;
