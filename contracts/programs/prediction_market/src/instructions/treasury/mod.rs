//! Treasury instructions — fee collection and vault administration.
//!
//! Handles protocol fee accumulation and disbursement.
//! No business logic is implemented yet.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Collects accumulated fees from a market's treasury.
///
/// # TODO
/// - Verify the caller is authorised (protocol admin or treasury manager).
/// - Calculate the available fee balance.
/// - Transfer fees from the treasury vault to the admin's wallet.
/// - Emit `FeesCollected`.
pub fn collect_fees() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Deposits additional funds into the treasury.
///
/// # TODO
/// - Accept SPL tokens or SOL and credit the treasury balance.
pub fn deposit_treasury() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Withdraws specific funds from the treasury (admin only).
///
/// # TODO
/// - Verify the caller is the protocol admin.
/// - Transfer the requested amount to a destination wallet.
pub fn withdraw_treasury() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
