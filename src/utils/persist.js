// utils/persist.js
export const saveState = state =>
  localStorage.setItem("kds_orders", JSON.stringify(state))

export const loadState = () =>
  JSON.parse(localStorage.getItem("kds_orders") || "[]")
