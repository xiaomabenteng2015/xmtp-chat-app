import { useState } from "react";

const READ_RECEIPT_SETTING_KEY = "xmtp-read-receipts-enabled";

/**
 * Hook for managing read receipt settings
 */
export const useReadReceiptSettings = () => {
  const [isEnabled, setIsEnabled] = useState<boolean>(() => {
    // 默认启用已读回执，但允许用户选择退出
    const saved = localStorage.getItem(READ_RECEIPT_SETTING_KEY);
    return saved !== null ? JSON.parse(saved) : true;
  });

  const toggleReadReceipts = () => {
    setIsEnabled((prev) => {
      const newValue = !prev;
      localStorage.setItem(READ_RECEIPT_SETTING_KEY, JSON.stringify(newValue));
      return newValue;
    });
  };

  const setReadReceiptsEnabled = (enabled: boolean) => {
    setIsEnabled(enabled);
    localStorage.setItem(READ_RECEIPT_SETTING_KEY, JSON.stringify(enabled));
  };

  return {
    isEnabled,
    toggleReadReceipts,
    setReadReceiptsEnabled,
  };
};
