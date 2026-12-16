import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import SecondaryButton from './ui/SecondaryButton';
import DangerButton from './ui/DangerButton';
import { addToCart, decreaseQuantity, removeFromCart } from '../redux/actions';
import './CartItem.css';

function CartItem({ item }) {
  const dispatch = useDispatch();
  const { id, name, spectators, lighting, quantity } = item;

  return (
    <li className="cart-item">
      <div className="cart-item__info">
        <Link className="cart-item__name" to={`/catalog/${id}`}>
          {name}
        </Link>
        <p className="cart-item__details">
          {spectators.toLocaleString('uk-UA')} глядачів · {lighting.toLocaleString('uk-UA')} лк
        </p>
        <p className="cart-item__subtotal">
          Разом глядачів: <strong>{(spectators * quantity).toLocaleString('uk-UA')}</strong>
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
