import { Box, Flex } from "@mantine/core";
import React from "react";
import { DateLabel } from "@/components/DateLabel";
import { InboxIdBadge } from "@/components/InboxIdBadge";
import { nsToDate } from "@/helpers/date";
import type { MessageContentAlign } from "@/types";

export interface MessageContentWrapperProps {
  align: MessageContentAlign;
  senderInboxId: string;
  senderAddress?: string;
  sentAtNs: bigint;
  children: React.ReactNode;
  stopClickPropagation?: boolean;
}

export const MessageContentWrapper: React.FC<MessageContentWrapperProps> = ({
  align,
  senderInboxId,
  senderAddress,
  children,
  sentAtNs,
  stopClickPropagation = true,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "left" ? "flex-start" : "flex-end",
        gap: "4px",
      }}>
      <Flex
        gap="xs"
        direction={align === "right" ? "row" : "row-reverse"}
        align="center">
        <DateLabel date={nsToDate(sentAtNs)} />
        <InboxIdBadge
          address={senderAddress}
          inboxId={senderInboxId}
          size="xs"
        />
      </Flex>
      <Box
        onClick={(event) => {
          if (stopClickPropagation) {
            event.stopPropagation();
          }
        }}>
        {children}
      </Box>
    </div>
  );
};
