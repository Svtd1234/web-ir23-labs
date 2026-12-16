import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/ui/PrimaryButton';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <h1 className="page__title">Сторінку не знайдено</h1>
      <p className="page__lead">Такої адреси не існує або сторінка ще в розробці.</p>
      <div className="page__actions">
        <PrimaryButton onClick={() => navigate('/')}>На головну</PrimaryButton>
      </div>
    </main>
  );
}

export default NotFoundPage;
