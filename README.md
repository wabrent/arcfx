# ArcFX

Instant stablecoin FX for the onchain economy.

Swap USDC and EURC at transparent rates with deterministic sub-second settlement on Arc Network. No slippage surprises. No hidden fees.

## Features

- **Deterministic Finality**: Transactions settle in under 400ms
- **Stable Gas**: Fees paid in USDC, always approximately $0.01
- **EVM Compatible**: Works with Hardhat, Viem, ethers.js
- **Opt-in Privacy**: Confidential transfers with selective disclosure
- **Agent-Ready API**: MCP server support for AI agents
- **Crosschain Bridging**: Bridge USDC from Ethereum, Solana, and 12+ chains via CCTP
- **Subscriptions**: Smart contract-enforced recurring payments in USDC

## Tech Stack

- **Network**: Arc Network (EVM-compatible Layer 1)
- **Token**: USDC as native gas
- **Frontend**: Vanilla HTML/CSS/JS
- **Deployment**: Render

## Getting Started

### Local Development

```bash
# Clone the repository
git clone https://github.com/wabrent/arcfx.git
cd arcfx

# Open index.html in browser
# Or serve with any local server
npx serve .
```

### Deploy to Render

1. Connect your GitHub repository to Render
2. Set build command: `empty` (static site)
3. Set publish directory: `/`
4. Deploy

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rate` | Get current USDC/EURC rate |
| POST | `/api/swap` | Execute swap transaction |
| GET | `/api/subscriptions` | List active subscriptions |
| POST | `/api/subscriptions` | Create subscription |

## Architecture

```
User -> Frontend -> Arc Network (Smart Contract)
                    |
                    v
              Settlement (< 400ms)
                    |
                    v
              USDC/EURC Transfer
```

## Documentation

- [Arc Network Docs](https://docs.arc.network)
- [App Kit](https://docs.arc.network/app-kit)
- [Circle CCTP](https://docs.circle.com/cctp)

## License

MIT