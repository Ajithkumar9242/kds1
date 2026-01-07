import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { updateOrderStatus } from "./ordersSlice"
import { motion } from "framer-motion"

export default function OrderTimer({ order }) {
  const dispatch = useDispatch()
  const [elapsed, setElapsed] = useState(
    Math.floor((Date.now() - order.createdAt) / 1000)
  )

  useEffect(() => {
    const interval = setInterval(() => {
      const seconds = Math.floor((Date.now() - order.createdAt) / 1000)
      setElapsed(seconds)

      const minutes = Math.floor(seconds / 60)
      if (minutes >= 15 && order.status !== "READY" && order.status !== "DELAYED") {
        dispatch(updateOrderStatus({ id: order.id, status: "DELAYED" }))
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [order.createdAt, order.id, order.status, dispatch])

  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  
  // Logic for visual urgency
  const isUrgent = minutes >= 10
  const isCritical = minutes >= 15

  return (
    <motion.div 
      layout
      className={`
        font-mono text-sm font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5
        ${isCritical 
          ? "bg-rose-100 text-rose-700" 
          : isUrgent 
            ? "bg-amber-100 text-amber-700" 
            : "bg-gray-100 text-gray-600"}
      `}
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>
        {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
      </span>
    </motion.div>
  )
}