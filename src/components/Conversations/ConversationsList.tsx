import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Group,
  LoadingOverlay,
  Modal,
  Paper,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { IconPlus, IconSearch, IconUser, IconUsers } from "@tabler/icons-react";
import { Utils, type Conversation } from "@xmtp/browser-sdk";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useXMTP } from "@/contexts/XMTPContext";
import { isValidEthereumAddress } from "@/helpers/strings";
import type { ContentTypes } from "@/types";

export const ConversationsList: React.FC = () => {
  const { client } = useXMTP();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<
    Conversation<ContentTypes>[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [newChatAddress, setNewChatAddress] = useState("");
  const [modalOpened, { open: openModal, close: closeModal }] =
    useDisclosure(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!client) return;

    const loadConversations = async () => {
      try {
        setLoading(true);
        await client.conversations.sync();
        const convos = await client.conversations.list();
        setConversations(convos);
      } catch (error) {
        console.error("Failed to load conversations:", error);
        notifications.show({
          title: "Error",
          message: "Failed to load conversations",
          color: "red",
        });
      } finally {
        setLoading(false);
      }
    };

    loadConversations();

    // Set up conversation stream
    const setupStream = async () => {
      try {
        await client.conversations.stream({
          onValue: (conversation) => {
            setConversations((prev) => [conversation, ...prev]);
          },
        });
      } catch (error) {
        console.error("Failed to setup conversation stream:", error);
      }
    };

    setupStream();
  }, [client]);

  const createNewChat = async () => {
    if (!client || !newChatAddress.trim()) return;

    setCreating(true);
    try {
      const address = newChatAddress.trim();
      let conversation: Conversation<ContentTypes>;

      // Check if it's an Ethereum address or inbox ID
      if (isValidEthereumAddress(address)) {
        // First, try to get the inbox ID for this address
        const utils = new Utils();
        try {
          const inboxId = await utils.getInboxIdForIdentifier(
            {
              identifier: address.toLowerCase(),
              identifierKind: "Ethereum",
            },
            "dev", // 使用 dev 环境进行测试
          );

          if (!inboxId) {
            throw new Error("Address not registered on XMTP");
          }

          // Create conversation using inbox ID
          conversation = await client.conversations.newDm(inboxId);
        } finally {
          utils.close();
        }
      } else {
        // Assume it's an inbox ID
        conversation = await client.conversations.newDm(address);
      }

      setConversations((prev) => [conversation, ...prev]);
      setNewChatAddress("");
      closeModal();
      navigate(`/chat/conversation/${conversation.id}`);

      notifications.show({
        title: "Success",
        message: "New conversation created!",
        color: "green",
      });
    } catch (error) {
      console.error("Failed to create conversation:", error);
      notifications.show({
        title: "Error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to create conversation. Please check the address.",
        color: "red",
      });
    } finally {
      setCreating(false);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getConversationTitle = (conversation: Conversation<ContentTypes>) => {
    // For groups, use the group name or "Group Chat"
    if ("name" in conversation && conversation.name) {
      return conversation.name;
    }

    // For DMs, use the peer address
    if ("peerAddress" in conversation) {
      return formatAddress(conversation.peerAddress as string);
    }

    return "Unknown";
  };

  const isGroup = (conversation: Conversation<ContentTypes>) => {
    return "members" in conversation;
  };

  return (
    <Stack h="100%">
      <Group justify="space-between">
        <Text fw={600} size="lg">
          Conversations
        </Text>
        <ActionIcon variant="light" onClick={openModal}>
          <IconPlus size={18} />
        </ActionIcon>
      </Group>

      <TextInput
        placeholder="Search conversations..."
        leftSection={<IconSearch size={16} />}
        size="sm"
      />

      <Stack gap="xs" style={{ flex: 1, overflow: "auto" }} pos="relative">
        <LoadingOverlay visible={loading} />

        {conversations.length === 0 && !loading ? (
          <Text c="dimmed" ta="center" mt="xl">
            No conversations yet. Start a new chat!
          </Text>
        ) : (
          conversations.map((conversation) => (
            <Paper
              key={conversation.id}
              p="sm"
              withBorder
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/chat/conversation/${conversation.id}`)}>
              <Group>
                <Avatar size="md" radius="xl">
                  {isGroup(conversation) ? (
                    <IconUsers size={16} />
                  ) : (
                    <IconUser size={16} />
                  )}
                </Avatar>

                <Stack gap={2} style={{ flex: 1 }}>
                  <Group justify="space-between">
                    <Text fw={500} size="sm">
                      {getConversationTitle(conversation) as string}
                    </Text>
                    {isGroup(conversation) && (
                      <Badge size="xs" variant="light">
                        Group
                      </Badge>
                    )}
                  </Group>
                  <Text size="xs" c="dimmed">
                    Click to open conversation
                  </Text>
                </Stack>
              </Group>
            </Paper>
          ))
        )}
      </Stack>

      <Modal opened={modalOpened} onClose={closeModal} title="Start New Chat">
        <Stack>
          <TextInput
            label="Recipient Address"
            placeholder="0x..."
            value={newChatAddress}
            onChange={(e) => {
              setNewChatAddress(e.target.value);
            }}
            description="Enter the Ethereum address of the person you want to chat with"
          />

          <Group justify="flex-end">
            <Button variant="subtle" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              onClick={createNewChat}
              loading={creating}
              disabled={!newChatAddress.trim()}>
              Start Chat
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
};
