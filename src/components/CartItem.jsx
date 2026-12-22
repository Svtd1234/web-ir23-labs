import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import SecondaryButton from './ui/SecondaryButton';
import DangerButton from './ui/DangerButton';
import Select from './ui/Select';
import { addToCart, changeEventType, decreaseQuantity, removeFromCart } from '../redux/actions';
import { EVENT_TYPES, getEventType, getItemCapacity } from '../redux/eventTypes';
import './CartItem.css';

function CartItem({ item }) {
  const dispatch = useDispatch();
  const { id, name, spectators, lighting, quantity, eventType } = item;
  const capacity = getItemCapacity(item);

  return (
    <li className="cart-item">
      <div className="cart-item__info">
        <Link className="cart-item__name" to={`/catalog/${id}`}>
          {name}
        </Link>
        <p className="cart-item__details">
          {spectators.toLocaleString('uk-UA')} глядачів · {lighting.toLocaleString('uk-UA')} лк
        </p>
        <Select
          id={`event-${id}`}
          className="cart-item__event"
          label="Тип заходу"
          value={getEventType(eventType).value}
          options={EVENT_TYPES}
          onChange={(event) => dispatch(changeEventType(id, event.target.value))}
        />
        <p className="cart-item__subtotal">
          Місткість під захід: {capacity.toLocaleString('uk-UA')}. Разом глядачів:{' '}
          <strong>{(capacity * quantity).toLocaleString('uk-UA')}</strong>
        </p>
      </div>

      <div className="cart-item__controls">
        <div className="cart-item__quantity">
          <SecondaryButton
            className="cart-item__step"
            aria-label={`Зменшити кількість: ${name}`}
            onClick={() => dispatch(decreaseQuantity(id))}
          >
            −
          </SecondaryButton>
          <span className="cart-item__count" aria-live="polite">
            {quantity}
          </span>
          <SecondaryButton
            className="cart-item__step"
            aria-label={`Збільшити кількість: ${name}`}
            onClick={() => dispatch(addToCart(item))}
          >
            +
          </SecondaryButton>
        </div>
        <DangerButton onClick={() => dispatch(removeFromCart(id))}>Видалити</DangerButton>
      </div>
    </li>
  );
}

export default CartItem;
