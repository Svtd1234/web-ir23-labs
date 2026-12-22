import rootReducer from './reducers';
import { addToCart, changeEventType, clearCart, decreaseQuantity, removeFromCart } from './actions';
import { selectCartSpectators } from './selectors';

const arena = { id: 2, name: 'Арена Львів', spectators: 34915, lighting: 1800, updatedAt: 1 };
const donbas = { id: 3, name: 'Донбас Арена, Донецьк', spectators: 52187, lighting: 2000 };

const reduce = (state, ...actions) => actions.reduce(rootReducer, state);

test('додає новий стадіон з кількістю 1 і зберігає лише потрібні поля', () => {
  const state = reduce(undefined, addToCart(arena));

  expect(state.cart.items).toEqual([
    {
      id: 2,
      name: 'Арена Львів',
      spectators: 34915,
      lighting: 1800,
      quantity: 1,
      eventType: 'football',
    },
  ]);
});

test('повторне додавання збільшує кількість, а не дублює рядок', () => {
  const state = reduce(undefined, addToCart(arena), addToCart(arena), addToCart(donbas));

  expect(state.cart.items).toHaveLength(2);
  expect(state.cart.items[0].quantity).toBe(2);
  expect(state.cart.items[1].quantity).toBe(1);
});

test('зменшення до нуля прибирає стадіон із кошика', () => {
  const state = reduce(undefined, addToCart(arena), addToCart(arena), decreaseQuantity(2));
  expect(state.cart.items[0].quantity).toBe(1);

  expect(reduce(state, decreaseQuantity(2)).cart.items).toEqual([]);
});

test('видалення прибирає весь рядок, очищення спорожнює кошик', () => {
  const filled = reduce(undefined, addToCart(arena), addToCart(arena), addToCart(donbas));

  expect(reduce(filled, removeFromCart(2)).cart.items.map((item) => item.id)).toEqual([3]);
  expect(reduce(filled, clearCart()).cart.items).toEqual([]);
});

test('редюсер не змінює попередній стан', () => {
  const before = reduce(undefined, addToCart(arena));
  const snapshot = JSON.stringify(before);

  reduce(before, addToCart(arena), removeFromCart(2));

  expect(JSON.stringify(before)).toBe(snapshot);
});

test('зміна типу заходу оновлює лише потрібний рядок і перераховує глядачів', () => {
  const state = reduce(
    undefined,
    addToCart(arena),
    addToCart(arena),
    addToCart(donbas),
    changeEventType(2, 'concert')
  );

  expect(state.cart.items[0].eventType).toBe('concert');
  expect(state.cart.items[1].eventType).toBe('football');
  expect(selectCartSpectators(state)).toBe(Math.round(34915 * 0.85) * 2 + 52187);
});
