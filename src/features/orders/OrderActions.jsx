import { useDispatch } from "react-redux"
import { updateOrderStatus, bumpBackOrder } from "./ordersSlice"
import { motion } from "framer-motion"

export default function OrderActions({ order }) {
  const dispatch = useDispatch()

  return (
    <div className="flex w-full gap-3">
      {order.status !== "READY" && (
        <>
          <ActionButton
            onClick={() => dispatch(updateOrderStatus({ id: order.id, status: "PREPARING" }))}
            colorClass="bg-white border border-gray-200 text-gray-700 hover:border-amber-400 hover:text-amber-600"
          >
            Prepare
          </ActionButton>

          <ActionButton
            onClick={() => dispatch(updateOrderStatus({ id: order.id, status: "READY" }))}
            colorClass="bg-gray-900 text-white hover:bg-emerald-600 border border-transparent shadow-lg shadow-gray-200"
          >
            Done
          </ActionButton>
        </>
      )}

      {/* 🔁 BUMP BACK */}
      {order.status === "READY" && (
        <ActionButton
          onClick={() => dispatch(bumpBackOrder(order.id))}
          colorClass="w-full bg-white border border-rose-200 text-rose-600 hover:bg-rose-50"
          icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
            </svg>
          }
        >
          Recall Order
        </ActionButton>
      )}
    </div>
  )
}

// Reusable Button Component for consistency
function ActionButton({ onClick, children, colorClass, icon }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl 
        text-sm font-semibold transition-all duration-200 ${colorClass}
      `}
    >
      {icon}
      {children}
    </motion.button>
  )
}