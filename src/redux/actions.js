export const ADD_TO_CART = 'cart/add';
export const DECREASE_QUANTITY = 'cart/decrease';
export const REMOVE_FROM_CART = 'cart/remove';
export const CHANGE_EVENT_TYPE = 'cart/changeEventType';
export const CLEAR_CART = 'cart/clear';

export const addToCart = ({ id, name, spectators, lighting }) => ({
  type: ADD_TO_CART,
  payload: { id, name, spectators, lighting },
});

export const decreaseQuantity = (id) => ({ type: DECREASE_QUANTITY, payload: id });

export const changeEventType = (id, eventType) => ({
  type: CHANGE_EVENT_TYPE,
  payload: { id, eventType },
});

export const removeFromCart = (id) => ({ type: REMOVE_FROM_CART, payload: id });

export const clearCart = () => ({ type: CLEAR_CART });
