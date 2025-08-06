import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Client, type Signer } from '@xmtp/browser-sdk';
import { ReactionCodec } from '@xmtp/content-type-reaction';
import { ReplyCodec } from '@xmtp/content-type-reply';
import { ReadReceiptCodec } from '@xmtp/content-type-read-receipt';
import { RemoteAttachmentCodec } from '@xmtp/content-type-remote-attachment';
import { TransactionReferenceCodec } from '@xmtp/content-type-transaction-reference';
import { WalletSendCallsCodec } from '@xmtp/content-type-wallet-send-calls';
import { notifications } from '@mantine/notifications';
import type { ContentTypes } from '@/types';

interface XMTPContextValue {
  client: Client<ContentTypes> | null;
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
  const [client, setClient] = useState<Client<ContentTypes> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initializeClient = useCallback(async (signer: Signer) => {
    setLoading(true);
    setError(null);

    try {
      const newClient = await Client.create(signer, {
        env: 'dev', // 使用 dev 环境进行测试
        codecs: [
          new ReactionCodec(),
          new ReplyCodec(),
          new ReadReceiptCodec(),
          new RemoteAttachmentCodec(),
          new TransactionReferenceCodec(),
          new WalletSendCallsCodec(),
        ],
      });

      setClient(newClient);
      notifications.show({
        title: 'Success',
        message: 'XMTP client initialized successfully!',
        color: 'green',
      });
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
