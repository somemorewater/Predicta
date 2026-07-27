import { delay, randomTxSignature } from './delay'

export interface PlaceOrderInput {
  marketId: string
  side: 'YES' | 'NO'
  action: 'buy' | 'sell'
  amountUsdc: number
  price: number
  slippageTolerance?: number
}

export interface PlaceOrderResult {
  txSignature: string
  filledShares: number
  avgPrice: number
  fee: number
}

/**
 * TradeService — mock implementation.
 * Replace with Anchor instructions: buildBuySharesIx / buildSellSharesIx,
 * simulate + sendTransaction via the connected wallet adapter.
 */
export const TradeService = {
  async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    const fee = input.amountUsdc * 0.02
    const netAmount = input.amountUsdc - fee
    const filledShares = Math.round((netAmount / input.price) * 100) / 100
    return delay(
      {
        txSignature: randomTxSignature(),
        filledShares,
        avgPrice: input.price,
        fee,
      },
      1200
    )
  },

  async estimateSlippage(marketId: string, amountUsdc: number): Promise<number> {
    return delay(Math.min(5, (amountUsdc / 10000) * 2), 200)
  },
}
