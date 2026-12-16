import { useState } from 'react';
import Toggle from './ui/Toggle';
import PrimaryButton from './ui/PrimaryButton';
import './Sidebar.css';

function Sidebar({ stadiums, sortByViewers, onSortChange }) {
  const [counted, setCounted] = useState(false);

  const total = stadiums.reduce((sum, stadium) => sum + stadium.spectators, 0);

  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Керування стадіонами</h2>

      <div className="sidebar__block sidebar__block--toggle">
        <span className="sidebar__label">Сортувати за найбільшою кількістю глядачів</span>
        <Toggle
          ariaLabel="Сортувати за кількістю глядачів"
          checked={sortByViewers}
          onChange={(event) => onSortChange(event.target.checked)}
        />
      </div>

      <div className="sidebar__block">
        <span className="sidebar__label">Порахувати сумарну кількість глядачів:</span>
        <PrimaryButton onClick={() => setCounted(true)}>Порахувати</PrimaryButton>
        <p className="sidebar__total">
          Всього глядачів:{' '}
          <strong>{counted ? total.toLocaleString('uk-UA') : '-'}</strong>
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
