import { useMemo } from "react"
import { motion } from "framer-motion"

export default function ItemAggregator({ orders }) {
  // Aggregate items by name where status is NOT Ready
  const summary = useMemo(() => {
    const counts = {}
    orders.forEach(order => {
      if (order.status === "READY") return
      order.items.forEach(item => {
        if (item.status !== "READY" && item.status !== "CANCELLED") {
          counts[item.name] = (counts[item.name] || 0) + item.qty
        }
      })
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1]) // Sort by highest qty
  }, [orders])

  if (summary.length === 0) return null

  return (
    <motion.div 
      layout
      className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
    >
      <div className="flex items-center px-3 py-2 bg-gray-800 text-white rounded-lg text-xs font-bold uppercase tracking-widest whitespace-nowrap shadow-md">
        🔥 Prep Queue
      </div>
      {summary.map(([name, count]) => (
        <motion.div
          key={name}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm whitespace-nowrap"
        >
          <span className="font-medium text-gray-600 text-sm">{name}</span>
          <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded text-xs">
            {count}
          </span>
        </motion.div>
      ))}
    </motion.div>
  )
}