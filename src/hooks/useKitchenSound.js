// hooks/useKitchenSound.js
import { useEffect, useRef } from 'react'
import useSound from 'use-sound' // You would need: npm install use-sound
// Or use standard HTML5 Audio if you don't want a library

export const useKitchenSound = (orders) => {
  // Setup sounds (place mp3s in your public folder)
  const audioNew = new Audio('/sounds/bell.mp3') 
  const audioAlert = new Audio('/sounds/alert.mp3')
  
  const prevCount = useRef(orders.length)

  useEffect(() => {
    // 1. Play sound on New Order
    if (orders.length > prevCount.current) {
      audioNew.currentTime = 0
      audioNew.play().catch(e => console.log("Audio interaction required"))
    }
    prevCount.current = orders.length
  }, [orders])

  // 2. Periodic check for Delayed orders
  useEffect(() => {
    const interval = setInterval(() => {
      const hasDelayed = orders.some(o => o.status === 'DELAYED')
      if (hasDelayed) {
        audioAlert.play().catch(e => console.log("Audio interaction required"))
      }
    }, 30000) // Remind every 30 seconds

    return () => clearInterval(interval)
  }, [orders])
}