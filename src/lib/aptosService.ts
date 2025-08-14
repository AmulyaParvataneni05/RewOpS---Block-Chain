import { AptosClient, AptosAccount } from "aptos";

const NODE_URL = "https://fullnode.testnet.aptoslabs.com/v1"; // Change if mainnet
const client = new AptosClient(NODE_URL);

// Your deployed contract account
const MODULE_ADDRESS = "0xYOUR_MODULE_ADDRESS"; // Replace with actual
const MODULE_NAME = "user_registry";

export async function registerProfile(
  account: AptosAccount,
  name: string,
  github: string,
  email: string,
  website: string,
  bio: string
) {
  const payload = {
    type: "entry_function_payload",
    function: `${MODULE_ADDRESS}::${MODULE_NAME}::register`,
    type_arguments: [],
    arguments: [name, github, email, website, bio],
  };

  const txnRequest = await client.generateTransaction(account.address(), payload);
  const signedTxn = await client.signTransaction(account, txnRequest);
  const res = await client.submitTransaction(signedTxn);
  await client.waitForTransaction(res.hash);
  return res.hash;
}

export async function getProfile(address: string) {
  try {
    const resource = await client.getAccountResource(
      address,
      `${MODULE_ADDRESS}::${MODULE_NAME}::Profile`
    );
    return resource.data;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return null;
  }
}
