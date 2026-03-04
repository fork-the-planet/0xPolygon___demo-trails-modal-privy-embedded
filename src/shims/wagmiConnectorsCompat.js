import {
  baseAccount,
  coinbaseWallet,
  injected,
  metaMask,
  mock,
  porto,
  safe,
  version,
  walletConnect
} from '@wagmi/connectors';

export {
  baseAccount,
  coinbaseWallet,
  injected,
  metaMask,
  mock,
  porto,
  safe,
  version,
  walletConnect
};

// Trails currently imports a `gemini` connector that was removed in wagmi v3.
// Map it to the generic injected connector to preserve compatibility.
export const gemini = injected;
