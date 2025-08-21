const { ethers } = require("hardhat");
async function main() {
const contractAddress = "0x5e3b2E854576a525e9F113e245C9BB5347060080";
const HelloCore = await ethers.getContractAt("HelloCore",
contractAddress);
console.log("Message:", await HelloCore.message());
const tx = await HelloCore.setMessage("Core is awesome!");
await tx.wait();
console.log("Updated message:", await HelloCore.message());
}
main().catch((error) => {
console.error(error);
process.exitCode = 1;
});