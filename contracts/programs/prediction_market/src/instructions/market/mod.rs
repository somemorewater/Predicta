//! Market lifecycle instructions.
//!
//! Handles creation, pausing, and metadata updates for prediction markets.
//! No business logic is implemented yet.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Creates a new prediction market.
///
/// # TODO
/// - Validate inputs against constants (title length, duration, etc.)
/// - Derive and initialise the Market account via its PDA.
/// - Initialise associated vaults for each outcome.
/// - Emit a `MarketCreated` event.
pub fn create_market() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Updates the metadata of an existing market (authority only).
///
/// # TODO
/// - Verify the market is still in an active state.
/// - Perform authority checks.
pub fn update_market_metadata() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Pauses or unpauses trading on a market.
///
/// # TODO
/// - Toggle the market's paused flag.
/// - Emit an event.
pub fn toggle_pause() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Closes a market after settlement is complete.
///
/// # TODO
/// - Verify the market is in a settled state.
/// - Close vaults and reclaim rent.
pub fn close_market() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
