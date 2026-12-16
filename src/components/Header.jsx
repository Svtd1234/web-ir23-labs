import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import SearchBar from './SearchBar';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__brand" to="/">
          <span className="header__brand-mark" aria-hidden="true" />
          Stadium Hub
        </Link>
        <Navigation />
        <SearchBar />
      </div>
    </header>
  );
}

export default Header;
