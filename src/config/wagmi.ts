import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, sepolia } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "XMTP Chat App",
  projectId: "demo-project-id", // In a real app, use environment variable
  chains: [mainnet, sepolia],
  ssr: false,
});
