import SecondaryButton from './ui/SecondaryButton';
import './ViewMore.css';

function ViewMore({ shown, total, onClick }) {
  return (
    <>
      <p className="view-more__status">
        Показано {shown} з {total}
      </p>
      {shown < total && (
        <div className="view-more__action">
          <SecondaryButton onClick={onClick}>Переглянути більше</SecondaryButton>
        </div>
      )}
    </>
  );
}

export default ViewMore;
