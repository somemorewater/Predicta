//! Account state definitions for the prediction market protocol.
//!
//! Each struct represents an on-chain account that stores protocol state.
//! Fields are intentionally left as placeholders — they will be populated
//! with concrete types and constraints in a follow-up prompt.

use anchor_lang::prelude::*;

/// Global protocol configuration account.
///
/// Stores admin authority, fee parameters, and feature flags.
/// There is exactly one instance of this account, derived via `PROTOCOL_SEED`.
#[account]
pub struct ProtocolConfig {}

/// A prediction market instance.
///
/// Contains metadata, outcome definitions, timing parameters, and
/// lifecycle state (Created, Active, Resolved, Settled).
#[account]
pub struct Market {}

/// A user's holdings for a specific market outcome.
///
/// Tracks the number of outcome tokens owned and the realised cost basis.
#[account]
pub struct Position {}

/// A liquidity pool associated with a market.
///
/// Holds the AMM state — token reserves, LP token mint, and fee metrics.
#[account]
pub struct LiquidityPool {}

/// Protocol treasury account.
///
/// Accumulates protocol fees collected across all markets.
#[account]
pub struct Treasury {}

/// A user profile aggregating protocol-wide activity.
///
/// Optional — used for volume tracking, whitelisting, or reputation.
#[account]
pub struct UserProfile {}
