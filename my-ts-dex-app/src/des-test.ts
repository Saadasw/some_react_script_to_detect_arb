// dex-arbitrage.ts
import { ethers } from "ethers";

class DexHandler {
  private provider: ethers.Provider;
  private factoryAddress: string;

  constructor(provider: ethers.Provider, factory: string) {
    this.provider = provider;
    this.factoryAddress = factory;
  }

  async getPairAddress(tokenA: string, tokenB: string): Promise<string> {
    const factoryAbi = [
      "function getPair(address tokenA, address tokenB) external view returns (address pair)"
    ];
    const factory = new ethers.Contract(this.factoryAddress, factoryAbi, this.provider);
    return await factory.getPair(tokenA, tokenB);
  }

  async getPairReserves(tokenA: string, tokenB: string): Promise<[bigint, bigint]> {
    const pairAddress = await this.getPairAddress(tokenA, tokenB);
    if (pairAddress === ethers.ZeroAddress) throw new Error("Pair does not exist");

    const pairContract = new ethers.Contract(
      pairAddress,
      ["function getReserves() view returns (uint112, uint112, uint32)"],
      this.provider
    );

    const [reserve0, reserve1] = await pairContract.getReserves();
    return [reserve0, reserve1];
  }

  static calculateOptimalArbitrage(reservesA: [bigint, bigint], reservesB: [bigint, bigint]): bigint {
    const priceA = Number(reservesA[0]) / Number(reservesA[1]);
    const priceB = Number(reservesB[0]) / Number(reservesB[1]);

    console.log(`Price A (DEX1): ${priceA}`);
    console.log(`Price B (DEX2): ${priceB}`);

    const diff = Math.abs(priceA - priceB) / priceA;
    console.log(`Price difference: ${(diff * 100).toFixed(2)}%`);

    if (diff > 0.01) {
      return ethers.parseEther("1"); // Arbitrage opportunity
    }

    return ethers.parseEther("0"); // No arbitrage
  }
}

async function main() {
  const provider = ethers.getDefaultProvider("https://mainnet.infura.io/v3/8cc4f02eea1a4d46acc21b12073082d9");

  // ✅ Uniswap V2
  const uniFactory = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";
  const uni = new DexHandler(provider, uniFactory);

  // ✅ Sushiswap
  const sushiFactory = "0xC0AEe478e3658e2610c5F7A4A2E1777cE9e4f2Ac";
  
  const sushi = new DexHandler(provider, sushiFactory);

  // ✅ Tokens
  const WETH = ethers.getAddress("0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2");


  const USDC = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";

  console.log("Fetching Uniswap V2 reserves...");
  const uniReserves = await uni.getPairReserves(WETH, USDC);
  console.log(`Uniswap V2 reserves: ${uniReserves[0].toString()} / ${uniReserves[1].toString()}`);

  console.log("Fetching Sushiswap reserves...");
  const sushiReserves = await sushi.getPairReserves(WETH, USDC);
  console.log(`Sushiswap reserves: ${sushiReserves[0].toString()} / ${sushiReserves[1].toString()}`);

  // 💡 Compare for arbitrage opportunity
  const optimalTrade = DexHandler.calculateOptimalArbitrage(uniReserves, sushiReserves);
  console.log(`\n📊 Optimal arbitrage trade amount (wei): ${optimalTrade.toString()}`);
}

main().catch(console.error);
