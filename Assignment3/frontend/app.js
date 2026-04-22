const contractAddress = "0xYourDeployedContractAddress";

const contractAbi = [
  "function getProducts() view returns (tuple(uint256 id,string name,uint256 price,address seller,address buyer,bool isSold)[])",
  "function buyProduct(uint256 productId) payable",
  "function seedDemoProducts()"
];

const walletAddressLabel = document.getElementById("walletAddress");
const networkNameLabel = document.getElementById("networkName");
const statusMessageLabel = document.getElementById("statusMessage");
const productList = document.getElementById("productList");
const connectWalletButton = document.getElementById("connectWalletButton");
const seedProductsButton = document.getElementById("seedProductsButton");

let browserProvider;
let signer;
let productContract;

function setStatus(message) {
  statusMessageLabel.textContent = message;
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus("MetaMask is not installed. Please install the extension first.");
    return;
  }

  try {
    browserProvider = new ethers.BrowserProvider(window.ethereum);
    await browserProvider.send("eth_requestAccounts", []);
    signer = await browserProvider.getSigner();
    productContract = new ethers.Contract(contractAddress, contractAbi, signer);

    const address = await signer.getAddress();
    const network = await browserProvider.getNetwork();

    walletAddressLabel.textContent = address;
    networkNameLabel.textContent = `${network.name} (${network.chainId})`;
    setStatus("Wallet connected successfully.");

    await loadProducts();
  } catch (error) {
    console.error(error);
    setStatus("Wallet connection failed. Check MetaMask permissions.");
  }
}

async function loadProducts() {
  if (!productContract) {
    productList.innerHTML = "<p>Connect MetaMask to load products.</p>";
    return;
  }

  try {
    const products = await productContract.getProducts();

    if (products.length === 0) {
      productList.innerHTML = "<p>No products found yet. Click 'Seed Demo Products' to add sample items.</p>";
      return;
    }

    productList.innerHTML = "";

    for (const product of products) {
      const card = document.createElement("article");
      card.className = "product-card";

      const title = document.createElement("h3");
      title.textContent = product.name;

      const price = document.createElement("p");
      price.textContent = `Price: ${ethers.formatEther(product.price)} ETH`;

      const seller = document.createElement("p");
      seller.textContent = `Seller: ${product.seller}`;

      const state = document.createElement("p");
      state.className = product.isSold ? "sold" : "";
      state.textContent = product.isSold ? "Status: Sold" : "Status: Available";

      const buyButton = document.createElement("button");
      buyButton.textContent = "Buy Product";
      buyButton.disabled = product.isSold;
      buyButton.addEventListener("click", () => buyProduct(Number(product.id), product.price));

      card.append(title, price, seller, state, buyButton);
      productList.appendChild(card);
    }
  } catch (error) {
    console.error(error);
    setStatus("Unable to load products. Verify the contract address and network.");
  }
}

async function buyProduct(productId, price) {
  try {
    setStatus(`Submitting transaction for product #${productId}...`);
    const transaction = await productContract.buyProduct(productId, { value: price });
    await transaction.wait();
    setStatus(`Product #${productId} purchased successfully.`);
    await loadProducts();
  } catch (error) {
    console.error(error);
    setStatus("Purchase failed. Confirm you are on the correct network and have enough ETH/POL.");
  }
}

async function seedProducts() {
  if (!productContract) {
    setStatus("Connect MetaMask before seeding demo products.");
    return;
  }

  try {
    const transaction = await productContract.seedDemoProducts();
    await transaction.wait();
    setStatus("Demo products added successfully.");
    await loadProducts();
  } catch (error) {
    console.error(error);
    setStatus("Unable to seed products. They may already exist.");
  }
}

connectWalletButton.addEventListener("click", connectWallet);
seedProductsButton.addEventListener("click", seedProducts);

if (window.ethereum) {
  window.ethereum.on("accountsChanged", connectWallet);
  window.ethereum.on("chainChanged", () => window.location.reload());
}

loadProducts();

