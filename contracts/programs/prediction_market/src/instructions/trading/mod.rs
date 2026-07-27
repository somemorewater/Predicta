//! Trading instructions — buy and sell outcome shares.
//!
//! These handlers interact with the AMM's pricing function to swap
//! quote currency for outcome tokens and vice versa.
//! No business logic is implemented yet.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Purchases outcome shares from the AMM pool.
///
/// # TODO
/// - Verify market is active and trading is not paused.
/// - Calculate share amount via `math::pricing`.
/// - Transfer quote currency from buyer to vault.
/// - Mint outcome tokens to the buyer's position account.
/// - Emit `SharesPurchased`.
pub fn buy_shares() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Sells outcome shares back to the AMM pool.
///
/// # TODO
/// - Verify market is active and trading is not paused.
/// - Calculate proceeds via `math::pricing`.
/// - Burn outcome tokens from the seller's position.
/// - Transfer quote currency from vault to seller.
/// - Emit `SharesSold`.
pub fn sell_shares() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
