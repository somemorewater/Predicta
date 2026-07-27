//! # Prediction Market Protocol
//!
//! A production-grade Solana prediction market protocol built with Anchor.
//! This program enables decentralized outcome prediction markets with
//! automated market making, liquidity provision, and trustless settlement.

use anchor_lang::prelude::*;

pub mod constants;
pub mod errors;
pub mod events;
pub mod seeds;
pub mod state;

pub mod instructions;
pub mod math;
pub mod security;
pub mod utils;

declare_id!("F6RH4L6q6HyfJGbMfCVpckJ6T5CE1KqLxMBRj8gGKXPB");

/// Entrypoint placeholder — instructions will be dispatched via Anchor's
/// `#[program]` macro once instruction handlers are implemented in a future prompt.
#[program]
pub mod prediction_market {

    use super::*;

    /// Placeholder: market creation instruction.
    pub fn create_market(_ctx: Context<CreateMarket>) -> Result<()> {
        instructions::market::create_market()
    }

    /// Placeholder: market resolution instruction.
    pub fn resolve_market(_ctx: Context<ResolveMarket>) -> Result<()> {
        instructions::settlement::resolve_market()
    }

    /// Placeholder: purchase outcome shares.
    pub fn buy_shares(_ctx: Context<BuyShares>) -> Result<()> {
        instructions::trading::buy_shares()
    }

    /// Placeholder: sell outcome shares.
    pub fn sell_shares(_ctx: Context<SellShares>) -> Result<()> {
        instructions::trading::sell_shares()
    }

    /// Placeholder: add liquidity to a market pool.
    pub fn add_liquidity(_ctx: Context<AddLiquidity>) -> Result<()> {
        instructions::liquidity::add_liquidity()
    }

    /// Placeholder: remove liquidity from a market pool.
    pub fn remove_liquidity(_ctx: Context<RemoveLiquidity>) -> Result<()> {
        instructions::liquidity::remove_liquidity()
    }

    /// Placeholder: claim settlement rewards.
    pub fn claim_rewards(_ctx: Context<ClaimRewards>) -> Result<()> {
        instructions::settlement::claim_rewards()
    }

    /// Placeholder: collect accumulated fees.
    pub fn collect_fees(_ctx: Context<CollectFees>) -> Result<()> {
        instructions::treasury::collect_fees()
    }

    /// Placeholder: update protocol configuration.
    pub fn update_config(_ctx: Context<UpdateConfig>) -> Result<()> {
        instructions::admin::update_config()
    }

    /// Placeholder: initialize protocol configuration.
    pub fn initialize(_ctx: Context<Initialize>) -> Result<()> {
        instructions::admin::initialize()
    }
}

// ---------------------------------------------------------------------------
// Context type aliases — concrete implementations will replace these in
// future prompts when account structs are finalised.
// ---------------------------------------------------------------------------

/// Placeholder context for market creation.
#[derive(Accounts)]
pub struct CreateMarket {}

/// Placeholder context for market resolution.
#[derive(Accounts)]
pub struct ResolveMarket {}

/// Placeholder context for buying shares.
#[derive(Accounts)]
pub struct BuyShares {}

/// Placeholder context for selling shares.
#[derive(Accounts)]
pub struct SellShares {}

/// Placeholder context for adding liquidity.
#[derive(Accounts)]
pub struct AddLiquidity {}

/// Placeholder context for removing liquidity.
#[derive(Accounts)]
pub struct RemoveLiquidity {}

/// Placeholder context for claiming rewards.
#[derive(Accounts)]
pub struct ClaimRewards {}

/// Placeholder context for collecting fees.
#[derive(Accounts)]
pub struct CollectFees {}

/// Placeholder context for updating config.
#[derive(Accounts)]
pub struct UpdateConfig {}

/// Placeholder context for protocol initialization.
#[derive(Accounts)]
pub struct Initialize {}
