import { createSlice} from "@reduxjs/toolkit";
 import {type PayloadAction} from "@reduxjs/toolkit";

import { type OrderDetailsType } from "../types/Ordertypes"; // 👈 use your defined type

interface OrdersState {
  orders: OrderDetailsType[];
}

const initialState: OrdersState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<OrderDetailsType[]>) => {
      state.orders = action.payload;
    },
  },
});

export const { setOrders } = orderSlice.actions;
export default orderSlice.reducer;
