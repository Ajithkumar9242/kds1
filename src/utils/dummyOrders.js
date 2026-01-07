// utils/dummyOrders.js
export const dummyOrders = [
  {
    id: "ORD-1021",
    type: "DINE_IN",
    priority: "HIGH",
    status: "NEW",
    createdAt: Date.now(),
    items: [
      {
        id: "IT-1",
        name: "Chicken Biryani",
        qty: 2,
        status: "PENDING",
        notes: "Extra spicy",
      },
      {
        id: "IT-2",
        name: "Butter Naan",
        qty: 4,
        status: "PENDING",
      },
    ],
  },
]
