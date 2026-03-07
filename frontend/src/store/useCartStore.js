import { create } from 'zustand';

const useCartStore = create((set, get) => {
  const loadFromStorage = () => {
    try {
      const saved = localStorage.getItem('blinkit-cart');
      if (saved) {
        return JSON.parse(saved) || [];
      }
    } catch (e) {
      console.error('Failed to load cart:', e);
    }
    return [];
  };

  const saveToStorage = (items) => {
    try {
      localStorage.setItem('blinkit-cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart:', e);
    }
  };

  return {
    items: loadFromStorage(),

    addItem: (product, quantity = 1) => {
      const items = get().items;
      const existing = items.find((item) => item.product._id === product._id);

      let newItems;
      if (existing) {
        newItems = items.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...items, { product, quantity }];
      }

      saveToStorage(newItems);
      set({ items: newItems });
    },

    removeItem: (productId) => {
      const newItems = get().items.filter((item) => item.product._id !== productId);
      saveToStorage(newItems);
      set({ items: newItems });
    },

    updateQuantity: (productId, quantity) => {
      if (quantity <= 0) {
        get().removeItem(productId);
        return;
      }

      const newItems = get().items.map((item) =>
        item.product._id === productId ? { ...item, quantity } : item
      );
      saveToStorage(newItems);
      set({ items: newItems });
    },

    clearCart: () => {
      saveToStorage([]);
      set({ items: [] });
    },

    getSubtotal: () => {
      return get().items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
    },

    getTotalItems: () => {
      return get().items.reduce((total, item) => total + item.quantity, 0);
    },

    getDeliveryFee: () => {
      const subtotal = get().getSubtotal();
      return subtotal >= 200 ? 0 : 20;
    },

    getTotal: () => {
      return get().getSubtotal() + get().getDeliveryFee();
    },
  };
});

export default useCartStore;
