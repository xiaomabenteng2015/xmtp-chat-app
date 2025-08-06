import React, { useState } from 'react';
import { Button, Popover, Stack, Text } from '@mantine/core';
import { BadgeWithCopy } from './BadgeWithCopy';
import { shortAddress } from '@/helpers/strings';

export interface InboxIdBadgeProps {
  inboxId: string;
  address?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const InboxIdBadge: React.FC<InboxIdBadgeProps> = ({
  inboxId,
  address = '',
  size = 'xs',
}) => {
  const [opened, setOpened] = useState(false);

  return (
    <Popover
      width={300}
      position="bottom"
      withArrow
      shadow="md"
      trapFocus
      opened={opened}
      onChange={setOpened}
    >
      <Popover.Target>
        <Button
          variant="default"
          size={size}
          radius="md"
          miw={80}
          onClick={(e) => {
            e.stopPropagation();
            setOpened((o) => !o);
          }}
        >
          {shortAddress(inboxId)}
        </Button>
      </Popover.Target>
      <Popover.Dropdown
        p="xs"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <Stack gap="xs">
          <Text size="sm" fw={500}>
            Inbox ID
          </Text>
          <BadgeWithCopy value={inboxId} />

          {address && (
            <>
              <Text size="sm" fw={500}>
                Address
              </Text>
              <BadgeWithCopy value={address} />
            </>
          )}
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
};
