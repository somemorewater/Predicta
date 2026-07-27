//! Security utilities for the prediction market protocol.
//!
//! Provides reusable checks for authority verification, PDA validation,
//! and invariant enforcement. These functions are designed to be called
//! early in every instruction handler to enforce access control and
//! data integrity.

pub mod access;
pub mod checks;
