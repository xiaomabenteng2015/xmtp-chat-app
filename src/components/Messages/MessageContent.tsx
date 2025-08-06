import React from 'react';
import { Text, Code, Group, Badge, Paper, Stack, Anchor, Button } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';
import type { ContentTypeId } from '@xmtp/content-type-primitives';
import { ContentTypeReaction, type Reaction } from '@xmtp/content-type-reaction';
import { ContentTypeReply, type Reply } from '@xmtp/content-type-reply';
import { ContentTypeReadReceipt } from '@xmtp/content-type-read-receipt';
import { ContentTypeRemoteAttachment, type RemoteAttachment } from '@xmtp/content-type-remote-attachment';
import { ContentTypeTransactionReference, type TransactionReference } from '@xmtp/content-type-transaction-reference';
import { ContentTypeWalletSendCalls, type WalletSendCallsParams } from '@xmtp/content-type-wallet-send-calls';
import type { MessageContentAlign } from '@/types';

export interface MessageContentProps {
  contentType: ContentTypeId;
  content: unknown;
  align: MessageContentAlign;
  conversationId: string;
  fallback?: string;
}

export const MessageContent: React.FC<MessageContentProps> = ({
  contentType,
  content,
  align,
  conversationId,
  fallback,
}) => {
  // Reaction content
  if (contentType.sameAs(ContentTypeReaction)) {
    const reaction = content as Reaction;
    return (
      <Group gap="xs" align="center">
        <Badge variant="light" size="lg" style={{ fontSize: '16px' }}>
          {reaction.content}
        </Badge>
        <Text size="sm" c="dimmed">
          {reaction.action === 'added' ? 'reacted' : 'removed reaction'}
        </Text>
      </Group>
    );
  }

  // Reply content
  if (contentType.sameAs(ContentTypeReply)) {
    const reply = content as Reply;
    return (
      <Stack gap="xs">
        <Text size="xs" c="dimmed">
          Replied to a message
        </Text>
        <MessageContent
          contentType={reply.contentType}
          content={reply.content}
          align={align}
          conversationId={conversationId}
        />
      </Stack>
    );
  }

  // Read receipt
  if (contentType.sameAs(ContentTypeReadReceipt)) {
    return (
      <Text size="sm" c="dimmed" fs="italic">
        Read receipt received
      </Text>
    );
  }

  // Remote attachment
  if (contentType.sameAs(ContentTypeRemoteAttachment)) {
    const attachment = content as RemoteAttachment;
    const isImage = attachment.filename?.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/i);

    return (
      <Paper p="md" withBorder style={{ maxWidth: 300 }}>
        {isImage ? (
          <img
            src={attachment.url}
            alt={attachment.filename || 'Attachment'}
            style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'cover' }}
          />
        ) : (
          <Group>
            <Text fw={500}>{attachment.filename || 'File'}</Text>
          </Group>
        )}
        <Group justify="space-between" mt="sm">
          <Text size="xs" c="dimmed">
            {/* File size info would need to be added to RemoteAttachment type */}
          </Text>
          <Anchor href={attachment.url} target="_blank">
            <Group gap="xs">
              <IconExternalLink size={14} />
              <Text size="xs">Open</Text>
            </Group>
          </Anchor>
        </Group>
      </Paper>
    );
  }

  // Transaction reference
  if (contentType.sameAs(ContentTypeTransactionReference)) {
    const transaction = content as TransactionReference;

    if (transaction.metadata) {
      return (
        <Paper p="md" withBorder style={{ maxWidth: 350 }}>
          <Stack gap="sm">
            <Group justify="space-between">
              <Text fw={500}>💸 Transaction</Text>
              <Badge variant="light">
                Chain {transaction.networkId}
              </Badge>
            </Group>

            {transaction.metadata.currency && (
              <Group justify="space-between">
                <Text size="sm" c="dimmed">Amount:</Text>
                <Text size="sm" fw={500}>
                  {(transaction.metadata.amount / Math.pow(10, transaction.metadata.decimals)).toFixed(transaction.metadata.decimals)} {transaction.metadata.currency}
                </Text>
              </Group>
            )}

            <Group justify="space-between">
              <Text size="sm" c="dimmed">Hash:</Text>
              <Text size="xs" style={{ fontFamily: 'monospace' }}>
                {transaction.reference.slice(0, 10)}...{transaction.reference.slice(-8)}
              </Text>
            </Group>

            <Anchor href={`https://etherscan.io/tx/${transaction.reference}`} target="_blank">
              <Group gap="xs" justify="center">
                <IconExternalLink size={16} />
                <Text size="sm">View on Explorer</Text>
              </Group>
            </Anchor>
          </Stack>
        </Paper>
      );
    }

    return (
      <Anchor href={`https://etherscan.io/tx/${transaction.reference}`} target="_blank">
        View transaction on explorer
      </Anchor>
    );
  }

  // Wallet send calls
  if (contentType.sameAs(ContentTypeWalletSendCalls)) {
    const walletCalls = content as WalletSendCallsParams;

    return (
      <Paper p="md" withBorder>
        <Stack gap="sm">
          <Text fw={500}>🚀 Transaction Request</Text>
          <Text size="sm">Review the following transactions:</Text>

          <Stack gap="xs">
            {walletCalls.calls.map((call, index) => (
              <Paper key={index} p="xs" withBorder>
                <Text size="sm">{call.metadata?.description || 'Transaction'}</Text>
                {call.to && (
                  <Text size="xs" c="dimmed">To: {call.to}</Text>
                )}
              </Paper>
            ))}
          </Stack>

          <Button fullWidth size="sm">
            Execute Transaction
          </Button>
        </Stack>
      </Paper>
    );
  }

  // Default text content
  if (typeof content === 'string') {
    return (
      <Text size="sm" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {content}
      </Text>
    );
  }

  // Fallback content
  if (fallback) {
    return (
      <Text size="sm" c="dimmed" fs="italic">
        {fallback}
      </Text>
    );
  }

  // Unknown content type
  return (
    <Code block style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
      {JSON.stringify(content, null, 2)}
    </Code>
  );
};
