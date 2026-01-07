import { motion } from "framer-motion"

export default function StationFilter({ station, setStation }) {
  const stations = ["ALL", "GRILL", "FRY", "DRINKS"]

  return (
    <div className="flex p-1 bg-white rounded-xl border border-gray-200 shadow-sm w-fit">
      {stations.map((s) => {
        const isActive = station === s
        return (
          <button
            key={s}
            onClick={() => setStation(s)}
            className={`
              relative px-5 py-2 text-sm font-semibold rounded-lg transition-colors z-10
              ${isActive ? "text-gray-800" : "text-gray-500 hover:text-gray-700"}
            `}
          >
            {/* The sliding background pill */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-gray-100 rounded-lg -z-10 border border-gray-200/50 shadow-sm"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            {s}
          </button>
        )
      })}
    </div>
  )
}