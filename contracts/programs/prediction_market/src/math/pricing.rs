//! AMM pricing functions.
//!
//! Implements the core pricing algorithm used to calculate swap prices
//! between quote currency and outcome tokens. The initial implementation
//! will use a logarithmic market scoring rule (LMSR) or a constant-product
//! automated market maker, depending on design decisions in a later prompt.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Calculates the cost to purchase a given number of outcome shares.
///
/// # Arguments
/// * `shares_desired` — the number of outcome tokens the user wants.
/// * `outcome_index` — which outcome to price.
/// * `reserves` — current reserve balances for all outcomes.
///
/// # Returns
/// The cost in quote currency.
///
/// # TODO
/// Implement an LMSR or constant-product pricing function.
pub fn calculate_purchase_cost(
    _shares_desired: u64,
    _outcome_index: u8,
    _reserves: &[u64],
) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Calculates the proceeds from selling a given number of outcome shares.
///
/// # Arguments
/// * `shares_sold` — the number of outcome tokens the user sells.
/// * `outcome_index` — which outcome is being sold.
/// * `reserves` — current reserve balances for all outcomes.
///
/// # Returns
/// The proceeds in quote currency.
///
/// # TODO
/// Implement the inverse of `calculate_purchase_cost`.
pub fn calculate_sale_proceeds(
    _shares_sold: u64,
    _outcome_index: u8,
    _reserves: &[u64],
) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Returns the current price of a single outcome token in quote currency.
///
/// # TODO
/// Derive marginal price from the pricing function.
pub fn spot_price(_outcome_index: u8, _reserves: &[u64]) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Checks whether a trade preserves the market's invariant.
///
/// # TODO
/// Validate that post-trade reserves satisfy the AMM invariant.
pub fn check_invariant(_reserves: &[u64]) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
