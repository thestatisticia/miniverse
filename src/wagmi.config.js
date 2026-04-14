import { createConfig, http } from 'wagmi'
import { celo, celoAlfajores } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

export const config = createConfig({
  chains: [celo, celoAlfajores],
  connectors: [injected()], // Automatically picks up window.ethereum injected by MiniPay
  transports: {
    [celo.id]: http(),
    [celoAlfajores.id]: http(),
  },
})
