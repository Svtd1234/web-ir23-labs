import { getItemCapacity } from './eventTypes';

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartSpectators = (state) =>
  state.cart.items.reduce((sum, item) => sum + getItemCapacity(item) * item.quantity, 0);

export const selectItemQuantity = (state, id) => {
  const item = state.cart.items.find((cartItem) => cartItem.id === id);
  return item ? item.quantity : 0;
};
