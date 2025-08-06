import {
  ActionIcon,
  Group,
  LoadingOverlay,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconRefresh } from "@tabler/icons-react";
import type { Conversation, DecodedMessage } from "@xmtp/browser-sdk";
import {
  ContentTypeReaction,
  type Reaction,
} from "@xmtp/content-type-reaction";
import { ContentTypeReadReceipt } from "@xmtp/content-type-read-receipt";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAccount } from "wagmi";
import { MessageComposer } from "@/components/Messages/MessageComposer";
import { MessageList } from "@/components/Messages/MessageList";
import { useXMTP } from "@/contexts/XMTPContext";
import { useReadReceiptSettings } from "@/hooks/useReadReceiptSettings";
import type { ContentTypes } from "@/types";
import { filterReadReceipts, sendReadReceipt } from "@/utils/readReceipts";

export const ConversationView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { client } = useXMTP();
  const { } = useAccount();
  const { isEnabled: readReceiptsEnabled } = useReadReceiptSettings();
  const [conversation, setConversation] =
    useState<Conversation<ContentTypes> | null>(null);
  const [messages, setMessages] = useState<DecodedMessage<ContentTypes>[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] =
    useState<DecodedMessage<ContentTypes> | null>(null);
  const [hasUnreadMessages, setHasUnreadMessages] = useState(false);

  useEffect(() => {
    if (!client || !id) return;

    const loadConversation = async () => {
      try {
        setLoading(true);
        const conv = await client.conversations.getConversationById(id);
        if (!conv) {
          notifications.show({
            title: "Error",
            message: "Conversation not found",
            color: "red",
          });
          return;
        }

        setConversation(conv);

        // Load messages
        await conv.sync();
        const msgs = await conv.messages();
        setMessages(msgs);

        // Set up message stream
        const stream = await conv.stream({
          onValue: (message) => {
            setMessages((prev) => {
              // 避免重复消息
              const exists = prev.some((m) => m.id === message.id);
              if (exists) {
                return prev;
              }

              // 检查是否是已读回执
              if (message.contentType.sameAs(ContentTypeReadReceipt)) {
                // 如果是对方发送的已读回执，显示通知
                if (message.senderInboxId !== client?.inboxId) {
                  notifications.show({
                    title: "消息已读",
                    message: "对方已读取你的消息",
                    color: "blue",
                    autoClose: 3000,
                  });
                }
              } else if (message.senderInboxId !== client.inboxId) {
                // 如果收到新消息且不是自己发送的，标记有未读消息
                setHasUnreadMessages(true);
              }

              return [...prev, message];
            });
          },
        });

        return () => {
          stream.end();
        };
      } catch (error) {
        console.error("Failed to load conversation:", error);
        notifications.show({
          title: "Error",
          message: "Failed to load conversation",
          color: "red",
        });
      } finally {
        setLoading(false);
      }
    };

    void loadConversation();
  }, [client, id]);

  // 处理页面可见性变化，当页面变为可见且有未读消息时发送已读回执
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (
        !document.hidden &&
        hasUnreadMessages &&
        conversation &&
        client?.inboxId
      ) {
        // 检查是否有来自对方的新消息
        const chatMessages = filterReadReceipts(messages);
        const hasNewMessagesFromPeer = chatMessages.some(
          (msg) => msg.senderInboxId !== client.inboxId,
        );

        if (hasNewMessagesFromPeer && readReceiptsEnabled) {
          await sendReadReceipt(conversation);
          setHasUnreadMessages(false);
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // 当组件挂载且有未读消息时也发送已读回执
    if (hasUnreadMessages && conversation && !document.hidden) {
      void handleVisibilityChange();
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [
    hasUnreadMessages,
    conversation,
    messages,
    client?.inboxId,
    readReceiptsEnabled,
  ]);

  const handleReply = (message: DecodedMessage<ContentTypes>) => {
    setReplyingTo(message);
  };

  const handleReaction = async (
    message: DecodedMessage<ContentTypes>,
    emoji: string,
  ) => {
    if (!conversation) return;

    try {
      const reactionContent: Reaction = {
        reference: message.id,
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

  const handleRefresh = async () => {
    if (!conversation) return;

    try {
      await conversation.sync();
      const msgs = await conversation.messages();
      setMessages(msgs);
      notifications.show({
        title: "Refreshed",
        message: "Messages updated",
        color: "green",
      });
    } catch (error) {
      console.error("Failed to refresh messages:", error);
      notifications.show({
        title: "Error",
        message: "Failed to refresh messages",
        color: "red",
      });
    }
  };

  const getConversationTitle = () => {
    if (!conversation) return "Loading...";

    if ("name" in conversation && conversation.name) {
      return conversation.name;
    }

    if ("peerAddress" in conversation) {
      const addr = conversation.peerAddress as string;
      return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    }

    return "Conversation";
  };

  const getPeerInboxId = (): string | undefined => {
    if (!conversation || !client?.inboxId) return undefined;

    // 从消息中找到对方的 inboxId
    const chatMessages = filterReadReceipts(messages);
    const peerMessage = chatMessages.find(
      (msg) => msg.senderInboxId !== client.inboxId,
    );

    return peerMessage?.senderInboxId;
  };

  if (loading) {
    return (
      <div style={{ position: "relative", height: "100%" }}>
        <LoadingOverlay visible />
      </div>
    );
  }

  if (!conversation) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <Text c="dimmed">Conversation not found</Text>
      </div>
    );
  }

  return (
    <Stack h="100%" gap={0}>
      {/* Header */}
      <Paper
        p="md"
        withBorder
        style={{ borderBottom: "1px solid var(--mantine-color-gray-3)" }}>
        <Group justify="space-between">
          <Text fw={600} size="lg">
            {getConversationTitle() as string}
          </Text>
          <ActionIcon variant="subtle" onClick={handleRefresh}>
            <IconRefresh size={18} />
          </ActionIcon>
        </Group>
      </Paper>

      {/* Messages */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        {messages.length === 0 ? (
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <Text c="dimmed">No messages yet. Start the conversation!</Text>
          </div>
        ) : (
          <MessageList
            messages={messages}
            currentUserInboxId={client?.inboxId || ""}
            peerInboxId={getPeerInboxId()}
            onReply={handleReply}
            onReaction={handleReaction}
          />
        )}
      </div>

      {/* Composer */}
      <MessageComposer
        conversation={conversation}
        replyingTo={replyingTo}
        onCancelReply={() => {
          setReplyingTo(null);
        }}
      />
    </Stack>
  );
};
