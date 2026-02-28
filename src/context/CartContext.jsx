/**
 * Cart state: items, add/remove/update quantity.
 * Persisted to localStorage for guest users.
 */
import { createContext, useContext, useReducer, useEffect } from 'react';

const CART_STORAGE_KEY = 'spsell_cart';

const initialState = {
  items: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'LOAD': {
      return { items: action.payload ?? [] };
    }
    case 'ADD': {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      let next;
      if (existing) {
        next = state.items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        next = [...state.items, { product, quantity }];
      }
      return { items: next };
    }
    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      if (quantity < 1) {
        return { items: state.items.filter((i) => i.product.id !== productId) };
      }
      return {
        items: state.items.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        ),
      };
    }
    case 'REMOVE': {
      return {
        items: state.items.filter((i) => i.product.id !== action.payload),
      };
    }
    case 'CLEAR': {
      return initialState;
    }
    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) dispatch({ type: 'LOAD', payload: parsed });
      }
    } catch (_) {
      // ignore invalid stored cart
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch (_) {}
  }, [state.items]);

  const addItem = (product, quantity = 1) => {
    dispatch({ type: 'ADD', payload: { product, quantity } });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE', payload: productId });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR' });
  };

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, i) => sum + (i.product.salePrice ?? i.product.price ?? 0) * i.quantity,
    0
  );

  const value = {
    items: state.items,
    totalItems,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
