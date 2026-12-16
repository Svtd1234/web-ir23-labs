import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import PitchImage from '../components/PitchImage';
import PrimaryButton from '../components/ui/PrimaryButton';
import SecondaryButton from '../components/ui/SecondaryButton';
import { useStadiums } from '../context/StadiumsContext';
import { addToCart } from '../redux/actions';
import { selectItemQuantity } from '../redux/selectors';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { getSize, MAX_LIGHTING, SIZE_LABELS } from '../utils/stadiumSize';
import { formatRelativeTime } from '../utils/formatRelativeTime';
import './ItemPage.css';

function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { stadiums, loading, error, reload } = useStadiums();
  const inCart = useSelector((state) => selectItemQuantity(state, Number(id)));

  const index = stadiums.findIndex((item) => item.id === Number(id));
  const stadium = stadiums[index];

  useEffect(() => {
    if (loading) return undefined;

    const previousTitle = document.title;
    document.title = stadium ? `${stadium.name} - Stadium Hub` : 'Стадіон не знайдено';
    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
    };
  }, [stadium, loading]);

  if (loading) {
    return (
      <main className="page">
        <Loader />
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <ErrorMessage message={error} onRetry={reload} />
      </main>
    );
  }

  if (!stadium) {
    return (
      <main className="page">
        <h1 className="page__title">Стадіон не знайдено</h1>
        <p className="page__lead">Можливо, його видалили зі списку.</p>
        <div className="page__actions">
          <PrimaryButton onClick={() => navigate('/catalog')}>До каталогу</PrimaryButton>
        </div>
      </main>
    );
  }

  const { name, spectators, lighting, updatedAt } = stadium;
  const lightingPercent = Math.min(100, Math.round((lighting / MAX_LIGHTING) * 100));
  const previous = stadiums[index - 1];
  const next = stadiums[index + 1];

  return (
    <main className="page item">
      <SecondaryButton onClick={() => navigate('/catalog')}>← До каталогу</SecondaryButton>

      <div className="item__layout">
        <div className="item__media">
          <PitchImage />
        </div>

        <div className="item__info">
          <span className="item__badge">{SIZE_LABELS[getSize(spectators)]} стадіон</span>
          <h1 className="item__title">{name}</h1>

          <dl className="item__facts">
            <div className="item__fact">
              <dt>Глядачів</dt>
              <dd>{spectators.toLocaleString('uk-UA')}</dd>
            </div>
            <div className="item__fact">
              <dt>Освітлення</dt>
              <dd>{lighting.toLocaleString('uk-UA')} лк</dd>
            </div>
          </dl>

          <div
            className="item__meter"
            role="img"
            aria-label={`Потужність освітлення ${lightingPercent}% від максимуму`}
          >
            <div className="item__meter-fill" style={{ width: `${lightingPercent}%` }} />
          </div>
          <p className="item__meter-caption">
            Потужність освітлення: {lightingPercent}% від максимуму ({MAX_LIGHTING.toLocaleString('uk-UA')} лк)
          </p>

          <p className="item__updated">Востаннє оновлено {formatRelativeTime(updatedAt)}</p>

          <div className="item__cart">
            <PrimaryButton onClick={() => dispatch(addToCart(stadium))}>
              Додати до кошика
            </PrimaryButton>
            {inCart > 0 && (
              <>
                <span className="item__in-cart">У кошику: {inCart}</span>
                <SecondaryButton onClick={() => navigate('/cart')}>Перейти до кошика</SecondaryButton>
              </>
            )}
          </div>

          <div className="item__nav">
            <SecondaryButton disabled={!previous} onClick={() => navigate(`/catalog/${previous.id}`)}>
              ← Попередній
            </SecondaryButton>
            <SecondaryButton disabled={!next} onClick={() => navigate(`/catalog/${next.id}`)}>
              Наступний →
            </SecondaryButton>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ItemPage;
