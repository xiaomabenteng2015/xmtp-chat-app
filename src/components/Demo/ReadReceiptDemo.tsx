import React, { useState } from "react";
import {
  Paper,
  Stack,
  Text,
  Group,
  Button,
  Badge,
  ThemeIcon,
  Divider,
  Alert,
} from "@mantine/core";
import { IconCheck, IconChecks, IconEye, IconInfoCircle } from "@tabler/icons-react";

export const ReadReceiptDemo: React.FC = () => {
  const [messageStates, setMessageStates] = useState([
    { id: 1, text: "你好！", sent: true, read: false },
    { id: 2, text: "今天天气不错", sent: true, read: false },
    { id: 3, text: "要不要一起出去走走？", sent: true, read: true },
  ]);

  const toggleReadStatus = (id: number) => {
    setMessageStates((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, read: !msg.read } : msg
      )
    );
  };

  return (
    <Paper p="xl" withBorder>
      <Stack gap="lg">
        <div>
          <Text size="xl" fw={600} mb="sm">
            已读回执功能演示
          </Text>
          <Text c="dimmed">
            点击消息可以切换已读状态，观察UI变化
          </Text>
        </div>

        <Alert icon={<IconInfoCircle size={16} />} color="blue">
          <Text size="sm">
            <strong>已读回执工作原理：</strong>
            <br />
            • 当对方阅读你的消息时，会自动发送已读回执
            <br />
            • 你发送的消息会显示已读状态指示器
            <br />
            • 单勾 = 已发送，双勾 = 已读取
          </Text>
        </Alert>

        <Divider label="消息示例" labelPosition="center" />

        <Stack gap="md">
          {messageStates.map((message) => (
            <div key={message.id}>
              {/* 模拟消息气泡 */}
              <Group justify="flex-end" mb={4}>
                <Paper
                  p="sm"
                  radius="lg"
                  style={{
                    backgroundColor: "#007bff",
                    color: "white",
                    maxWidth: "70%",
                    cursor: "pointer",
                  }}
                  onClick={() => toggleReadStatus(message.id)}
                >
                  <Text size="sm">{message.text}</Text>
                </Paper>
              </Group>

              {/* 已读状态指示器 */}
              <Group justify="flex-end" gap={6} style={{ marginTop: "4px" }}>
                <Text size="xs" c="dimmed">
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
                <Group gap={2}>
                  <ThemeIcon
                    size={16}
                    variant="transparent"
                    color={message.read ? "blue" : "gray"}
                    style={{
                      minWidth: "16px",
                      minHeight: "16px",
                    }}
                  >
                    {message.read ? (
                      <IconChecks size={12} />
                    ) : (
                      <IconCheck size={12} />
                    )}
                  </ThemeIcon>
                  <Text
                    size="xs"
                    c={message.read ? "blue" : "dimmed"}
                    fw={message.read ? 500 : 400}
                  >
                    {message.read ? "已读" : "已发送"}
                  </Text>
                </Group>
              </Group>
            </div>
          ))}
        </Stack>

        <Divider />

        <Group justify="center">
          <Button
            leftSection={<IconEye size={16} />}
            onClick={() => {
              setMessageStates((prev) =>
                prev.map((msg) => ({ ...msg, read: true }))
              );
            }}
          >
            标记所有消息为已读
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setMessageStates((prev) =>
                prev.map((msg) => ({ ...msg, read: false }))
              );
            }}
          >
            重置状态
          </Button>
        </Group>

        <Paper p="md" withBorder style={{ backgroundColor: "#f8f9fa" }}>
          <Text size="sm" fw={500} mb="xs">
            状态说明：
          </Text>
          <Stack gap="xs">
            <Group gap="sm">
              <ThemeIcon size={16} variant="transparent" color="gray">
                <IconCheck size={12} />
              </ThemeIcon>
              <Text size="sm">单勾 + "已发送" = 消息已发送但未读</Text>
            </Group>
            <Group gap="sm">
              <ThemeIcon size={16} variant="transparent" color="blue">
                <IconChecks size={12} />
              </ThemeIcon>
              <Text size="sm">双勾 + "已读" = 消息已被对方读取</Text>
            </Group>
          </Stack>
        </Paper>
      </Stack>
    </Paper>
  );
};
