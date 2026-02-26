# Supply Chain Management DApp

A decentralized application (DApp) for transparent and secure supply chain management using blockchain technology.

## Purpose
Track products across the supply chain transparently and securely using Ethereum smart contracts and a React.js frontend.

## Features
- Register new products on the blockchain
- View all registered products
- Update product status
- Connect and interact with MetaMask wallet
- Owner-only access for product registration and updates

## Project Structure
```
Blockchain2/
│
├── contracts/           # Solidity smart contracts
│   └── SupplyChain.sol
│
├── scripts/             # Hardhat deployment scripts
│   └── deploy.js
│
├── frontend/            # React.js frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── ...
│   └── package.json
│
├── hardhat.config.js    # Hardhat config
├── README.md
└── package.json         # For Hardhat/Node.js
```

## Getting Started
Instructions for setup, compilation, deployment, and running the frontend will be provided as the project is developed.

## Backend (Hardhat) Setup

### 1. Install Dependencies

```
npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers dotenv
```

### 2. Compile the Smart Contract

```
npx hardhat compile
```

### 3. Start Local Blockchain (in a new terminal)

```
npx hardhat node
```

### 4. Deploy the Contract

Open a new terminal and run:

```
npx hardhat run scripts/deploy.js --network localhost
```

The deployed contract address will be printed in the terminal. Save this address for use in the frontend.

---

# Complete Setup & Usage Instructions

## 1. Prerequisites
- **Node.js** and **npm** installed
- **MetaMask** browser extension installed

## 2. Backend (Hardhat) Setup

### a. Install Dependencies
In the project root:
```bash
npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers dotenv
```

### b. Compile the Smart Contract
```bash
npx hardhat compile
```

### c. Start a Local Ethereum Blockchain
```bash
npx hardhat node
```

### d. Deploy the Smart Contract
Open a new terminal (keep the node running) and run:
```bash
npx hardhat run scripts/deploy.js --network localhost
```
- The deployed contract address will be printed. **Copy this address!**

---

## 3. Frontend (React) Setup

### a. Install Dependencies
Go to the `frontend` folder:
```bash
cd frontend
npm install react react-dom ethers
npm install react-scripts # if not already present
```

### b. Configure Contract Address
- In `frontend/src/App.js`, find the line:
  ```js
  const deployedAddress = contractAddress || 'PASTE_DEPLOYED_CONTRACT_ADDRESS_HERE';
  ```
- Replace `'PASTE_DEPLOYED_CONTRACT_ADDRESS_HERE'` with your deployed contract address from the previous step.

### c. Start the Frontend
```bash
npm start
```
- The app will run at [http://localhost:3000](http://localhost:3000)

---

## 4. Using the DApp

1. **Connect MetaMask**: Click "Connect MetaMask" in the app. Approve the connection in your MetaMask popup.
2. **Register Product**: (Owner only) Fill out the form and submit. Wait for transaction confirmation.
3. **View Products**: See all products registered on the blockchain.
4. **Update Status**: (Owner only) Enter a product ID and new status, then submit. Wait for confirmation.
5. **Transaction Feedback**: All actions show real-time status and errors if any.

---

## 5. Notes
- Only the contract owner (the account that deployed the contract) can register or update products.
- All data is stored on the blockchain and is immutable/auditable.
- For a real deployment, you can deploy to a testnet (like Goerli) and update the network config and contract address accordingly.

---

## 6. Project Structure (Recap)
```
Blockchain2/
├── contracts/           # Solidity smart contracts
│   └── SupplyChain.sol
├── scripts/             # Hardhat deployment scripts
│   └── deploy.js
├── frontend/            # React.js frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── SupplyChainABI.json
│   │   └── ...
│   └── package.json
├── hardhat.config.js    # Hardhat config
├── README.md
└── package.json         # For Hardhat/Node.js
```

---

## 7. Troubleshooting
- **MetaMask not connecting?** Make sure you're on the correct network (localhost:8545) and have accounts imported from Hardhat.
- **Contract not found?** Double-check the contract address in the frontend matches the deployed address.
- **Transaction errors?** Only the owner can register/update. Check your MetaMask account.

---

**Enjoy your decentralized supply chain management DApp!** 