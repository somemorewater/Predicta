//! Administration instructions.
//!
//! Handles protocol-level configuration, upgrades, and governance.
//! No business logic is implemented yet.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Initialises the protocol configuration account.
///
/// This must be called exactly once after program deployment.
///
/// # TODO
/// - Derive and initialise the `ProtocolConfig` PDA.
/// - Set the initial admin authority.
/// - Configure default fee parameters.
pub fn initialize() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Updates protocol configuration parameters.
///
/// Only the protocol admin may call this.
///
/// # TODO
/// - Verify the caller matches the stored admin authority.
/// - Apply the requested parameter changes.
/// - Emit `ConfigUpdated`.
pub fn update_config() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Transfers the admin authority to a new pubkey.
///
/// # TODO
/// - Verify the caller is the current admin.
/// - Update the admin field on `ProtocolConfig`.
pub fn transfer_admin() -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
