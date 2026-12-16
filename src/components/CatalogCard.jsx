import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PitchImage from './PitchImage';
import PrimaryButton from './ui/PrimaryButton';
import SecondaryButton from './ui/SecondaryButton';
import { MAX_LIGHTING } from '../utils/stadiumSize';
import './CatalogCard.css';

function CatalogCard({ stadium }) {
  const { id, name, spectators, lighting } = stadium;
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const lightingPercent = Math.min(100, Math.round((lighting / MAX_LIGHTING) * 100));

  return (
    <article className="catalog-card">
      <PitchImage />

      <div className="catalog-card__body">
        <h3 className="catalog-card__title">{name}</h3>

        <dl className="catalog-card__facts">
          <div className="catalog-card__fact">
            <dt>Глядачів</dt>
            <dd>{spectators.toLocaleString('uk-UA')}</dd>
          </div>
          <div className="catalog-card__fact">
            <dt>Освітлення</dt>
            <dd>{lighting.toLocaleString('uk-UA')} лк</dd>
          </div>
        </dl>

        <div
          className="catalog-card__meter"
          role="img"
          aria-label={`Потужність освітлення ${lightingPercent}% від максимуму`}
        >
          <div className="catalog-card__meter-fill" style={{ width: `${lightingPercent}%` }} />
        </div>

        <div className="catalog-card__actions">
          <PrimaryButton className="catalog-card__btn" onClick={() => navigate(`/catalog/${id}`)}>
            Переглянути більше
          </PrimaryButton>
          <SecondaryButton
            className="catalog-card__btn"
            aria-pressed={isFavorite}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            {isFavorite ? 'В обраному' : 'В обране'}
          </SecondaryButton>
        </div>
      </div>
    </article>
  );
}

export default CatalogCard;
