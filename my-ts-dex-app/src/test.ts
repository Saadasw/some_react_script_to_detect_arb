/*** 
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
  const provider = ethers.getDefaultProvider("https://mainnet.infura.io/v3/8cc4f02eea1a4d46acc21b12073082d9"); // or use Infura/Alchemy URL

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
***/
/*** 
import { ethers } from "ethers";

// 📝 QuickSwap V2 addresses (Polygon Mainnet)
const FACTORY_ADDRESS = "0x5757371414417b8c6caad45baef941abc7d3ab32";
const ROUTER_ADDRESS = "0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff";

// 📝 ABIs (Uniswap V2 style)
const FACTORY_ABI = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const ROUTER_ABI = [
  "function getAmountsOut(uint amountIn, address[] memory path) external view returns (uint[] memory amounts)"
];

// 📝 Tokens on Polygon
const WETH = "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619"; // bridged ETH
const USDC = "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"; // USDC (6 decimals)

async function main() {
  const provider = new ethers.JsonRpcProvider("https://polygon-rpc.com");

  // Connect to factory + router
  const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
  const router = new ethers.Contract(ROUTER_ADDRESS, ROUTER_ABI, provider);

  // Get pair address
  const pairAddress = await factory.getPair(WETH, USDC);
  console.log(`Pair address for WETH/USDC: ${pairAddress}`);

  // Simulate swap: 1 ETH
  const amountIn = ethers.parseEther("1"); // 1 WETH

  // Path: WETH -> USDC
  const path = [WETH, USDC];

  // Get expected output
  const amountsOut = await router.getAmountsOut(amountIn, path);
  const usdcAmount = amountsOut[1];
  console.log(`For 1 WETH, expected USDC out: ${ethers.formatUnits(usdcAmount, 6)} USDC`);
}

main().catch(console.error);
***/
/*** 
import { ethers } from "ethers";

// BSC Mainnet
const FACTORY_ADDRESS = "0xBCfCcbde45cE874adCB698cC183deBcF17952812";
const ROUTER_ADDRESS = "0x10ED43C718714eb63d5aA57B78B54704E256024E";

// ABIs (simplified Uniswap V2 style)
const FACTORY_ABI = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const ROUTER_ABI = [
  "function getAmountsOut(uint amountIn, address[] calldata path) external view returns (uint[] memory amounts)"
];
const WETH = "0x2170Ed0880ac9A755fd29B2688956BD959F933F8"; // bridged ETH
const USDT = "0x55d398326f99059fF775485246999027B3197955";

// Token addresses on BSC
const WBNB = "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c";
const USDT = "0x55d398326f99059fF775485246999027B3197955"; // 18 decimals in smart contract, 6 decimals UI

async function main() {
  const provider = new ethers.JsonRpcProvider("https://bsc-dataseed.binance.org");

  const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
  const router = new ethers.Contract(ROUTER_ADDRESS, ROUTER_ABI, provider);

  // Get pair address
  const pairAddress = await factory.getPair(WETH, USDT);
  console.log(`Pair address for WBNB/USDT: ${pairAddress}`);

  // Simulate swap: 1 WBNB
  const amountIn = ethers.parseEther("1"); // 1 BNB = 1e18

  const path = [WETH, USDT];

  // Estimate output
  const amountsOut = await router.getAmountsOut(amountIn, path);
  const usdtOut = amountsOut[1];

  console.log(`For 1 WBNB, expected USDT out: ${ethers.formatUnits(usdtOut, 18)} USDT`);
}

main().catch(console.error);

***/
/***
import { ethers } from "ethers";

// 📝 Uniswap V2 addresses (Ethereum Mainnet)
const FACTORY_ADDRESS_ETHEREUM = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";
const ROUTER_ADDRESS_ETHEREUM = "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D";
const WETHe = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";
const USDCe = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
const eURL = "https://mainnet.infura.io/v3/8cc4f02eea1a4d46acc21b12073082d9";
// BSC Mainnet
const FACTORY_ADDRESS_BSC = "0xBCfCcbde45cE874adCB698cC183deBcF17952812";
const ROUTER_ADDRESS_BSC = "0x10ED43C718714eb63d5aA57B78B54704E256024E";
const WETHb = "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619"; // bridged ETH
const USDCb = "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"; // USDC (6 decimals)
const bURL = "https://bsc-dataseed.binance.org";
// 📝 QuickSwap V2 addresses (Polygon Mainnet)
const FACTORY_ADDRESS_POLYGON = "0x5757371414417b8c6caad45baef941abc7d3ab32";
const ROUTER_ADDRESS_POLYGON = "0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff";
const WETHp = "0x2170Ed0880ac9A755fd29B2688956BD959F933F8"; // bridged ETH
const USDTp = "0x55d398326f99059fF775485246999027B3197955";
const pURL = "https://polygon-rpc.com";



// Main function with typed arguments
async function simulateSwap(
  providerLink: string,
  tokenIn: string,
  tokenOut: string,
  decimals: number = 18,
  FACTORY_ADDRESS: string,
  ROUTER_ADDRESS: string
): Promise<void> {
  const provider = new ethers.JsonRpcProvider(providerLink);
const FACTORY_ABI = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const ROUTER_ABI = [
  "function getAmountsOut(uint amountIn, address[] memory path) external view returns (uint[] memory amounts)"
];
  const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
  const router = new ethers.Contract(ROUTER_ADDRESS, ROUTER_ABI, provider);

  const pairAddress: string = await factory.getPair(tokenIn, tokenOut);
  console.log(`Pair address for ${tokenIn}/${tokenOut}: ${pairAddress}`);

  const amountIn = ethers.parseEther("1"); // Simulate 1 tokenIn

  const path: string[] = [tokenIn, tokenOut];

  const amountsOut: ethers.BigNumberish[] = await router.getAmountsOut(amountIn, path);
  const outAmount = amountsOut[1];

  console.log(
    `For 1 ${tokenIn}, expected ${tokenOut} out: ${ethers.formatUnits(outAmount, decimals)} tokens`
  );
}

simulateSwap(eURL, WETHe, USDCe, 18, FACTORY_ADDRESS_ETHEREUM, ROUTER_ADDRESS_ETHEREUM).catch(console.error);
simulateSwap(bURL, WETHb, USDCb, 6, FACTORY_ADDRESS_BSC, ROUTER_ADDRESS_BSC).catch(console.error);
simulateSwap(pURL, WETHp, USDTp, 6, FACTORY_ADDRESS_POLYGON, ROUTER_ADDRESS_POLYGON).catch(console.error);

***/
import { ethers } from "ethers";

