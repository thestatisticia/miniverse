import { useReadContract, useAccount } from 'wagmi'
import { formatUnits } from 'viem'
import { CUSD_ADDRESS, CUSD_ABI } from '../constants'

export function useCUSDBalance() {
  const { address } = useAccount()

  const { data, isError, isLoading, refetch } = useReadContract({
    address: CUSD_ADDRESS,
    abi: CUSD_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
        enabled: !!address,
    }
  })

  // Format to 2 decimal places
  const balance = data ? Number(formatUnits(data, 18)).toFixed(2) : '0.00'

  return { balance, isError, isLoading, refetch }
}
