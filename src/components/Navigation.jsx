import { NavLink } from 'react-router-dom';
import './Navigation.css';

const links = [
  { id: 'list', label: 'Мої стадіони', to: '/', end: true },
  { id: 'catalog', label: 'Каталог', to: '/catalog', end: false },
  { id: 'create', label: 'Створити стадіон', to: '/create', end: false },
];

function Navigation() {
  return (
    <nav className="navigation" aria-label="Головна навігація">
      <ul className="navigation__list">
        {links.map((link) => (
          <li key={link.id}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive
                  ? 'navigation__link navigation__link--active'
                  : 'navigation__link'
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
