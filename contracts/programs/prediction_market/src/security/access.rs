//! Access-control helpers.
//!
//! Functions for verifying signers, authorities, and ownership
//! relationships before allowing state mutations.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;

/// Verifies that the signer matches the expected authority.
///
/// # TODO
/// Compare `signer.key()` against `expected_authority`.
pub fn assert_authority(_signer: &Signer, _expected_authority: &Pubkey) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Verifies the signer owns a given account.
///
/// # TODO
/// Check `account.owner == signer.key()`.
pub fn assert_owner(_signer: &Signer, _account: &AccountInfo) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Verifies that the signer is the protocol admin stored in `ProtocolConfig`.
///
/// # TODO
/// Load the protocol config and compare the admin field.
pub fn assert_protocol_admin(_signer: &Signer, _protocol_config: &AccountInfo) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Verifies that the signer is the creator of a given market.
///
/// # TODO
/// Load the market account and compare the creator field.
pub fn assert_market_creator(_signer: &Signer, _market: &AccountInfo) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
