import './Navigation.css';

const links = [
  { id: 'home', label: 'Мої стадіони' },
  { id: 'catalog', label: 'Каталог' },
];

function Navigation({ page, onNavigate }) {
  return (
    <nav className="navigation" aria-label="Головна навігація">
      <ul className="navigation__list">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              className={
                page === link.id
                  ? 'navigation__link navigation__link--active'
                  : 'navigation__link'
              }
              onClick={(event) => {
                event.preventDefault();
                onNavigate(link.id);
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
