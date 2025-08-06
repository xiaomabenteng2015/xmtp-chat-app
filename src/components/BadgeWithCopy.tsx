import React from 'react';
import { Badge, ActionIcon, Group, Tooltip } from '@mantine/core';
import { IconCopy, IconCheck } from '@tabler/icons-react';
import { useClipboard } from '@mantine/hooks';

export interface BadgeWithCopyProps {
  value: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const BadgeWithCopy: React.FC<BadgeWithCopyProps> = ({
  value,
  size = 'sm'
}) => {
  const clipboard = useClipboard({ timeout: 2000 });

  return (
    <Group gap="xs" wrap="nowrap">
      <Badge
        variant="light"
        size={size}
        style={{
          fontFamily: 'monospace',
          maxWidth: '200px',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}
      >
        {value}
      </Badge>
      <Tooltip label={clipboard.copied ? 'Copied!' : 'Copy'}>
        <ActionIcon
          size="sm"
          variant="subtle"
          onClick={() => clipboard.copy(value)}
          color={clipboard.copied ? 'green' : 'gray'}
        >
          {clipboard.copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
        </ActionIcon>
      </Tooltip>
    </Group>
  );
};
