//! Liquidity provision instructions.
//!
//! Handles adding / removing liquidity from a market's AMM pool.
//! No business logic is implemented yet.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Adds liquidity to a prediction market's AMM pool.
///
/// # TODO
/// - Verify minimum liquidity requirements.
/// - Deposit quote currency and mint LP tokens to the provider.
/// - Update pool reserves.
/// - Emit `LiquidityAdded`.
pub fn add_liquidity() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Removes liquidity from a prediction market's AMM pool.
///
/// # TODO
/// - Verify the provider has sufficient LP tokens.
/// - Burn LP tokens and return proportional quote currency.
/// - Update pool reserves.
/// - Emit `LiquidityRemoved`.
pub fn remove_liquidity() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
