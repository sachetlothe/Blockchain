const hre = require("hardhat");

async function main() {
  const contract = await hre.ethers.deployContract("ProductTransactionFrontend");
  await contract.waitForDeployment();

  console.log("ProductTransactionFrontend deployed to:", await contract.getAddress());
  console.log("Update frontend/app.js with this address before opening the UI.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

