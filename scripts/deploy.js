// scripts/deploy.js
// Script to deploy the SupplyChain contract

async function main() {
  // Get the contract factory
  const SupplyChain = await ethers.getContractFactory("SupplyChain");

  // Deploy the contract
  const supplyChain = await SupplyChain.deploy();

  // Wait for deployment to finish
  await supplyChain.deployed();

  console.log("SupplyChain deployed to:", supplyChain.address);
}

// Run the script
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  }); 