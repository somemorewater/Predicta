//! Centralised PDA seed definitions.
//!
//! Every Program-Derived Address in the protocol uses a seed defined here.
//! No instruction handler should hardcode a seed string — always reference
//! the constants in this module (or the re-exported constants in
//! `constants.rs` that also serve as seeds).
//!
//! # Conventions
//! - Seeds use static byte strings (`b"..."`).
//! - Multi-seed PDAs compose a static prefix with one or more dynamic keys.

use anchor_lang::prelude::*;

/// Protocol config seed: `[b"protocol"]`
pub const PROTOCOL_SEED: &[u8] = b"protocol";

/// Market account seed: `[b"market", creator.as_ref(), market_id.as_ref()]`
pub const MARKET_SEED: &[u8] = b"market";

/// Treasury account seed: `[b"treasury", market.as_ref()]`
pub const TREASURY_SEED: &[u8] = b"treasury";

/// Vault token account seed: `[b"vault", market.as_ref(), outcome_index.as_ref()]`
pub const VAULT_SEED: &[u8] = b"vault";

/// User position seed: `[b"position", market.as_ref(), owner.as_ref(), outcome_index.as_ref()]`
pub const POSITION_SEED: &[u8] = b"position";

/// Liquidity-provider account seed: `[b"liquidity", market.as_ref(), provider.as_ref()]`
pub const LIQUIDITY_SEED: &[u8] = b"liquidity";

/// User profile seed: `[b"profile", owner.as_ref()]`
pub const PROFILE_SEED: &[u8] = b"profile";

/// Config extension seed: `[b"config"]`
pub const CONFIG_SEED: &[u8] = b"config";

/// Market escrow token account seed: `[b"escrow", market.as_ref()]`
pub const ESCROW_SEED: &[u8] = b"escrow";

/// Returns the canonical PDA for the protocol config account.
pub fn protocol_config_pda(program_id: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(&[PROTOCOL_SEED], program_id)
}

/// Returns the canonical PDA for a market account.
pub fn market_pda(program_id: &Pubkey, creator: &Pubkey, market_id: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(
        &[MARKET_SEED, creator.as_ref(), market_id.as_ref()],
        program_id,
    )
}

/// Returns the canonical PDA for a treasury account.
pub fn treasury_pda(program_id: &Pubkey, market: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(&[TREASURY_SEED, market.as_ref()], program_id)
}

/// Returns the canonical PDA for an outcome vault.
pub fn vault_pda(program_id: &Pubkey, market: &Pubkey, outcome_index: u8) -> (Pubkey, u8) {
    Pubkey::find_program_address(
        &[VAULT_SEED, market.as_ref(), &[outcome_index]],
        program_id,
    )
}

/// Returns the canonical PDA for a user position.
pub fn position_pda(
    program_id: &Pubkey,
    market: &Pubkey,
    owner: &Pubkey,
    outcome_index: u8,
) -> (Pubkey, u8) {
    Pubkey::find_program_address(
        &[POSITION_SEED, market.as_ref(), owner.as_ref(), &[outcome_index]],
        program_id,
    )
}

/// Returns the canonical PDA for a liquidity-provider account.
pub fn liquidity_pda(program_id: &Pubkey, market: &Pubkey, provider: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(
        &[LIQUIDITY_SEED, market.as_ref(), provider.as_ref()],
        program_id,
    )
}

/// Returns the canonical PDA for a user profile.
pub fn profile_pda(program_id: &Pubkey, owner: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(&[PROFILE_SEED, owner.as_ref()], program_id)
}

/// Returns the canonical PDA for the config extension.
pub fn config_pda(program_id: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(&[CONFIG_SEED], program_id)
}

/// Returns the canonical PDA for a market escrow token account.
pub fn escrow_pda(program_id: &Pubkey, market: &Pubkey) -> (Pubkey, u8) {
    Pubkey::find_program_address(&[ESCROW_SEED, market.as_ref()], program_id)
}
