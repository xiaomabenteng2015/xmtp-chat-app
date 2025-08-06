import type { ExtractCodecContentTypes } from "@xmtp/browser-sdk";
import type { ReactionCodec } from "@xmtp/content-type-reaction";
import type { ReadReceiptCodec } from "@xmtp/content-type-read-receipt";
import type { RemoteAttachmentCodec } from "@xmtp/content-type-remote-attachment";
import type { ReplyCodec } from "@xmtp/content-type-reply";
import type { TransactionReferenceCodec } from "@xmtp/content-type-transaction-reference";
import type { WalletSendCallsCodec } from "@xmtp/content-type-wallet-send-calls";

export type ContentTypes = ExtractCodecContentTypes<
  [
    ReactionCodec,
    ReplyCodec,
    ReadReceiptCodec,
    RemoteAttachmentCodec,
    TransactionReferenceCodec,
    WalletSendCallsCodec,
  ]
>;

export type MessageContentAlign = "left" | "right";

export interface TransactionFormData {
  txHash: string;
  networkId: number;
  transactionType: string;
  currency: string;
  amount: string;
  decimals: number;
  fromAddress: string;
  toAddress: string;
}

export interface WalletSendCallsFormData {
  chainId: string;
  from: string;
  to: string;
  value: string;
  data: string;
  description: string;
  transactionType: string;
}
