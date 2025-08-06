import React from "react";
import { Switch, Text, Stack, Paper, Group } from "@mantine/core";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { useReadReceiptSettings } from "@/hooks/useReadReceiptSettings";

export const ReadReceiptSettings: React.FC = () => {
  const { isEnabled, toggleReadReceipts } = useReadReceiptSettings();

  return (
    <Paper p="md" withBorder>
      <Stack gap="sm">
        <Group justify="space-between">
          <Group gap="sm">
            {isEnabled ? <IconEye size={20} /> : <IconEyeOff size={20} />}
            <div>
              <Text fw={500}>已读回执</Text>
              <Text size="sm" c="dimmed">
                {isEnabled
                  ? "当你阅读消息时，会自动发送已读回执给发送者"
                  : "已禁用已读回执，发送者不会知道你是否已读消息"
                }
              </Text>
            </div>
          </Group>
          <Switch
            checked={isEnabled}
            onChange={toggleReadReceipts}
            size="md"
          />
        </Group>

        <Text size="xs" c="dimmed">
          注意：即使你禁用了发送已读回执，你仍然可以看到其他人发送给你的已读回执状态。
        </Text>
      </Stack>
    </Paper>
  );
};
