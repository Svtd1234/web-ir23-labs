import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/ui/PrimaryButton';

function CreatePage() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <h1 className="page__title">Створити стадіон</h1>
      <p className="page__lead">Форма створення з'явиться в наступних роботах.</p>
      <div className="page__actions">
        <PrimaryButton onClick={() => navigate('/catalog')}>До каталогу</PrimaryButton>
      </div>
    </main>
  );
}

export default CreatePage;
