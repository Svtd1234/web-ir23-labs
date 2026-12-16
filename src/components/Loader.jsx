import './Loader.css';

function Loader({ label = 'Завантаження...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader__spinner" />
      <span className="loader__label">{label}</span>
    </div>
  );
}

export default Loader;
