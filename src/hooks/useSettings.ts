import { useLocalStorage } from "@mantine/hooks";
import type { XmtpEnv } from "@xmtp/browser-sdk";

export const useSettings = () => {
  const [environment, setEnvironment] = useLocalStorage<XmtpEnv>({
    key: "XMTP_NETWORK",
    defaultValue: "dev", // 默认使用 dev 环境
    getInitialValueInEffect: false,
  });

  return {
    environment,
    setEnvironment,
  };
};
