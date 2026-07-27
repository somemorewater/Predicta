//! Input validation helpers.
//!
//! Functions for checking that user-supplied parameters conform to
//! protocol limits before any state mutations occur.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Validates that a market title does not exceed `MAX_TITLE_LENGTH`.
///
/// # TODO
/// Check byte length of the title string.
pub fn validate_title(_title: &str) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Validates that a market description does not exceed `MAX_DESCRIPTION_LENGTH`.
///
/// # TODO
/// Check byte length of the description string.
pub fn validate_description(_description: &str) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Validates that the number of outcomes is within `[2, MAX_OUTCOMES]`.
///
/// # TODO
/// Bounds check on outcome count.
pub fn validate_outcome_count(_count: u8) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Validates that the market end time is in the future and within bounds.
///
/// # TODO
/// Compare `end_time` against current clock timestamp and protocol limits.
pub fn validate_market_duration(_end_time: i64, _now: i64) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Validates a fee rate is within protocol limits.
///
/// # TODO
/// Delegate to `math::fees::validate_fee_rate`.
pub fn validate_fee_rate(_fee_bps: u64) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
