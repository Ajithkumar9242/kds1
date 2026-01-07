import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { motion, AnimatePresence } from "framer-motion"
import { loadOrders } from "../features/orders/ordersSlice"
import { dummyOrders } from "../utils/dummyOrders"
import OrderCard from "../features/orders/OrderCard"
import StationFilter from "../components/StationFilter"
import PosSimulator from "../components/PosSimulator"

// 👇 IMPORT THESE TWO
import ItemAggregator from "../components/ItemAggregator" 
import { useKitchenSound } from "../hooks/useKitchenSound" 

// Helper Component for the Top Bar
const KDSHeader = ({ count }) => {
  const [time, setTime] = useState(new Date())
  
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Kitchen Display</h1>
        <p className="text-gray-500 text-sm">Main Line • {count} Active Orders</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden md:block">
          <p className="text-xl font-mono font-medium text-gray-700">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
            {time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function KitchenBoard() {
  const dispatch = useDispatch()
  const orders = useSelector((state) => state.orders.list)
  const [station, setStation] = useState("ALL")

  // 👇 ACTIVATE SOUND HOOK HERE
  useKitchenSound(orders)

  useEffect(() => {
    dispatch(loadOrders(dummyOrders))
  }, [dispatch])

  // 1. Filter by Station
  const filteredOrders = orders
    .map((order) => ({
      ...order,
      items:
        station === "ALL"
          ? order.items
          : order.items.filter((i) => i.station === station),
    }))
    .filter((order) => order.items.length > 0)

  // 2. Sort Logic
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (a.status === "DELAYED" && b.status !== "DELAYED") return -1
    if (b.status === "DELAYED" && a.status !== "DELAYED") return 1
    if (a.priority === "HIGH" && b.priority !== "HIGH") return -1
    if (b.priority === "HIGH" && a.priority !== "HIGH") return 1
    return a.createdAt - b.createdAt
  })

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-[1920px] mx-auto">
        
        <KDSHeader count={sortedOrders.length} />

        {/* 👇 ADD AGGREGATOR HERE (Above filters) */}
        <div className="mb-6">
             <ItemAggregator orders={orders} />
        </div>

        <div className="flex items-center justify-between mb-6 sticky top-2 z-40 bg-gray-50/90 backdrop-blur-sm py-2">
          <StationFilter station={station} setStation={setStation} />
        </div>

        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {sortedOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </AnimatePresence>
        </motion.div>

        {sortedOrders.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-[50vh] text-gray-400"
          >
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">☕️</span>
            </div>
            <p className="font-medium">All caught up!</p>
          </motion.div>
        )}

        <PosSimulator />
      </div>
    </div>
  )
}