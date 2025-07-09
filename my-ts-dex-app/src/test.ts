import { ethers } from "ethers";

// 📝 Uniswap V2 addresses (Ethereum Mainnet)
const FACTORY_ADDRESS = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";
const ROUTER_ADDRESS = "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D";

// 📝 ABIs (minimal for our purposes)
const FACTORY_ABI = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const ROUTER_ABI = [
  "function getAmountsOut(uint amountIn, address[] memory path) external view returns (uint[] memory amounts)"
];

// 📝 Example tokens
const WETH = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";
const USDC = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";

async function main() {
  const provider = ethers.getDefaultProvider("mainnet"); // or use Infura/Alchemy URL

  // Connect to factory + router
  const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
  const router = new ethers.Contract(ROUTER_ADDRESS, ROUTER_ABI, provider);

  // Get pair address
  const pairAddress = await factory.getPair(WETH, USDC);
  console.log(`Pair address for WETH/USDC: ${pairAddress}`);

  // Simulate swap: 1 ETH worth in wei
  const amountIn = ethers.parseEther("1");

  // Path: WETH -> USDC
  const path = [WETH, USDC];

  // Get amounts out
  const amountsOut = await router.getAmountsOut(amountIn, path);
  console.log(`For 1 WETH, expected USDC out: ${ethers.formatUnits(amountsOut[1], 6)} USDC`);
}

main().catch(console.error);
