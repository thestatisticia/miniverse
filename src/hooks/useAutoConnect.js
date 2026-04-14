import { useEffect } from 'react'
import { useConnect, useAccount } from 'wagmi'
import { injected } from 'wagmi/connectors'

export function useAutoConnect() {
  const { connect } = useConnect()
  const { isConnected } = useAccount()

  useEffect(() => {
    if (!isConnected) {
      // Delay slightly to ensure MiniPay is completely injected
      const timer = setTimeout(() => {
        if (typeof window !== 'undefined' && window.ethereum) {
          connect({ connector: injected() })
        }
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [connect, isConnected])
}
