import { useDispatch } from "react-redux"
import { motion } from "framer-motion"
import { addOrder } from "../features/orders/ordersSlice"

const ITEMS = [
  { name: "Chicken Biryani", station: "GRILL" },
  { name: "French Fries", station: "FRY" },
  { name: "Coke", station: "DRINKS" },
  { name: "Cheese Burger", station: "GRILL" },
  { name: "Vanilla Shake", station: "DRINKS" },
]

export default function PosSimulator() {
  const dispatch = useDispatch()

  const createOrder = () => {
    const id = `ORD-${Math.floor(Math.random() * 10000)}`
    
    // Randomize item count between 1 and 4
    const randomItems = Array.from({ length: Math.floor(Math.random() * 4) + 1 }).map((_, idx) => {
      const itemTemplate = ITEMS[Math.floor(Math.random() * ITEMS.length)]
      return {
        id: `${id}-IT-${idx}`,
        name: itemTemplate.name,
        station: itemTemplate.station,
        qty: 1,
        status: "PENDING",
      }
    })

    dispatch(
      addOrder({
        id,
        type: Math.random() > 0.5 ? "DINE_IN" : "TAKE_AWAY",
        priority: Math.random() > 0.8 ? "HIGH" : "NORMAL",
        status: "NEW",
        createdAt: Date.now(),
        items: randomItems,
      })
    )
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0px 10px 25px -5px rgba(37, 99, 235, 0.4)" }}
      whileTap={{ scale: 0.9 }}
      onClick={createOrder}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 
                 bg-blue-600 text-white rounded-full shadow-xl shadow-blue-600/20 
                 border border-blue-500 font-bold tracking-wide transition-colors hover:bg-blue-700"
    >
      <div className="bg-white/20 p-1 rounded-full">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      <span>New Order</span>
    </motion.button>
  )
}