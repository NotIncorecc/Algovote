# Crypoforge - Algorand-based Decentralized Voting System

Crypoforge is a production-ready prototype for a transparent, tamper-proof voting system built on the Algorand blockchain. Designed for scenarios like student council elections, it ensures every vote is immutable, verifiable, and fast.

## 🚀 Vision
In a world where trust in centralized systems is declining, Crypoforge provides a **trustless democracy** platform. By leveraging Algorand's Pure Proof of Stake (PPoS), we offer instant finality and absolute security for digital elections.

## ✨ Features
- **Futuristic Web3 UI**: A sleek, high-performance interface built with Next.js, Tailwind CSS, and Orbitron typography.
- **Pera Wallet Integration**: Secure, industry-standard wallet connection for authentication.
- **Token-Gated Elections**: Only users holding the specific `CAMPUS_VOTE_TOKEN` (ASA) can access the voting dashboard.
- **Real-Time On-Chain Tally**: Live dashboard that reads directly from the Algorand ledger for tamper-proof results.
- **Instant Finality**: Votes are confirmed in under 3 seconds.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Design System**: [UI UX Pro Max](https://uupm.cc) (Futuristic/Data-Dense)
- **Web3**: `@perawallet/connect`, `algosdk`
- **Network**: Algorand TestNet

## 📋 Prerequisites
- Node.js 18+
- Pera Wallet App (Mobile or Web)
- Pera Wallet set to **TestNet**
- Some TestNet ALGO for transaction fees (get from [Algorand Faucet](https://bank.testnet.algorand.network/))

## 📦 Getting Started

1. **Clone and Install**:
```bash
npm install
```

2. **Configure Algosdk**:
Update `src/lib/algorand.ts` with your specific Asset ID if needed.

3. **Run Dev Server**:
```bash
npm run dev
```

4. **Mint Voting Tokens (Admin)**:
Use the provided script to mint your custom ASA on TestNet:
```bash
node scripts/mint_token.js
```
*Note: Update the mnemonic in the script before running.*

## 🗳️ Voting Flow
1. **Connect**: Student connects their Pera Wallet.
2. **Verify**: App checks for the presence of `CAMPUS_VOTE_TOKEN`.
3. **Vote**: Student selects a candidate, triggering a transaction that moves their token to the candidate's address.
4. **Finalize**: The result is updated instantly on the public dashboard.

## 📜 License
MIT License - Developed for the future of governance.
