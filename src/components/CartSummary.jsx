import { useDispatch, useSelector } from 'react-redux';
import DangerButton from './ui/DangerButton';
import { clearCart } from '../redux/actions';
import {
  selectCartCount,
  selectCartItems,
  selectCartSpectators,
} from '../redux/selectors';
import './CartSummary.css';

function CartSummary() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const spectators = useSelector(selectCartSpectators);

  return (
    <aside className="cart-summary">
      <h2 className="cart-summary__title">Ваше замовлення</h2>

      <dl className="cart-summary__rows">
        <div className="cart-summary__row">
          <dt>Різних стадіонів</dt>
          <dd>{items.length}</dd>
        </div>
        <div className="cart-summary__row">
          <dt>Усього одиниць</dt>
          <dd>{count}</dd>
        </div>
        <div className="cart-summary__row cart-summary__row--total">
          <dt>Загалом глядачів</dt>
          <dd>{spectators.toLocaleString('uk-UA')}</dd>
        </div>
      </dl>

      <DangerButton onClick={() => dispatch(clearCart())}>Очистити кошик</DangerButton>
    </aside>
  );
}

export default CartSummary;
