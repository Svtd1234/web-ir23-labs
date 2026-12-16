import Navigation from './Navigation';
import SearchBar from './SearchBar';
import './Header.css';

function Header({ page, onNavigate }) {
  return (
    <header className="header">
      <div className="header__inner">
        <a
          className="header__brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('home');
          }}
        >
          <span className="header__brand-mark" aria-hidden="true" />
          Stadium Hub
        </a>
        <Navigation page={page} onNavigate={onNavigate} />
        <SearchBar />
      </div>
    </header>
  );
}

export default Header;
