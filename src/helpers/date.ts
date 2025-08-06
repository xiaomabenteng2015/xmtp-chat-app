/**
 * Convert nanoseconds timestamp to Date object
 */
export const nsToDate = (ns: bigint): Date => {
  return new Date(Number(ns) / 1_000_000);
};

/**
 * Format date for display
 */
export const formatMessageTime = (date: Date): string => {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Format date with more detail
 */
export const formatMessageDate = (date: Date): string => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const messageDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  if (messageDate.getTime() === today.getTime()) {
    return formatMessageTime(date);
  } else if (messageDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
    return `Yesterday ${formatMessageTime(date)}`;
  } else {
    return date.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
};
