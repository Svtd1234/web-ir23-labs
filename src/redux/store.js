import { legacy_createStore as createStore } from 'redux';
import rootReducer from './reducers';

const STORAGE_KEY = 'stadium-shop-cart';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.items)) {
      return { cart: saved };
    }
  } catch (error) {
    return undefined;
  }
  return undefined;
}

const store = createStore(rootReducer, loadCart());

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().cart));
  } catch (error) {
    return;
  }
});

export default store;
