const { ethers } = require("ethers");

async function main() {
//   const provider = new ethers.providers.WebSocketProvider(
//     "wss://mainnet.infura.io/ws/v3/8cc4f02eea1a4d46acc21b12073082d9"
//   );

  provider = ethers.InfuraProvider.getWebSocketProvider("mainnet", "8cc4f02eea1a4d46acc21b12073082d9");

  provider.on("pending", async (txHash) => {
    console.log(`Detected tx: ${txHash}`);
    const tx = await provider.getTransaction(txHash);
    if (tx) {
      console.log(tx);
    }
  });
}

main();

