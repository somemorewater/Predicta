//! Fee calculation utilities.
//!
//! Provides helper functions for computing protocol and creator fees
//! using basis-point arithmetic. All fee math is checked against
//! overflows and uses the `FEE_DENOMINATOR` constant (10 000 bps).

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Computes the fee amount for a given principal and fee rate.
///
/// `fee = principal * fee_bps / FEE_DENOMINATOR`
///
/// # Errors
/// Returns `FeeCalculationOverflow` if multiplication overflows.
///
/// # TODO
/// Implement checked basis-point multiplication.
pub fn calculate_fee(_principal: u64, _fee_bps: u64) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Computes the amount after deducting a fee.
///
/// `net_amount = principal - calculate_fee(principal, fee_bps)`
///
/// # TODO
/// Combine `calculate_fee` with checked subtraction.
pub fn apply_fee(_principal: u64, _fee_bps: u64) -> Result<u64> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Splits a gross amount into protocol fee, creator fee, and net amount.
///
/// # TODO
/// Return `(protocol_fee, creator_fee, net_amount)`.
pub fn split_fees(
    _gross: u64,
    _protocol_fee_bps: u64,
    _creator_fee_bps: u64,
) -> Result<(u64, u64, u64)> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Validates that a fee rate does not exceed the protocol maximum.
///
/// # TODO
/// Compare against `MAX_PROTOCOL_FEE_BPS` / `MAX_CREATOR_FEE_BPS`.
pub fn validate_fee_rate(_fee_bps: u64, _max_bps: u64) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
