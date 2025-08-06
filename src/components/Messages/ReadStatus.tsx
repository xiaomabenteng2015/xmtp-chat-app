import { Group, Text, ThemeIcon } from "@mantine/core";
import { IconCheck, IconChecks } from "@tabler/icons-react";
import type { DecodedMessage } from "@xmtp/browser-sdk";
import React from "react";
import type { ContentTypes } from "@/types";

export interface ReadStatusProps {
  message: DecodedMessage<ContentTypes>;
  isRead: boolean;
  align: "left" | "right";
}

export const ReadStatus: React.FC<ReadStatusProps> = ({
  message,
  isRead,
  align,
}) => {
  // 只为发送的消息（右对齐）显示已读状态
  if (align !== "right") {
    return null;
  }

  return (
    <Group
      gap={6}
      justify="flex-end"
      style={{
        marginTop: "4px",
        opacity: 0.8,
      }}>
      <Text size="xs" c="dimmed">
        {new Date(Number(message.sentAtNs / 1000000n)).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>
      <Group gap={2}>
        <ThemeIcon
          size={16}
          variant="transparent"
          color={isRead ? "blue" : "gray"}
          style={{
            minWidth: "16px",
            minHeight: "16px",
          }}>
          {isRead ? <IconChecks size={12} /> : <IconCheck size={12} />}
        </ThemeIcon>
        <Text size="xs" c={isRead ? "blue" : "dimmed"} fw={isRead ? 500 : 400}>
          {isRead ? "已读" : "已发送"}
        </Text>
      </Group>
    </Group>
  );
};
