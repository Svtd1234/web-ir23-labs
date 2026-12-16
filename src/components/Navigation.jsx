import './Navigation.css';

function Navigation() {
  return (
    <nav className="navigation" aria-label="Головна навігація">
      <ul className="navigation__list">
        <li>
          <a href="#home" className="navigation__link navigation__link--active">
            Мої стадіони
          </a>
        </li>
        <li>
          <a href="#create" className="navigation__link">
            Створити стадіон
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
