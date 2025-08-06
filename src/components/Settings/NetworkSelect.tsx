import React from 'react';
import { Select } from '@mantine/core';
import { useSettings } from '@/hooks/useSettings';

export const NetworkSelect: React.FC = () => {
  const { environment, setEnvironment } = useSettings();

  return (
    <Select
      label="XMTP Network"
      description="Choose the XMTP network environment"
      data={[
        { value: 'dev', label: 'Development' },
        { value: 'production', label: 'Production' },
        { value: 'local', label: 'Local' },
      ]}
      value={environment}
      onChange={(value) => value && setEnvironment(value as any)}
      size="sm"
    />
  );
};
