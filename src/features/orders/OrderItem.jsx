import { useDispatch } from "react-redux"
import { motion } from "framer-motion"
import { updateItemStatus } from "./ordersSlice"

export default function OrderItem({ item, orderId, orderStatus }) {
  const dispatch = useDispatch()
  const isReady = item.status === "READY" || item.status === "COOKING"
  
  // 🔒 Lock items when order is READY
  if (orderStatus === "READY") return null

  const toggleStatus = () => {
    const next = item.status === "PENDING" 
      ? "COOKING" 
      : item.status === "COOKING" ? "READY" : "READY"

    dispatch(updateItemStatus({ orderId, itemId: item.id, status: next }))
  }

  // Animation variants
  const variants = {
    pending: { scale: 1, backgroundColor: "rgba(255,255,255,0)" },
    cooking: { scale: 1.02, backgroundColor: "rgba(255, 251, 235, 1)" }, // amber-50
    ready: { scale: 1, opacity: 0.5, backgroundColor: "rgba(249, 250, 251, 1)" } // gray-50
  }

  return (
    <motion.div
      layout
      onClick={toggleStatus}
      variants={variants}
      animate={item.status === "READY" ? "ready" : item.status === "COOKING" ? "cooking" : "pending"}
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        group relative flex items-center justify-between p-2.5 rounded-lg 
        cursor-pointer border border-transparent transition-all
        ${item.status === "COOKING" ? "border-amber-200 shadow-sm" : "hover:bg-gray-50"}
      `}
    >
      <div className="flex items-center gap-3">
        {/* Checkbox Visual */}
        <div className={`
          w-5 h-5 rounded border flex items-center justify-center transition-colors
          ${isReady ? "bg-emerald-500 border-emerald-500" : "bg-white border-gray-300"}
        `}>
          {isReady && (
            <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </motion.svg>
          )}
        </div>

        <div className="flex flex-col">
          <span className={`
            font-medium text-sm transition-colors
            ${isReady ? "text-gray-400 line-through decoration-gray-400" : "text-gray-700"}
          `}>
             <span className="text-gray-900 font-bold mr-1">{item.qty}x</span> {item.name}
          </span>
          
          {item.notes && (
            <span className="text-[11px] font-semibold text-rose-500 flex items-center gap-1 mt-0.5">
              <span>⚠</span> {item.notes}
            </span>
          )}
        </div>
      </div>

      {/* Status Label (Mini) */}
      <span className={`
        text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded
        ${item.status === "COOKING" ? "text-amber-600 bg-amber-100" : "opacity-0"}
      `}>
        Cooking
      </span>
    </motion.div>
  )
}