import { ADD_TO_CART, REMOVE_FROM_CART, EMPTY_CART } from "./action";

const initialState = [];

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const item = action.payload;
      const existingItem = state.find((i) => i.id === item.id);

      const stock = Number(item.stock ?? existingItem?.stock ?? 0);

      // if out of stock, do nothing
      if (stock <= 0) return state;

      if (existingItem) {
        return state.map((i) =>
          i.id === item.id
            ? { ...i, quantity: Math.min(i.quantity + 1, stock) }
            : i,
        );
      }

      return [...state, { ...item, quantity: 1 }];
    }

    case REMOVE_FROM_CART: {
      const itemId = action.payload;
      const existingItem = state.find((i) => i.id === itemId);

      if (!existingItem) return state;

      if (existingItem.quantity > 1) {
        return state.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i,
        );
      }

      return state.filter((i) => i.id !== itemId);
    }

    case EMPTY_CART: {
      return [];
    }

    default:
      return state;
  }
};

export default cartReducer;
