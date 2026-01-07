// features/orders/ordersSlice.js
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  list: [],
}

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    loadOrders(state, action) {
      state.list = action.payload
    },
    updateOrderStatus(state, action) {
      const order = state.list.find(o => o.id === action.payload.id)
      if (order) order.status = action.payload.status
    },
    addOrder(state, action) {
  state.list.unshift(action.payload)
},
removeOrder(state, action) {
  state.list = state.list.filter(o => o.id !== action.payload)
},
bumpBackOrder(state, action) {
  const order = state.list.find(o => o.id === action.payload)
  if (!order) return

  // Move order back to PREPARING
  order.status = "PREPARING"

  // Unlock items that were READY
  order.items.forEach(item => {
    if (item.status === "READY") {
      item.status = "COOKING"
    }
  })
},
   updateItemStatus(state, action) {
  const { orderId, itemId, status } = action.payload
  const order = state.list.find(o => o.id === orderId)
  if (!order) return

  const item = order.items.find(i => i.id === itemId)
  if (item) item.status = status

  const allReady = order.items.every(i => i.status === "READY")
  if (allReady && order.status !== "READY") {
    order.status = "READY"
  }
}

  },
})

export const {
  loadOrders,
  updateOrderStatus,
    addOrder,
    removeOrder,
    bumpBackOrder,
  updateItemStatus,
} = ordersSlice.actions

export default ordersSlice.reducer
