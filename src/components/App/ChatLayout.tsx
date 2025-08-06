import {
  ActionIcon,
  AppShell,
  Avatar,
  Burger,
  Button,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEye, IconLogout, IconSettings } from "@tabler/icons-react";
import React, { useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { useAccount, useDisconnect } from "wagmi";
import { ConversationView } from "@/components/Conversation/ConversationView";
import { ConversationsList } from "@/components/Conversations/ConversationsList";
import { ReadReceiptDemo } from "@/components/Demo/ReadReceiptDemo";
import { ReadReceiptSettings } from "@/components/Settings/ReadReceiptSettings";
import { useXMTP } from "@/contexts/XMTPContext";

export const ChatLayout: React.FC = () => {
  const [opened, { toggle }] = useDisclosure();
  const [showSettings, setShowSettings] = useState(false);
  const { address } = useAccount();
  const { disconnect: disconnectWagmi } = useDisconnect();
  const { disconnect: disconnectXMTP } = useXMTP();
  const navigate = useNavigate();

  const handleDisconnect = () => {
    disconnectXMTP();
    disconnectWagmi();
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <Text size="lg" fw={600}>
              XMTP Chat
            </Text>
          </Group>

          <Group>
            <Group gap="xs">
              <Avatar size="sm" radius="xl" />
              <Text size="sm">{address && formatAddress(address)}</Text>
            </Group>
            <ActionIcon
              variant="subtle"
              onClick={() => {
                navigate("/chat/demo");
              }}
              title="已读回执演示">
              <IconEye size={18} />
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              onClick={() => {
                setShowSettings(!showSettings);
              }}
              title="Settings">
              <IconSettings size={18} />
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              color="red"
              onClick={handleDisconnect}
              title="Disconnect">
              <IconLogout size={18} />
            </ActionIcon>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {showSettings ? (
          <div>
            <Group justify="space-between" mb="md">
              <Text fw={600}>设置</Text>
              <ActionIcon
                variant="subtle"
                onClick={() => {
                  setShowSettings(false);
                }}
                size="sm">
                ×
              </ActionIcon>
            </Group>
            <ReadReceiptSettings />
            <Group mt="md" justify="center">
              <ActionIcon
                variant="light"
                size="lg"
                onClick={() => {
                  navigate("/chat/demo");
                  setShowSettings(false);
                }}
                title="查看已读回执演示">
                <IconEye size={20} />
              </ActionIcon>
              <Text size="sm" c="dimmed">
                点击查看已读回执演示
              </Text>
            </Group>
          </div>
        ) : (
          <ConversationsList />
        )}
      </AppShell.Navbar>

      <AppShell.Main>
        <Routes>
          <Route
            path="/"
            element={
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <Stack align="center" gap="md">
                  <Text c="dimmed">
                    Select a conversation to start chatting
                  </Text>
                  <Button
                    leftSection={<IconEye size={16} />}
                    variant="light"
                    onClick={() => {
                      navigate("/chat/demo");
                    }}>
                    查看已读回执演示
                  </Button>
                </Stack>
              </div>
            }
          />
          <Route path="/conversation/:id" element={<ConversationView />} />
          <Route path="/demo" element={<ReadReceiptDemo />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
};
