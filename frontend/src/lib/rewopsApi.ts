import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";
import { PetraWallet } from "petra-plugin-wallet-adapter";

const NODE_URL = "https://fullnode.testnet.aptoslabs.com/v1";

// Aptos SDK config
const config = new AptosConfig({
  network: Network.CUSTOM,
  fullnode: NODE_URL,
});
const client = new Aptos(config);

// Move contract details
export const MODULE_ADDRESS = "0x5662bac14f60068fd1d7edf1a455badea57e32e0c63b9c8484d25fdf62b56b53";
export const MODULE_NAME = "user_registry";

// Wallet instance
export const wallet = new PetraWallet();

// Register profile function
export async function registerProfile(
  name: string,
  github: string,
  email: string,
  website: string,
  bio: string
): Promise<string> {
  const account = await wallet.account();
  if (!account) throw new Error("Wallet not connected");

  const payload = {
    type: "entry_function_payload",
    function: `${MODULE_ADDRESS}::${MODULE_NAME}::register`,
    type_arguments: [],
    arguments: [name, github, email, website, bio],
  };

  // Petra will show popup here for approval
  const tx = await wallet.signAndSubmitTransaction(payload);

  // Wait for confirmation
  await client.waitForTransaction({ transactionHash: tx.hash });
  return tx.hash;
}
