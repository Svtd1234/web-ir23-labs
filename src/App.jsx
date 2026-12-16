import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import './App.css';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app">
      <Header page={page} onNavigate={setPage} />
      {page === 'home' && <HomePage />}
      {page === 'catalog' && <CatalogPage />}
      <Footer />
    </div>
  );
}

export default App;
