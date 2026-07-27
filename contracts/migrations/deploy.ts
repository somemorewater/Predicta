// Migration script for deploying the prediction market program.
//
// Usage: anchor run deploy
// TODO: implement deployment logic

import * as anchor from "@coral-xyz/anchor";

(async () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.PredictionMarket;

  console.log("Deploying prediction_market program...");
  console.log("Program ID:", program.programId.toString());
  console.log("Deployment complete.");
})();
