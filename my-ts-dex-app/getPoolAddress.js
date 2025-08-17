const { ethers } = require("ethers");

const factoryAddress = "0xBCfCcbde45cE874adCB698cC183deBcF17952812";
const factoryABI = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const provider = new ethers.providers.JsonRpcProvider("https://bsc-dataseed.binance.org/");
const factoryContract = new ethers.Contract(factoryAddress, factoryABI, provider);

async function getPoolAddress(tokenA, tokenB) {
  const pairAddress = await factoryContract.getPair(tokenA, tokenB);
  console.log(`Pool address for tokens: ${pairAddress}`);
}

const WBNB = "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c";
const BUSD = "0xe9e7cea3dedca5984780bafc599bd69add087d56";

getPoolAddress(WBNB, BUSD);
