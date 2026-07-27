//! Event definitions for the prediction market protocol.
//!
//! Events are emitted during key state transitions to enable off-chain
//! indexers, front-ends, and monitoring systems to track on-chain activity.
//! None are emitted yet — they are defined here and will be wired into
//! instruction handlers in future prompts.

use anchor_lang::prelude::*;

/// Emitted when a new prediction market is created.
#[event]
pub struct MarketCreated {
    /// The PDA address of the newly created market.
    pub market: Pubkey,
    /// The authority / creator of the market.
    pub creator: Pubkey,
    /// Unix timestamp of creation.
    pub created_at: i64,
}

/// Emitted when a market outcome is resolved by the oracle / authority.
#[event]
pub struct MarketResolved {
    /// The PDA address of the resolved market.
    pub market: Pubkey,
    /// The winning outcome index.
    pub winning_outcome: u8,
    /// Unix timestamp of resolution.
    pub resolved_at: i64,
}

/// Emitted when a user purchases outcome shares.
#[event]
pub struct SharesPurchased {
    /// The market where shares were purchased.
    pub market: Pubkey,
    /// The buyer's wallet address.
    pub buyer: Pubkey,
    /// The outcome index purchased.
    pub outcome_index: u8,
    /// The amount of outcome tokens received.
    pub shares_amount: u64,
    /// The cost in quote currency (lamports / SPL).
    pub cost: u64,
}

/// Emitted when a user sells outcome shares back to the pool.
#[event]
pub struct SharesSold {
    /// The market where shares were sold.
    pub market: Pubkey,
    /// The seller's wallet address.
    pub seller: Pubkey,
    /// The outcome index sold.
    pub outcome_index: u8,
    /// The amount of outcome tokens sold.
    pub shares_amount: u64,
    /// The proceeds received in quote currency.
    pub proceeds: u64,
}

/// Emitted when liquidity is added to a market's AMM pool.
#[event]
pub struct LiquidityAdded {
    /// The market receiving liquidity.
    pub market: Pubkey,
    /// The liquidity provider.
    pub provider: Pubkey,
    /// The amount of quote currency deposited.
    pub amount: u64,
    /// The LP tokens minted to the provider.
    pub lp_tokens_minted: u64,
}

/// Emitted when liquidity is removed from a market's AMM pool.
#[event]
pub struct LiquidityRemoved {
    /// The market losing liquidity.
    pub market: Pubkey,
    /// The liquidity provider.
    pub provider: Pubkey,
    /// The amount of quote currency withdrawn.
    pub amount: u64,
    /// The LP tokens burned from the provider.
    pub lp_tokens_burned: u64,
}

/// Emitted when a user claims their settlement rewards after market resolution.
#[event]
pub struct RewardClaimed {
    /// The market from which rewards are claimed.
    pub market: Pubkey,
    /// The claimant.
    pub claimant: Pubkey,
    /// The amount of settlement proceeds claimed.
    pub reward_amount: u64,
}

/// Emitted when protocol fees are collected by the treasury.
#[event]
pub struct FeesCollected {
    /// The market from which fees were drawn.
    pub market: Pubkey,
    /// The treasury receiving the fees.
    pub treasury: Pubkey,
    /// The total fee amount collected.
    pub fee_amount: u64,
}

/// Emitted when protocol configuration parameters are updated.
#[event]
pub struct ConfigUpdated {
    /// The admin who performed the update.
    pub admin: Pubkey,
    /// The field that was changed (human-readable hint).
    pub field: String,
}

/// Emitted when a new market is initialised with its AMM pool.
#[event]
pub struct MarketInitialized {
    /// The market PDA.
    pub market: Pubkey,
    /// The liquidity pool PDA.
    pub liquidity_pool: Pubkey,
    /// The treasury PDA.
    pub treasury: Pubkey,
}
