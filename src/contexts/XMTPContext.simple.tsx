import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Client, type Signer } from '@xmtp/browser-sdk';
import { notifications } from '@mantine/notifications';

interface XMTPContextValue {
  client: Client | null;
  loading: boolean;
  error: string | null;
  initializeClient: (signer: Signer) => Promise<void>;
  disconnect: () => void;
}

const XMTPContext = createContext<XMTPContextValue | undefined>(undefined);

export const useXMTP = () => {
  const context = useContext(XMTPContext);
  if (!context) {
    throw new Error('useXMTP must be used within an XMTPProvider');
  }
  return context;
};

interface XMTPProviderProps {
  children: ReactNode;
}

export const XMTPProvider: React.FC<XMTPProviderProps> = ({ children }) => {
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initializeClient = useCallback(async (signer: Signer) => {
    setLoading(true);
    setError(null);

    try {
      console.log('Initializing XMTP client...');

      const newClient = await Client.create(signer, {
        env: 'dev', // Use dev environment for testing
      });

      setClient(newClient);
      notifications.show({
        title: 'Success',
        message: 'XMTP client initialized successfully!',
        color: 'green',
      });

      console.log('XMTP client initialized:', newClient);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to initialize XMTP client';
      setError(errorMessage);
      notifications.show({
        title: 'Error',
        message: errorMessage,
        color: 'red',
      });
      console.error('Failed to initialize XMTP client:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setClient(null);
    setError(null);
    notifications.show({
      title: 'Disconnected',
      message: 'XMTP client disconnected',
      color: 'blue',
    });
  }, []);

  const value: XMTPContextValue = {
    client,
    loading,
    error,
    initializeClient,
    disconnect,
  };

  return (
    <XMTPContext.Provider value={value}>
      {children}
    </XMTPContext.Provider>
  );
};
