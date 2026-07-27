//! Reusable utility functions for the prediction market protocol.
//!
//! Provides helpers for validation, token transfers, clock access,
//! and general-purpose operations. These utilities are stateless and
//! intended to be called from instruction handlers.

pub mod clock;
pub mod helpers;
pub mod transfer;
pub mod validation;
