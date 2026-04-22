const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ProductTransactionFrontend", function () {
  it("creates demo products only once", async function () {
    const contract = await ethers.deployContract("ProductTransactionFrontend");
    await contract.waitForDeployment();

    await contract.seedDemoProducts();
    await contract.seedDemoProducts();

    const products = await contract.getProducts();
    expect(products).to.have.lengthOf(2);
  });
});
