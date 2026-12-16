import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import PrimaryButton from '../components/ui/PrimaryButton';
import { selectCartItems } from '../redux/selectors';
import './CartPage.css';

function CartPage() {
  const items = useSelector(selectCartItems);
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <main className="page">
        <h1 className="page__title">Кошик</h1>
        <p className="page__lead">Ваш кошик порожній. Додайте стадіон із каталогу.</p>
        <div className="page__actions">
          <PrimaryButton onClick={() => navigate('/catalog')}>До каталогу</PrimaryButton>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page__title">Кошик</h1>

      <div className="cart">
        <ul className="cart__list">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
        <CartSummary />
      </div>
    </main>
  );
}

export default CartPage;
