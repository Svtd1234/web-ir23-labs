import { combineReducers } from 'redux';
import {
  ADD_TO_CART,
  CHANGE_EVENT_TYPE,
  CLEAR_CART,
  DECREASE_QUANTITY,
  REMOVE_FROM_CART,
} from './actions';
import { DEFAULT_EVENT_TYPE } from './eventTypes';

const initialState = { items: [] };

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const exists = state.items.some((item) => item.id === action.payload.id);

      if (exists) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1, eventType: DEFAULT_EVENT_TYPE }],
      };
    }

    case DECREASE_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0),
      };

    case CHANGE_EVENT_TYPE:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, eventType: action.payload.eventType } : item
        ),
      };

    case REMOVE_FROM_CART:
      return { ...state, items: state.items.filter((item) => item.id !== action.payload) };

    case CLEAR_CART:
      return initialState;

    default:
      return state;
  }
}

const rootReducer = combineReducers({ cart: cartReducer });

export default rootReducer;
