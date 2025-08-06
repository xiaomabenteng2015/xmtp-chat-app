import { ActionIcon, Group, Menu, Paper, Stack, Tooltip } from "@mantine/core";
import { IconArrowBackUp, IconDots, IconHeart } from "@tabler/icons-react";
import type { DecodedMessage } from "@xmtp/browser-sdk";
import React, { useState } from "react";
import type { ContentTypes, MessageContentAlign } from "@/types";
import { MessageContent } from "./MessageContent";
import { MessageContentWrapper } from "./MessageContentWrapper";
import { ReadStatus } from "./ReadStatus";

export interface MessageProps {
  message: DecodedMessage<ContentTypes>;
  align: MessageContentAlign;
  onReply?: (message: DecodedMessage<ContentTypes>) => void;
  onReaction?: (message: DecodedMessage<ContentTypes>, emoji: string) => void;
  isRead?: boolean;
}

export const Message: React.FC<MessageProps> = ({
  message,
  align,
  onReply,
  onReaction,
  isRead = false,
}) => {
  const [showActions, setShowActions] = useState(false);

  const handleReaction = (emoji: string) => {
    onReaction?.(message, emoji);
  };

  const handleReply = () => {
    onReply?.(message);
  };

  return (
    <div
      className="message-container"
      onMouseEnter={() => {
        setShowActions(true);
      }}
      onMouseLeave={() => {
        setShowActions(false);
      }}>
      <Stack gap="xs">
        <MessageContentWrapper
          align={align}
          senderInboxId={message.senderInboxId}
          sentAtNs={message.sentAtNs}>
          <Paper
            className={`message-bubble message-bubble-${align}`}
            p="sm"
            radius="lg"
            style={{ position: "relative" }}>
            <MessageContent
              contentType={message.contentType}
              content={message.content}
              align={align}
              conversationId={message.conversationId}
              fallback={message.fallback}
            />
          </Paper>
        </MessageContentWrapper>

        {/* 已读状态指示器 */}
        <ReadStatus message={message} isRead={isRead} align={align} />

        {/* 操作按钮 */}
        {showActions && (onReply || onReaction) && (
          <Group
            justify={align === "right" ? "flex-end" : "flex-start"}
            gap={4}
            className="message-actions">
            {onReply && (
              <Tooltip label="Reply">
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReply();
                  }}>
                  <IconArrowBackUp size={14} />
                </ActionIcon>
              </Tooltip>
            )}

            {onReaction && (
              <>
                <Tooltip label="React with 👍">
                  <ActionIcon
                    size="sm"
                    variant="subtle"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReaction("👍");
                    }}>
                    👍
                  </ActionIcon>
                </Tooltip>

                <Tooltip label="React with ❤️">
                  <ActionIcon
                    size="sm"
                    variant="subtle"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReaction("❤️");
                    }}>
                    <IconHeart size={14} />
                  </ActionIcon>
                </Tooltip>

                <Menu position="bottom-end">
                  <Menu.Target>
                    <Tooltip label="More reactions">
                      <ActionIcon size="sm" variant="subtle">
                        <IconDots size={14} />
                      </ActionIcon>
                    </Tooltip>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item
                      onClick={() => {
                        handleReaction("😀");
                      }}>
                      😀 Happy
                    </Menu.Item>
                    <Menu.Item
                      onClick={() => {
                        handleReaction("😢");
                      }}>
                      😢 Sad
                    </Menu.Item>
                    <Menu.Item
                      onClick={() => {
                        handleReaction("😮");
                      }}>
                      😮 Surprised
                    </Menu.Item>
                    <Menu.Item
                      onClick={() => {
                        handleReaction("😡");
                      }}>
                      😡 Angry
                    </Menu.Item>
                    <Menu.Item
                      onClick={() => {
                        handleReaction("🎉");
                      }}>
                      🎉 Celebrate
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </>
            )}
          </Group>
        )}
      </Stack>
    </div>
  );
};
