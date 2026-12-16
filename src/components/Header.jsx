import Navigation from './Navigation';
import SearchBar from './SearchBar';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__brand" href="#home">
          <span className="header__brand-mark" aria-hidden="true" />
          Stadium Hub
        </a>
        <Navigation />
        <SearchBar />
      </div>
    </header>
  );
}

export default Header;
