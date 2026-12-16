import PitchImage from './PitchImage';
import SecondaryButton from './ui/SecondaryButton';
import DangerButton from './ui/DangerButton';
import { MAX_LIGHTING } from '../utils/stadiumSize';
import { formatRelativeTime } from '../utils/formatRelativeTime';
import './StadiumCard.css';

function StadiumCard({ stadium, onRemove }) {
  const { id, name, spectators, lighting, updatedAt } = stadium;
  const lightingPercent = Math.min(100, Math.round((lighting / MAX_LIGHTING) * 100));

  return (
    <article className="stadium-card">
      <PitchImage />

      <div className="stadium-card__body">
        <h3 className="stadium-card__title">{name}</h3>

        <dl className="stadium-card__facts">
          <div className="stadium-card__fact">
            <dt>Глядачів</dt>
            <dd>{spectators.toLocaleString('uk-UA')}</dd>
          </div>
          <div className="stadium-card__fact">
            <dt>Освітлення</dt>
            <dd>{lighting.toLocaleString('uk-UA')} лк</dd>
          </div>
        </dl>

        <div
          className="stadium-card__meter"
          role="img"
          aria-label={`Потужність освітлення ${lightingPercent}% від максимуму`}
        >
          <div
            className="stadium-card__meter-fill"
            style={{ width: `${lightingPercent}%` }}
          />
        </div>

        <p className="stadium-card__updated">Востаннє оновлено {formatRelativeTime(updatedAt)}</p>

        <div className="stadium-card__actions">
          <SecondaryButton className="stadium-card__btn">Редагувати</SecondaryButton>
          <DangerButton className="stadium-card__btn" onClick={() => onRemove(id)}>
            Видалити
          </DangerButton>
        </div>
      </div>
    </article>
  );
}

export default StadiumCard;
