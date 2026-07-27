//! General-purpose helper functions.
//!
//! Assorted utilities that don't fit neatly into the other submodules
//! but are reused across multiple instruction handlers.

use anchor_lang::prelude::*;

/// Derives a unique market ID from the creator and a seed.
///
/// # TODO
/// Hash creator + seed to produce a deterministic market identifier.
pub fn derive_market_id(_creator: &Pubkey, _seed: &[u8]) -> Pubkey {
    Pubkey::default() // placeholder
}

/// Converts a string to a fixed-size byte array, truncating or padding as needed.
///
/// # TODO
/// Implement truncation/padding logic.
pub fn string_to_fixed_bytes<const N: usize>(_s: &str) -> [u8; N] {
    [0u8; N] // placeholder
}

/// Checks whether a given pubkey is the system program ID.
pub fn is_system_program(key: &Pubkey) -> bool {
    *key == anchor_lang::system_program::ID
}

/// Checks whether a given pubkey is the SPL Token program ID.
pub fn is_token_program(key: &Pubkey) -> bool {
    *key == anchor_spl::token::ID
}
