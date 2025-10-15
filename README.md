# Resume Builder Base Mini App

AI-powered resume optimization and on-chain professional networking for Base.

## Features

- 🤖 **AI Resume Optimization**: Instantly tailor resumes to job descriptions
- 🎯 **Skill Gap Analysis**: Identify missing skills and get improvement suggestions
- 🏆 **On-Chain Endorsements**: Verifiable skill validation from peers
- 🎖️ **Achievement Badges**: Earn NFT badges for professional milestones
- 🔗 **Farcaster Integration**: Native social features and Frame support
- ⚡ **Gas Sponsorship**: Gasless transactions via Coinbase Paymaster

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2 on Ethereum)
- **Wallet**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster MiniKit
- **Styling**: Tailwind CSS with Coinbase theme
- **AI**: OpenAI API for resume optimization

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.local.example` to `.env.local` and add your API keys:
   ```
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_key_here
   OPENAI_API_KEY=your_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Get from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)
- `OPENAI_API_KEY`: Get from [OpenAI Platform](https://platform.openai.com/)

## Architecture

- `/app`: Next.js App Router pages and layouts
- `/components`: React components
- `/lib`: Utilities, types, and constants
- `/public`: Static assets and Farcaster manifest

## Key Components

- **Hero**: Landing section with wallet connection
- **ResumeOptimizer**: AI-powered resume tailoring
- **EndorsementSection**: On-chain skill endorsements
- **BadgeShowcase**: Achievement NFT badges

## Deployment

Deploy to Vercel:

```bash
npm run build
```

## License

MIT
