//! Clock and timestamp utilities.
//!
//! Provides safe accessors for the Solana clock sysvar and helper
//! functions for time-based checks (deadlines, durations, etc.).

use anchor_lang::prelude::*;
use anchor_lang::solana_program::clock::Clock;

/// Returns the current Unix timestamp from the Clock sysvar.
///
/// # TODO
/// Read `Clock::get()` and extract `unix_timestamp`.
pub fn current_timestamp() -> Result<i64> {
    let clock = Clock::get()?;
    Ok(clock.unix_timestamp)
}

/// Returns `true` if `timestamp` is in the future relative to `now`.
///
/// # TODO
/// Simple comparison — used for market end-time checks.
pub fn is_future(_timestamp: i64, _now: i64) -> bool {
    true // placeholder
}

/// Returns `true` if `timestamp` is in the past relative to `now`.
///
/// # TODO
/// Simple comparison — used to check if a market has ended.
pub fn is_past(_timestamp: i64, _now: i64) -> bool {
    true // placeholder
}

/// Returns the remaining duration in seconds until `end_time`.
///
/// Returns `0` if the end time has already passed.
///
/// # TODO
/// Saturating subtraction.
pub fn remaining_seconds(_end_time: i64, _now: i64) -> i64 {
    0 // placeholder
}
