const algosdk = require('algosdk');

const ALGOD_SERVER = "https://testnet-api.algonode.cloud";
const ALGOD_PORT = 443;
const ALGOD_TOKEN = "";

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

// Replace with your wallet mnemonic (Keep this private!)
const creatorMnemonic = "YOUR_SENDER_MNEMONIC_HERE";
const creatorAccount = algosdk.mnemonicToSecretKey(creatorMnemonic);

async function createVoteToken() {
    try {
        const params = await algodClient.getTransactionParams().do();

        const assetName = "CAMPUS_VOTE_TOKEN";
        const unitName = "CVP";
        const totalIssuance = 1000; // Total students
        const decimals = 0; // Each student gets 1 whole token

        const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
            from: creatorAccount.addr,
            total: totalIssuance,
            decimals: decimals,
            assetName: assetName,
            unitName: unitName,
            assetURL: "https://crypoforge.io/metadata",
            assetMetadataHash: undefined,
            defaultFrozen: false,
            freeze: undefined,
            manager: creatorAccount.addr,
            reserve: creatorAccount.addr,
            clawback: undefined,
            suggestedParams: params,
        });

        const signedTxn = txn.signTxn(creatorAccount.sk);
        const { txId } = await algodClient.sendRawTransaction(signedTxn).do();

        console.log("Transaction ID:", txId);

        const ptx = await algosdk.waitForConfirmation(algodClient, txId, 4);
        console.log("Token Created! Asset ID:", ptx['asset-index']);
    } catch (err) {
        console.error("Error creating token:", err);
    }
}

createVoteToken();
