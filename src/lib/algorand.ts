import algosdk from "algosdk";

const ALGOD_TOKEN = "";
const ALGOD_SERVER = "https://testnet-api.algonode.cloud";
const ALGOD_PORT = 443;

const INDEXER_TOKEN = "";
const INDEXER_SERVER = "https://testnet-idx.algonode.cloud";
const INDEXER_PORT = 443;

export const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);
export const indexerClient = new algosdk.Indexer(INDEXER_TOKEN, INDEXER_SERVER, INDEXER_PORT);

export const VOTE_TOKEN_ID = 123456789; // Placeholder for actual ASA ID

export const checkTokenBalance = async (address: string, assetId: number) => {
    try {
        const accountInfo = await algodClient.accountInformation(address).do();
        const assets = accountInfo.assets || [];
        const asset = assets.find((a: any) => a['asset-id'] === assetId);
        return asset ? asset.amount : 0;
    } catch (error) {
        console.error("Error checking token balance:", error);
        return 0;
    }
};
