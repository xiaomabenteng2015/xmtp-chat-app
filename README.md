# XMTP Chat App

A decentralized messaging application built with XMTP protocol, React, and TypeScript.

## Features

- 🔐 **End-to-End Encrypted**: Messages are encrypted using XMTP protocol
- 🌐 **Decentralized**: No central server required
- 💬 **Rich Messages**: Support for text, reactions, replies, attachments, and transaction references
- 🔗 **Multi-Chain**: Works with Ethereum, Polygon, Base, Arbitrum, and Optimism
- 📱 **Responsive**: Works on desktop and mobile devices
- 🔍 **Developer Friendly**: Shows InboxId and address information for debugging

## Supported Message Types

- **Text Messages**: Basic chat functionality
- **Reactions**: Add emoji reactions to messages
- **Replies**: Reply to specific messages
- **Attachments**: Share files and images
- **Transaction References**: Share blockchain transaction details
- **Transaction Requests**: Send executable transaction requests
- **Read Receipts**: Message read confirmations

## Getting Started

### Prerequisites

- Node.js 18+
- A Web3 wallet (MetaMask, Coinbase Wallet, etc.)
- WalletConnect Project ID (optional, for WalletConnect support)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd xmtp-chat-app
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Copy environment variables:

```bash
cp .env.example .env
```

4. Update `.env` with your WalletConnect Project ID (optional):

```env
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

5. Start the development server:

```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

### First Time Setup

1. **Connect Wallet**: Click "Connect Wallet" and choose your preferred wallet
2. **Connect to XMTP**: After wallet connection, click "Connect to XMTP" to initialize your XMTP client
3. **Start Chatting**: Create a new conversation by entering another user's Ethereum address

### Creating Conversations

- Click the "+" button in the conversations list
- Enter the Ethereum address of the person you want to chat with
- Click "Start Chat" to create the conversation

### Sending Messages

- **Text**: Type in the message input and press Enter or click Send
- **Reactions**: Hover over a message and click the reaction buttons
- **Replies**: Hover over a message and click the reply button
- **Attachments**: Click the paperclip icon to upload files
- **Test Messages**: Click the smiley icon to test different message types

## Development

### Project Structure

```
src/
├── components/
│   ├── App/                 # Main app components
│   ├── Conversation/        # Conversation view components
│   ├── Messages/           # Message-related components
│   └── Conversations/      # Conversation list components
├── contexts/               # React contexts
├── hooks/                  # Custom hooks
├── helpers/               # Utility functions
├── types/                 # TypeScript type definitions
└── config/                # Configuration files
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run typecheck` - Run TypeScript type checking

### Environment Variables

- `VITE_WALLETCONNECT_PROJECT_ID` - WalletConnect project ID for wallet connections
- `VITE_XMTP_ENV` - XMTP environment ('dev' or 'production')

## Network Access

The development server is configured to accept connections from external IPs on your local network:

- **Local**: http://localhost:5173
- **Network**: http://your-ip-address:5173

This allows testing with multiple devices on the same network.

## Troubleshooting

### Common Issues

1. **Wallet Connection Failed**
   - Make sure your wallet is unlocked
   - Try refreshing the page
   - Check if your wallet supports the current network

2. **XMTP Connection Failed**
   - Ensure you have a stable internet connection
   - Try switching XMTP environment in `.env`
   - Check browser console for detailed error messages

3. **Messages Not Syncing**
   - Click the refresh button in the conversation header
   - Check if both users are connected to the same XMTP network
   - Verify wallet addresses are correct

### Getting Help

- Check the browser console for error messages
- Ensure all dependencies are properly installed
- Verify environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Learn More

- [XMTP Documentation](https://docs.xmtp.org/)
- [XMTP Browser SDK](https://docs.xmtp.org/sdks/browser)
- [React Documentation](https://react.dev/)
- [Mantine UI](https://mantine.dev/)
- [Wagmi Documentation](https://wagmi.sh/)
