'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/store';
import { useTokenRefresh } from '@/lib/useTokenRefresh';

function TokenRefreshWrapper() {
  useTokenRefresh()
  return null
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <TokenRefreshWrapper />
        {children}
      </PersistGate>
    </Provider>
  )
}