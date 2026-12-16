import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { selectCartCount } from '../redux/selectors';
import './Navigation.css';

const links = [
  { id: 'list', label: 'Мої стадіони', to: '/', end: true },
  { id: 'catalog', label: 'Каталог', to: '/catalog', end: false },
  { id: 'create', label: 'Створити стадіон', to: '/create', end: false },
  { id: 'cart', label: 'Кошик', to: '/cart', end: false },
];

function Navigation() {
  const cartCount = useSelector(selectCartCount);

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
              {link.id === 'cart' && cartCount > 0 && (
                <span className="navigation__badge">{cartCount}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
