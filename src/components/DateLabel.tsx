import React from 'react';
import { Text } from '@mantine/core';
import { formatMessageDate } from '@/helpers/date';

export interface DateLabelProps {
  date: Date;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const DateLabel: React.FC<DateLabelProps> = ({
  date,
  size = 'xs'
}) => {
  return (
    <Text size={size} c="dimmed">
      {formatMessageDate(date)}
    </Text>
  );
};
