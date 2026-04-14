export const CUSD_ADDRESS = '0x765DE816845861e75A25fCA122bb6898B8B1282a' // Celo Mainnet
export const CUSD_ADDRESS_TESTNET = '0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1' // Alfajores

export const CUSD_ABI = [
  {
    "constant": true,
    "inputs": [{ "name": "account", "type": "address" }],
    "name": "balanceOf",
    "outputs": [{ "name": "", "type": "uint256" }],
    "type": "function"
  },
  {
    "constant": false,
    "inputs": [
      { "name": "recipient", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "name": "transfer",
    "outputs": [{ "name": "", "type": "bool" }],
    "type": "function"
  }
]
