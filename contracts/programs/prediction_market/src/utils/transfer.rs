//! Token transfer helpers.
//!
//! Provides safe wrappers around SPL Token and SPL Associated Token
//! Account operations, handling both native SOL and SPL token transfers.

use crate::errors::PredictionMarketError;
use anchor_lang::prelude::*;
use anchor_spl::token::Token;

/// Transfers SPL tokens from source to destination.
///
/// # TODO
/// Use `anchor_spl::token::transfer` with CPI.
pub fn spl_transfer<'a>(
    _token_program: &Program<'a, Token>,
    _source: &AccountInfo<'a>,
    _destination: &AccountInfo<'a>,
    _authority: &AccountInfo<'a>,
    _amount: u64,
) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Transfers native SOL from source to destination.
///
/// # TODO
/// Use `solana_program::system_instruction::transfer`.
pub fn sol_transfer<'a>(
    _system_program: &Program<'a, System>,
    _source: &AccountInfo<'a>,
    _destination: &AccountInfo<'a>,
    _amount: u64,
) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Mints SPL tokens to a destination account.
///
/// # TODO
/// Use `anchor_spl::token::mint_to` with CPI.
pub fn mint_tokens<'a>(
    _token_program: &Program<'a, Token>,
    _mint: &AccountInfo<'a>,
    _destination: &AccountInfo<'a>,
    _authority: &AccountInfo<'a>,
    _amount: u64,
) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}

/// Burns SPL tokens from a source account.
///
/// # TODO
/// Use `anchor_spl::token::burn` with CPI.
pub fn burn_tokens<'a>(
    _token_program: &Program<'a, Token>,
    _mint: &AccountInfo<'a>,
    _source: &AccountInfo<'a>,
    _authority: &AccountInfo<'a>,
    _amount: u64,
) -> Result<()> {
    Err(PredictionMarketError::NotImplemented.into())
}
