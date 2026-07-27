//! Protocol-wide constants used across the prediction market program.
//!
//! All magic numbers are centralised here to ensure consistency and
//! simplify future parameter adjustments.

/// Current protocol version.
pub const PROTOCOL_VERSION: u8 = 1;

// ---------------------------------------------------------------------------
// Sizing limits
// ---------------------------------------------------------------------------

/// Maximum length of a market title in bytes.
pub const MAX_TITLE_LENGTH: usize = 64;

/// Maximum length of a market description in bytes.
pub const MAX_DESCRIPTION_LENGTH: usize = 512;

/// Maximum number of outcomes a single market can support.
pub const MAX_OUTCOMES: u8 = 8;

/// Maximum number of active markets per authority.
pub const MAX_MARKETS_PER_AUTHORITY: u8 = 32;

// ---------------------------------------------------------------------------
// Fee parameters
// ---------------------------------------------------------------------------

/// Denominator used for basis-point fee calculations (10_000 = 100%).
pub const FEE_DENOMINATOR: u64 = 10_000;

/// Maximum protocol fee in basis points (500 = 5%).
pub const MAX_PROTOCOL_FEE_BPS: u64 = 500;

/// Maximum creator fee in basis points (500 = 5%).
pub const MAX_CREATOR_FEE_BPS: u64 = 500;

/// Default protocol fee in basis points (100 = 1%).
pub const DEFAULT_PROTOCOL_FEE_BPS: u64 = 100;

/// Basis points constant representing 100 % (10_000 bps).
pub const BASIS_POINTS_100_PERCENT: u64 = 10_000;

// ---------------------------------------------------------------------------
// Timing constraints
// ---------------------------------------------------------------------------

/// Minimum duration in seconds that a market must remain open for trading.
pub const MIN_MARKET_DURATION_SECONDS: i64 = 60; // 1 minute

/// Maximum duration in seconds a market can stay open.
pub const MAX_MARKET_DURATION_SECONDS: i64 = 31_536_000; // 1 year

/// Grace period in seconds before a resolved market can be closed.
pub const SETTLEMENT_GRACE_PERIOD_SECONDS: i64 = 86_400; // 1 day

// ---------------------------------------------------------------------------
// PDA seed prefixes
// ---------------------------------------------------------------------------

/// Seed prefix for the protocol config PDA.
pub const SEED_PREFIX_PROTOCOL: &[u8] = b"protocol";

/// Seed prefix for a market PDA.
pub const SEED_PREFIX_MARKET: &[u8] = b"market";

/// Seed prefix for a treasury PDA.
pub const SEED_PREFIX_TREASURY: &[u8] = b"treasury";

/// Seed prefix for a vault PDA.
pub const SEED_PREFIX_VAULT: &[u8] = b"vault";

/// Seed prefix for a position / user holdings PDA.
pub const SEED_PREFIX_POSITION: &[u8] = b"position";

/// Seed prefix for a liquidity-provider PDA.
pub const SEED_PREFIX_LIQUIDITY: &[u8] = b"liquidity";

/// Seed prefix for a user profile PDA.
pub const SEED_PREFIX_PROFILE: &[u8] = b"profile";

/// Seed prefix for a config extension PDA.
pub const SEED_PREFIX_CONFIG: &[u8] = b"config";

/// Seed prefix for a market escrow PDA.
pub const SEED_PREFIX_ESCROW: &[u8] = b"escrow";

// ---------------------------------------------------------------------------
// Default limits
// ---------------------------------------------------------------------------

/// Default minimum liquidity required to initialise a market pool.
pub const DEFAULT_MIN_LIQUIDITY: u64 = 1_000_000; // 0.001 SOL (1M lamports)

/// Default minimum position size in outcome tokens.
pub const DEFAULT_MIN_POSITION_SIZE: u64 = 1_000;

/// Maximum number of outcome tokens that can be minted per market.
pub const MAX_OUTCOME_TOKENS_PER_MARKET: u64 = 1_000_000_000_000;
