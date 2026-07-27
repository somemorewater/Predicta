//! Share conversion utilities.
//!
//! Handles conversions between outcome tokens, LP tokens, and quote
//! currency. These functions are used during liquidity provision and
//! settlement payout calculations.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Calculates how many LP tokens a liquidity provider should receive
/// for depositing a given amount of quote currency.
///
/// # TODO
/// Implement proportional LP minting based on pool share.
pub fn calculate_lp_tokens_to_mint(
    _amount_deposited: u64,
    _total_lp_supply: u64,
    _pool_balance: u64,
) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Calculates how much quote currency a liquidity provider receives
/// when burning a given number of LP tokens.
///
/// # TODO
/// Implement proportional withdrawal calculation.
pub fn calculate_withdraw_amount(
    _lp_tokens_burned: u64,
    _total_lp_supply: u64,
    _pool_balance: u64,
) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Calculates the payout for a winning position after market resolution.
///
/// `payout = position_shares * total_pool / total_winning_shares`
///
/// # TODO
/// Implement proportional settlement payout.
pub fn calculate_settlement_payout(
    _position_shares: u64,
    _total_winning_shares: u64,
    _total_payout_pool: u64,
) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}
