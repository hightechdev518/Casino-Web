import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Provider as ReduxProvider } from 'react-redux';
import { DAppProvider, BSCTestnet } from '@usedapp/core';
import { providers } from 'ethers';
import App from './App';
import { store } from './redux/store';
import { SettingsProvider } from './contexts/SettingsContext';
import { AuthProvider } from './contexts/JWTContext';

const readOnlyProvider = new providers.StaticJsonRpcProvider(BSCTestnet.rpcUrl, {
  chainId: BSCTestnet.chainId,
  name: 'bnbt',
});

function TestProviders({ children }) {
  return (
    <AuthProvider>
      <HelmetProvider>
        <ReduxProvider store={store}>
          <SettingsProvider>
            <BrowserRouter>
              <DAppProvider
                config={{
                  readOnlyChainId: BSCTestnet.chainId,
                  readOnlyUrls: { [BSCTestnet.chainId]: readOnlyProvider },
                }}
              >
                {children}
              </DAppProvider>
            </BrowserRouter>
          </SettingsProvider>
        </ReduxProvider>
      </HelmetProvider>
    </AuthProvider>
  );
}

test('renders shell with wallet action', async () => {
  render(
    <TestProviders>
      <App />
    </TestProviders>
  );

  expect(await screen.findByText('Connect Wallet')).toBeInTheDocument();
});
