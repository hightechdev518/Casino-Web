import PropTypes from 'prop-types';
import { DAppProvider, BSCTestnet } from '@usedapp/core';
import { providers } from 'ethers';

// JsonRpcProvider + auto network detection often throws NETWORK_ERROR in the browser
// (RPC blocked, flaky endpoint, or CORS). StaticJsonRpcProvider uses a fixed chain and
// skips eth_chainId detection, which matches @usedapp/core read-only mode.
const bscTestnetNetwork = {
  chainId: BSCTestnet.chainId,
  name: 'bnbt',
};

const readOnlyProvider = new providers.StaticJsonRpcProvider(
  BSCTestnet.rpcUrl,
  bscTestnetNetwork
);

const config = {
  readOnlyChainId: BSCTestnet.chainId,
  readOnlyUrls: {
    [BSCTestnet.chainId]: readOnlyProvider,
  },
};

DAppProviderInner.propTypes = {
  children: PropTypes.node,
};

export default function DAppProviderInner({ children }) {
  return <DAppProvider config={config}>{children}</DAppProvider>;
}
