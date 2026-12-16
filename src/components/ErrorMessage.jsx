import PrimaryButton from './ui/PrimaryButton';
import './ErrorMessage.css';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__text">{message}</p>
      {onRetry && <PrimaryButton onClick={onRetry}>Спробувати ще раз</PrimaryButton>}
    </div>
  );
}

export default ErrorMessage;
