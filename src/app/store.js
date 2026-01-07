// app/store.js
import { configureStore } from "@reduxjs/toolkit"
import ordersReducer from "../features/orders/ordersSlice"
import { saveState } from "../utils/persist"

export const store = configureStore({
  reducer: {
    orders: ordersReducer,
  },
})

store.subscribe(() => {
  saveState(store.getState().orders.list)
})
