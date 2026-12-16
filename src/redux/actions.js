export const ADD_TO_CART = 'cart/add';
export const DECREASE_QUANTITY = 'cart/decrease';
export const REMOVE_FROM_CART = 'cart/remove';
export const CLEAR_CART = 'cart/clear';

export const addToCart = ({ id, name, spectators, lighting }) => ({
  type: ADD_TO_CART,
  payload: { id, name, spectators, lighting },
});

export const decreaseQuantity = (id) => ({ type: DECREASE_QUANTITY, payload: id });

export const removeFromCart = (id) => ({ type: REMOVE_FROM_CART, payload: id });

export const clearCart = () => ({ type: CLEAR_CART });
