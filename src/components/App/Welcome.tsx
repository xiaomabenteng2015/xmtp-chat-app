import {
  Button,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { IconMessage, IconShield, IconUsers } from "@tabler/icons-react";
import React from "react";
import { NetworkSelect } from "@/components/Settings/NetworkSelect";
import { useConnectWallet } from "@/hooks/useConnectWallet";

export const Welcome: React.FC = () => {
  const { isConnected, connectWallet, loading } = useConnectWallet();

  return (
    <Container
      size="md"
      style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Paper shadow="md" p="xl" radius="md" style={{ width: "100%" }}>
        <Stack align="center" gap="xl">
          <ThemeIcon
            size={80}
            radius="md"
            variant="gradient"
            gradient={{ from: "blue", to: "cyan" }}>
            <IconMessage size={40} />
          </ThemeIcon>

          <Stack align="center" gap="md">
            <Title order={1} ta="center">
              Welcome to XMTP Chat
            </Title>
            <Text size="lg" c="dimmed" ta="center" maw={500}>
              A decentralized messaging app built on XMTP protocol. Connect your
              wallet to start chatting securely with other Web3 users.
            </Text>
          </Stack>

          <Group justify="center" gap="xl">
            <Stack align="center" gap="xs">
              <ThemeIcon size={40} radius="md" color="green">
                <IconShield size={20} />
              </ThemeIcon>
              <Text size="sm" fw={500}>
                End-to-End Encrypted
              </Text>
            </Stack>

            <Stack align="center" gap="xs">
              <ThemeIcon size={40} radius="md" color="blue">
                <IconUsers size={20} />
              </ThemeIcon>
              <Text size="sm" fw={500}>
                Decentralized
              </Text>
            </Stack>

            <Stack align="center" gap="xs">
              <ThemeIcon size={40} radius="md" color="orange">
                <IconMessage size={20} />
              </ThemeIcon>
              <Text size="sm" fw={500}>
                Rich Messages
              </Text>
            </Stack>
          </Group>

          <Stack align="center" gap="md">
            <NetworkSelect />

            {!isConnected ? (
              <ConnectButton />
            ) : (
              <Button
                size="lg"
                loading={loading}
                onClick={connectWallet}
                variant="gradient"
                gradient={{ from: "blue", to: "cyan" }}>
                Connect to XMTP
              </Button>
            )}

            <Text size="sm" c="dimmed" ta="center">
              By connecting, you agree to use XMTP protocol for secure messaging
            </Text>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
};