// --- ABIs ---
const FACTORY_ABI = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const ROUTER_ABI = [
  "function getAmountsOut(uint amountIn, address[] calldata path) external view returns (uint[] memory amounts)"
];

// --- Ethereum Mainnet ---
const FACTORY_ADDRESS_ETH = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";
const ROUTER_ADDRESS_ETH = "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D";
const WETH_ETH = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";
const USDC_ETH = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
const ETH_RPC = "https://mainnet.infura.io/v3/8cc4f02eea1a4d46acc21b12073082d9";

// --- BSC Mainnet ---
const FACTORY_ADDRESS_BSC = "0xBCfCcbde45cE874adCB698cC183deBcF17952812";
const ROUTER_ADDRESS_BSC = "0x10ED43C718714eb63d5aA57B78B54704E256024E";
const WETH_BSC = "0x2170Ed0880ac9A755fd29B2688956BD959F933F8"; // bridged ETH
const USDC_BSC = "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d"; // Binance-Peg USDC
const BSC_RPC = "https://bsc-dataseed.binance.org";

// --- Polygon Mainnet ---
const FACTORY_ADDRESS_POLY = "0x5757371414417b8c6caad45baef941abc7d3ab32";
const ROUTER_ADDRESS_POLY = "0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff";
const WETH_POLY = "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619"; // WETH on Polygon
const USDC_POLY = "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"; // USDC (6 decimals)
const POLY_RPC = "https://polygon-rpc.com";

// --- Main function ---
async function simulateSwap(
  flag : string,
  providerLink: string,
  tokenIn: string,
  tokenOut: string,
  decimals: number,
  FACTORY_ADDRESS: string,
  ROUTER_ADDRESS: string
): Promise<void> {
  const provider = new ethers.JsonRpcProvider(providerLink);
  const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
  const router = new ethers.Contract(ROUTER_ADDRESS, ROUTER_ABI, provider);

  const pairAddress = await factory.getPair(tokenIn, tokenOut);
  if (pairAddress === ethers.ZeroAddress) {
    console.log(`No liquidity pool found for ${tokenIn} / ${tokenOut}`);
    return;
  }

  const amountIn = ethers.parseEther("1");

  const path = [tokenIn, tokenOut];

  const amountsOut = await router.getAmountsOut(amountIn, path);
  const outAmount = amountsOut[1];

  console.log(
    `${flag} For 1 token of ${tokenIn}, expected ${tokenOut} out: ${ethers.formatUnits(outAmount, decimals)}`
  );
}

// 🧪 Run simulations
simulateSwap('ethereum net -> ', ETH_RPC, WETH_ETH, USDC_ETH, 6, FACTORY_ADDRESS_ETH, ROUTER_ADDRESS_ETH).catch(console.error);
simulateSwap('binance net -> ', BSC_RPC, WETH_BSC, USDC_BSC, 18, FACTORY_ADDRESS_BSC, ROUTER_ADDRESS_BSC).catch(console.error);
simulateSwap('polygon net -> ', POLY_RPC, WETH_POLY, USDC_POLY, 6, FACTORY_ADDRESS_POLY, ROUTER_ADDRESS_POLY).catch(console.error);
