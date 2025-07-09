const { ethers } = require("ethers");
const { FlashbotsBundleProvider } = require("@flashbots/ethers-provider-bundle");
//https://mainnet.infura.io/v3/8cc4f02eea1a4d46acc21b12073082d9
//https://relay.flashbots.net/
const provider = new ethers.providers.WebSocketProvider('wss://mainnet.infura.io/ws/v3/8cc4f02eea1a4d46acc21b12073082d9');
const wallet = new ethers.Wallet('327676e5a59375270891bebf34ae071bff95d2ba79aca89cf642087115d32dcd', provider);

const flashbotsProvider = await FlashbotsBundleProvider.create(provider, wallet, 'https://relay.flashbots.net');
