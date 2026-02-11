import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },

  reducers: {
    addToCart: (state, action) => {
      const { product, quantity } = action.payload;

      const existing = state.items.find(i => i.id === product.id);

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity
        });
      }
    },

    removeCart: (state, action) => {
      const id = action.payload
      state.items = state.items.filter(item => item.id !== id)
    }




  }
});

export const { addToCart, removeCart } = cartSlice.actions;
export default cartSlice.reducer;
