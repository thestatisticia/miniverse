import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseUnits } from 'viem'
import { CUSD_ADDRESS, CUSD_ABI } from '../constants'

export function useSendCUSD() {
  const { data: hash, isPending: isConfirming, writeContract, error: writeError } = useWriteContract()

  const { isLoading: isTxLoading, isSuccess, error: txError } = useWaitForTransactionReceipt({
    hash,
  })

  const sendCUSD = async (toAddress, amountStr) => {
    try {
      const amount = parseUnits(amountStr, 18)
      
      writeContract({
        address: CUSD_ADDRESS,
        abi: CUSD_ABI,
        functionName: 'transfer',
        args: [toAddress, amount],
        feeCurrency: CUSD_ADDRESS, // Specifying cUSD for gas fees
        type: 'legacy', // Mandatory for Celo custom feeCurrency
      })
    } catch (err) {
      console.error('Send transfer setup error:', err)
      throw err
    }
  }

  return {
    sendCUSD,
    isPending: isConfirming || isTxLoading,
    isSuccess,
    error: writeError || txError,
    hash
  }
}
