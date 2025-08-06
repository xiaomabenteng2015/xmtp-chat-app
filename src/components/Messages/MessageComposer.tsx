import {
  ActionIcon,
  Button,
  Group,
  Modal,
  Paper,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconMoodSmile,
  IconPaperclip,
  IconSend,
  IconX,
} from "@tabler/icons-react";
import type { Conversation, DecodedMessage } from "@xmtp/browser-sdk";
import {
  ContentTypeReaction,
  type Reaction,
} from "@xmtp/content-type-reaction";
import { ContentTypeRemoteAttachment } from "@xmtp/content-type-remote-attachment";
import { ContentTypeReply, type Reply } from "@xmtp/content-type-reply";
import { ContentTypeTransactionReference } from "@xmtp/content-type-transaction-reference";
import { ContentTypeWalletSendCalls } from "@xmtp/content-type-wallet-send-calls";
import React, { useRef, useState } from "react";
import type {
  ContentTypes,
  TransactionFormData,
  WalletSendCallsFormData,
} from "@/types";

export interface MessageComposerProps {
  conversation: Conversation<ContentTypes>;
  replyingTo?: DecodedMessage<ContentTypes> | null;
  onCancelReply?: () => void;
}

export const MessageComposer: React.FC<MessageComposerProps> = ({
  conversation,
  replyingTo,
  onCancelReply,
}) => {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [testModalOpened, { open: openTestModal, close: closeTestModal }] =
    useDisclosure(false);
  const [
    attachmentModalOpened,
    { open: openAttachmentModal, close: closeAttachmentModal },
  ] = useDisclosure(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!message.trim() || sending) return;

    setSending(true);
    try {
      if (replyingTo) {
        // Send reply
        const replyContent: Reply = {
          reference: replyingTo.id,
          contentType: replyingTo.contentType,
          content: message.trim(),
        };
        await conversation.send(replyContent, ContentTypeReply);
        onCancelReply?.();
      } else {
        // Send regular text message
        await conversation.send(message.trim());
      }

      setMessage("");
      inputRef.current?.focus();
    } catch (error) {
      console.error("Failed to send message:", error);
      notifications.show({
        title: "Error",
        message: "Failed to send message",
        color: "red",
      });
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const sendReaction = async (emoji: string) => {
    if (!replyingTo) return;

    try {
      const reactionContent: Reaction = {
        reference: replyingTo.id,
        action: "added" as const,
        content: emoji,
        schema: "unicode",
      };
      await conversation.send(reactionContent, ContentTypeReaction);
      notifications.show({
        title: "Reaction sent!",
        message: `Sent ${emoji} reaction`,
        color: "green",
      });
    } catch (error) {
      console.error("Failed to send reaction:", error);
      notifications.show({
        title: "Error",
        message: "Failed to send reaction",
        color: "red",
      });
    }
  };

  const sendTransactionReference = async (data: TransactionFormData) => {
    try {
      const transactionReference = {
        namespace: "eip155",
        networkId: data.networkId,
        reference: data.txHash,
        metadata: {
          transactionType: data.transactionType,
          currency: data.currency,
          amount: Math.floor(
            parseFloat(data.amount) * Math.pow(10, data.decimals),
          ),
          decimals: data.decimals,
          fromAddress: data.fromAddress || "",
          toAddress: data.toAddress || "",
        },
      };

      await conversation.send(
        transactionReference,
        ContentTypeTransactionReference,
      );
      closeTestModal();
      notifications.show({
        title: "Transaction reference sent!",
        message: "Transaction reference has been shared",
        color: "green",
      });
    } catch (error) {
      console.error("Failed to send transaction reference:", error);
      notifications.show({
        title: "Error",
        message: "Failed to send transaction reference",
        color: "red",
      });
    }
  };

  const sendWalletSendCalls = async (data: WalletSendCallsFormData) => {
    try {
      const walletSendCallsParams = {
        version: "1.0",
        chainId: data.chainId as `0x${string}`,
        from: (data.from ||
          "0x0000000000000000000000000000000000000000") as `0x${string}`,
        calls: [
          {
            to: data.to as `0x${string}`,
            data: data.data as `0x${string}`,
            value: data.value as `0x${string}`,
            metadata: {
              description: data.description,
              transactionType: data.transactionType,
            },
          },
        ],
        capabilities: {},
      };

      await conversation.send(
        walletSendCallsParams,
        ContentTypeWalletSendCalls,
      );
      closeTestModal();
      notifications.show({
        title: "Transaction request sent!",
        message: "Transaction request has been shared",
        color: "green",
      });
    } catch (error) {
      console.error("Failed to send wallet send calls:", error);
      notifications.show({
        title: "Error",
        message: "Failed to send transaction request",
        color: "red",
      });
    }
  };

  const handleFileUpload = async (files: File[]) => {
    if (files.length === 0) return;

    const file = files[0];
    try {
      // In a real app, you'd upload to a storage service
      // For demo purposes, we'll create a blob URL
      const url = URL.createObjectURL(file);

      // Note: This is a simplified example. In a real app, you'd need to:
      // 1. Upload the file to a storage service
      // 2. Encrypt the content and generate proper digest, salt, nonce, secret
      // 3. Use the RemoteAttachmentCodec.encodeEncrypted method
      const attachment = {
        url,
        contentDigest: "placeholder-digest", // Should be actual content digest
        salt: new Uint8Array(32), // Should be random salt
        nonce: new Uint8Array(12), // Should be random nonce
        secret: new Uint8Array(32), // Should be encryption secret
        scheme: "https",
        contentLength: file.size,
        filename: file.name,
      };

      await conversation.send(attachment, ContentTypeRemoteAttachment);
      closeAttachmentModal();
      notifications.show({
        title: "File sent!",
        message: `${file.name} has been shared`,
        color: "green",
      });
    } catch (error) {
      console.error("Failed to send attachment:", error);
      notifications.show({
        title: "Error",
        message: "Failed to send file",
        color: "red",
      });
    }
  };

  return (
    <Stack gap={0}>
      {replyingTo && (
        <Paper p="sm" withBorder style={{ borderBottom: "none" }}>
          <Group justify="space-between">
            <Group gap="xs">
              <Text size="sm" fw={500} c="blue">
                Replying to:
              </Text>
              <Text size="sm" c="dimmed" truncate style={{ maxWidth: 200 }}>
                {typeof replyingTo.content === "string"
                  ? replyingTo.content.slice(0, 50) +
                  (replyingTo.content.length > 50 ? "..." : "")
                  : "Message"}
              </Text>
            </Group>
            <ActionIcon size="sm" variant="subtle" onClick={onCancelReply}>
              <IconX size={14} />
            </ActionIcon>
          </Group>
        </Paper>
      )}

      <Paper p="md" withBorder>
        <Group align="flex-end" gap="xs">
          <ActionIcon
            variant="subtle"
            onClick={openAttachmentModal}
            title="Attach file">
            <IconPaperclip size={18} />
          </ActionIcon>

          <TextInput
            ref={inputRef}
            placeholder={
              replyingTo ? "Type your reply..." : "Type a message..."
            }
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}
            onKeyDown={handleKeyPress}
            style={{ flex: 1 }}
            disabled={sending}
          />

          <ActionIcon
            variant="subtle"
            onClick={openTestModal}
            title="Test message types">
            <IconMoodSmile size={18} />
          </ActionIcon>

          <ActionIcon
            variant="filled"
            onClick={handleSend}
            loading={sending}
            disabled={!message.trim()}>
            <IconSend size={18} />
          </ActionIcon>
        </Group>
      </Paper>

      {/* Test Modal */}
      <Modal
        opened={testModalOpened}
        onClose={closeTestModal}
        title="Test Message Types"
        size="md">
        <Stack gap="md">
          <Button onClick={() => sendReaction("👍")}>Send 👍 Reaction</Button>
          <Button onClick={() => sendReaction("❤️")}>Send ❤️ Reaction</Button>
          <Button
            onClick={() =>
              sendTransactionReference({
                txHash: "0x1234567890abcdef1234567890abcdef12345678",
                networkId: 1,
                transactionType: "transfer",
                currency: "USDC",
                amount: "1.0",
                decimals: 6,
                fromAddress: "0x456...def",
                toAddress: "0x789...ghi",
              })
            }>
            Send Transaction Reference
          </Button>
          <Button
            onClick={() =>
              sendWalletSendCalls({
                chainId: "0x1",
                from: "",
                to: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
                value: "0x16345785D8A0000", // 0.1 ETH in wei
                data: "0x",
                description: "Send 0.1 ETH",
                transactionType: "transfer",
              })
            }>
            Send Transaction Request
          </Button>
        </Stack>
      </Modal>

      {/* Attachment Modal */}
      <Modal
        opened={attachmentModalOpened}
        onClose={closeAttachmentModal}
        title="Attach File"
        size="md">
        <Dropzone
          onDrop={handleFileUpload}
          maxSize={10 * 1024 * 1024} // 10MB
          accept={{
            "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
            "application/pdf": [".pdf"],
            "text/*": [".txt", ".md"],
          }}>
          <Group
            justify="center"
            gap="xl"
            mih={120}
            style={{ pointerEvents: "none" }}>
            <div>
              <Text size="xl" inline>
                Drag files here or click to select
              </Text>
              <Text size="sm" c="dimmed" inline mt={7}>
                Attach files up to 10MB
              </Text>
            </div>
          </Group>
        </Dropzone>
      </Modal>
    </Stack>
  );
};
