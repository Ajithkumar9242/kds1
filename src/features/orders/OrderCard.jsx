import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { motion, AnimatePresence } from "framer-motion"
import { removeOrder } from "./ordersSlice"
import { STATUS_CONFIG } from "../../utils/statusMap" // Import from step 1
import OrderActions from "./OrderActions"
import OrderItem from "./OrderItem"
import OrderTimer from "./OrderTimer"

export default function OrderCard({ order }) {
  const dispatch = useDispatch()
  const isDelayed = order.status === "DELAYED"
      const isTakeaway = order.type === "TAKE_AWAY"

  const theme = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING

  // 🧹 Auto-remove logic preserved
  useEffect(() => {
    if (order.status === "READY") {
      const t = setTimeout(() => {
        dispatch(removeOrder(order.id))
      }, 15000)
      return () => clearTimeout(t)
    }
  }, [order.status, order.id, dispatch])

  // Inside OrderCard.jsx

// Check if all items are ready
useEffect(() => {
  const allItemsReady = order.items.every(i => i.status === "READY")
  const isOrderReady = order.status === "READY"

  if (allItemsReady && !isOrderReady) {
    // Add a small delay for UX so the user sees the last checkmark happen
    const t = setTimeout(() => {
      dispatch(updateOrderStatus({ id: order.id, status: "READY" }))
    }, 600) 
    return () => clearTimeout(t)
  }
}, [order.items, order.status, order.id, dispatch])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={
        isDelayed
          ? {
              opacity: 1,
              y: 0,
              boxShadow: "0px 0px 0px 4px rgba(244, 63, 94, 0.2)",
            }
          : { opacity: 1, y: 0, boxShadow: "0px 4px 6px -1px rgba(0, 0, 0, 0.05)" }
      }
      exit={{ opacity: 0, scale: 0.95 }}
      className={`
        relative flex flex-col w-full overflow-hidden rounded-2xl bg-white 
        border border-gray-200 transition-colors duration-300
        ${isDelayed ? "animate-pulse-slow" : ""}
      `}
    >
      {/* 🎨 Status Color Strip (Left Border visual) */}
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${theme.border}`} />

      {/* Card Header */}

<div className={`
  flex items-center justify-between p-3 border-b
  ${isTakeaway ? "bg-amber-50/50" : "bg-white"}
`}>
  <div className="flex items-center gap-2">
    <h2 className="text-xl font-bold text-gray-800">#{order.id}</h2>
  </div>
  
  <div className={`
    flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border
    ${isTakeaway 
      ? "bg-amber-100 text-amber-700 border-amber-200" 
      : "bg-blue-50 text-blue-700 border-blue-100"}
  `}>
    {isTakeaway ? (
      <>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        <span>To Go</span>
      </>
    ) : (
      <>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
        <span>Dine In</span>
      </>
    )}
  </div>
</div>
      <div className="flex items-start justify-between p-4 pb-2 pl-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-800">#{order.id}</h2>
            <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${theme.badge}`}>
              {order.type}
            </span>
          </div>
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
             {theme.label}
          </span>
        </div>
        <OrderTimer order={order} />
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-gray-100 my-1" />

      {/* Order Items List */}
      <div className="flex-1 p-4 pl-5 space-y-2">
        <AnimatePresence>
          {order.items.map((item) => (
            <OrderItem
              key={item.id}
              item={item}
              orderId={order.id}
              orderStatus={order.status}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Footer / Actions */}
      <div className="p-4 pl-5 pt-2 bg-gray-50/50 border-t border-gray-100">
        <OrderActions order={order} />
      </div>
    </motion.div>
  )
}