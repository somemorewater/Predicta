//! Comprehensive error codes for the prediction market protocol.
//!
//! Errors are grouped by category to simplify debugging and provide
//! clear, user-friendly messages for every failure mode.

use anchor_lang::prelude::*;

/// Errors emitted by the prediction market program.
#[error_code]
pub enum PredictionMarketError {
    // -----------------------------------------------------------------------
    // Validation errors
    // -----------------------------------------------------------------------
    #[msg("The provided title exceeds the maximum allowed length")]
    TitleTooLong,
    #[msg("The provided description exceeds the maximum allowed length")]
    DescriptionTooLong,
    #[msg("The number of outcomes exceeds the maximum allowed")]
    TooManyOutcomes,
    #[msg("The number of outcomes is below the minimum required")]
    TooFewOutcomes,
    #[msg("Market end time must be in the future")]
    InvalidEndTime,
    #[msg("Market duration is below the minimum allowed")]
    MarketDurationTooShort,
    #[msg("Market duration exceeds the maximum allowed")]
    MarketDurationTooLong,
    #[msg("The outcome index provided is out of range")]
    InvalidOutcomeIndex,
    #[msg("The provided URI is invalid or malformed")]
    InvalidUri,
    #[msg("The provided decimal value exceeds allowed precision")]
    PrecisionOverflow,

    // -----------------------------------------------------------------------
    // Authorization errors
    // -----------------------------------------------------------------------
    #[msg("The signer is not authorised to perform this action")]
    Unauthorized,
    #[msg("The provided authority does not match the stored authority")]
    InvalidAuthority,
    #[msg("The signer does not match the market creator")]
    NotMarketCreator,
    #[msg("The signer does not match the protocol admin")]
    NotProtocolAdmin,
    #[msg("The provided PDA does not match the expected derivation")]
    PdaMismatch,

    // -----------------------------------------------------------------------
    // Market lifecycle errors
    // -----------------------------------------------------------------------
    #[msg("Market is not in an active state")]
    MarketNotActive,
    #[msg("Market is already resolved")]
    MarketAlreadyResolved,
    #[msg("Market has not yet ended")]
    MarketNotYetEnded,
    #[msg("Market is not in a resolvable state")]
    MarketNotResolvable,
    #[msg("Market has already been closed")]
    MarketAlreadyClosed,
    #[msg("Market is in a settled state and cannot be modified")]
    MarketAlreadySettled,
    #[msg("Market is not accepting trades at this time")]
    MarketNotAcceptingTrades,
    #[msg("Market has expired and cannot be traded")]
    MarketExpired,

    // -----------------------------------------------------------------------
    // Trading errors
    // -----------------------------------------------------------------------
    #[msg("Insufficient funds to complete the purchase")]
    InsufficientFunds,
    #[msg("The computed share amount is zero — increase the input amount")]
    ZeroSharesOutput,
    #[msg("The slippage tolerance has been exceeded")]
    SlippageExceeded,
    #[msg("Trading is currently paused")]
    TradingPaused,
    #[msg("Position exceeds the maximum allowed size")]
    PositionTooLarge,
    #[msg("Minimum purchase amount not met")]
    MinimumPurchaseNotMet,

    // -----------------------------------------------------------------------
    // Settlement errors
    // -----------------------------------------------------------------------
    #[msg("Settlement oracle data is invalid or missing")]
    InvalidOracleData,
    #[msg("Settlement has already been processed")]
    AlreadySettled,
    #[msg("No rewards available to claim")]
    NoRewardsToClaim,
    #[msg("Claim period has expired")]
    ClaimPeriodExpired,
    #[msg("Outcome weights do not sum to a valid distribution")]
    InvalidOutcomeWeights,

    // -----------------------------------------------------------------------
    // Liquidity errors
    // -----------------------------------------------------------------------
    #[msg("Insufficient liquidity in the pool")]
    InsufficientLiquidity,
    #[msg("Minimum liquidity requirement not met")]
    MinimumLiquidityNotMet,
    #[msg("Liquidity removal would violate pool constraints")]
    LiquidityRemovalViolation,
    #[msg("Liquidity pool is inactive")]
    LiquidityPoolInactive,
    #[msg("Liquidity already initialised for this market")]
    LiquidityAlreadyInitialized,
    #[msg("Withdraw amount exceeds available LP tokens")]
    InsufficientLpTokens,

    // -----------------------------------------------------------------------
    // Treasury errors
    // -----------------------------------------------------------------------
    #[msg("Treasury vault is not initialised")]
    TreasuryNotInitialized,
    #[msg("No fees available to collect")]
    NoFeesToCollect,
    #[msg("Fee withdrawal would exceed the accumulated balance")]
    FeeWithdrawalOverflow,
    #[msg("Treasury operation is not permitted at this time")]
    TreasuryOperationNotPermitted,

    // -----------------------------------------------------------------------
    // Math errors
    // -----------------------------------------------------------------------
    #[msg("Arithmetic operation resulted in an overflow")]
    ArithmeticOverflow,
    #[msg("Arithmetic operation resulted in an underflow")]
    ArithmeticUnderflow,
    #[msg("Division by zero attempted")]
    DivisionByZero,
    #[msg("Multiplication overflow occurred during fee calculation")]
    FeeCalculationOverflow,
    #[msg("Invalid price input: must be greater than zero")]
    InvalidPrice,
    #[msg("Invalid invariant: constant product would be violated")]
    InvariantViolation,

    // -----------------------------------------------------------------------
    // Account validation errors
    // -----------------------------------------------------------------------
    #[msg("Account is already initialised")]
    AlreadyInitialized,
    #[msg("Account is not yet initialised")]
    NotInitialized,
    #[msg("Account data deserialisation failed")]
    AccountDeserializationFailed,
    #[msg("Account discriminator does not match the expected value")]
    InvalidAccountDiscriminator,
    #[msg("Account ownership is invalid")]
    InvalidAccountOwner,
    #[msg("Provided account is of the wrong type")]
    WrongAccountType,
    #[msg("Account is frozen and cannot be modified")]
    AccountFrozen,
    #[msg("Rent-exempt balance not met")]
    RentExemptNotMet,

    // -----------------------------------------------------------------------
    // Unsupported operations
    // -----------------------------------------------------------------------
    #[msg("This operation is not yet implemented")]
    NotImplemented,
    #[msg("This feature is not supported in the current protocol version")]
    UnsupportedFeature,
    #[msg("The operation is disabled by the protocol admin")]
    OperationDisabled,
}
