import { ethers } from 'ethers';
import { Token, Pair } from '@uniswap/sdk';

 const tokenA = new Token(1, '0x6B175474E89094C44Da98b954EedeAC495271d0F', 18, 'DAI', 'Dai Stablecoin');
const tokenB = new Token(1, '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', 18, 'WETH', 'Wrapped Ether');

import { TokenAmount } from '@uniswap/sdk';

const pair = new Pair(
  new TokenAmount(tokenA, "1000000000000000000"),  // 1 DAI
  new TokenAmount(tokenB, "2000000000000000000")   // 2 WETH
);

console.log(`Price of ${tokenA.symbol} in ${tokenB.symbol}:`, pair.priceOf(tokenA).toSignificant(6));
console.log(tokenA);
console.log(tokenB);