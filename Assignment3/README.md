# Assignment 3 - Web Interface + MetaMask

## Purpose

This assignment connects a browser-based frontend to a Solidity smart contract using MetaMask and Ethers.js.

## Features

- Connect wallet
- Display products from the blockchain
- Buy a product
- Seed demo products for quick testing

## How the Frontend Connects

- The frontend uses `ethers.BrowserProvider(window.ethereum)` to communicate with MetaMask.
- After the wallet is connected, Ethers.js creates a signer and contract instance.
- The frontend reads products using `getProducts()` and sends transactions using `buyProduct(productId)`.

## Files Included

- `contracts/ProductTransactionFrontend.sol`
- `scripts/deploy.js`
- `frontend/index.html`
- `frontend/styles.css`
- `frontend/app.js`

## How to Run

1. Install dependencies:

```bash
npm install
```

2. Start the local blockchain:

```bash
npx hardhat node
```

3. Deploy the contract in another terminal:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

4. Copy the deployed contract address into `frontend/app.js` and replace:

```js
const contractAddress = "0xYourDeployedContractAddress";
```

5. Serve the frontend:

```bash
npm run serve:frontend
```

6. Open `http://127.0.0.1:3000`

## MetaMask Usage

- Import a local Hardhat account into MetaMask.
- Connect MetaMask to `http://127.0.0.1:8545`.
- Approve connection requests from the frontend.
- Confirm the buy transaction in MetaMask.

## Screenshot Placeholder

Add screenshots to `screenshots/`, for example:

- `screenshots/wallet-connected.png`
- `screenshots/product-list.png`
- `screenshots/buy-transaction.png`

