import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy DatingPlatform
  console.log("\nDeploying DatingPlatform...");
  const DatingPlatform = await ethers.getContractFactory("DatingPlatform");
  const datingPlatform = await DatingPlatform.deploy();
  await datingPlatform.waitForDeployment();
  const datingPlatformAddress = await datingPlatform.getAddress();
  console.log("DatingPlatform deployed to:", datingPlatformAddress);

  // Deploy MatchEngine
  console.log("\nDeploying MatchEngine...");
  const MatchEngine = await ethers.getContractFactory("MatchEngine");
  const matchEngine = await MatchEngine.deploy();
  await matchEngine.waitForDeployment();
  const matchEngineAddress = await matchEngine.getAddress();
  console.log("MatchEngine deployed to:", matchEngineAddress);

  // Deploy ProfileManager
  console.log("\nDeploying ProfileManager...");
  const ProfileManager = await ethers.getContractFactory("ProfileManager");
  const profileManager = await ProfileManager.deploy();
  await profileManager.waitForDeployment();
  const profileManagerAddress = await profileManager.getAddress();
  console.log("ProfileManager deployed to:", profileManagerAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("DATING_PLATFORM:", datingPlatformAddress);
  console.log("MATCH_ENGINE:", matchEngineAddress);
  console.log("PROFILE_MANAGER:", profileManagerAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`DATING_PLATFORM_ADDRESS=${datingPlatformAddress}`);
  console.log(`MATCH_ENGINE_ADDRESS=${matchEngineAddress}`);
  console.log(`PROFILE_MANAGER_ADDRESS=${profileManagerAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });