import { Provider } from "react-redux"
import { store } from "./app/store"
import KitchenBoard from "./pages/KitchenBoard"

export default function App() {
  return (
    <Provider store={store}>
       {/* Global background wrapper to prevent white flickers */}
      <div className="bg-gray-50 min-h-screen text-gray-900 selection:bg-blue-100 selection:text-blue-900">
        <KitchenBoard />
      </div>
    </Provider>
  )
}