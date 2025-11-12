import { createThirdwebClient, getContract, readContract, prepareContractCall } from "thirdweb";
import { base } from "thirdweb/chains";

export const runtime = "edge";
export const dynamic = "force-dynamic";

type FrameRequest = {
  untrustedData?: {
    address?: `0x${string}`;
  };
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as FrameRequest;
    const receiver = body?.untrustedData?.address;
    if (!receiver) {
      return Response.json({ error: "Missing wallet address from frame" }, { status: 400 });
    }

    const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID || process.env.THIRDWEB_CLIENT_ID;
    const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || process.env.CONTRACT_ADDRESS;
    const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID || process.env.CHAIN_ID || 8453);
    if (!clientId || !contractAddress) {
      return Response.json({ error: "Missing env vars" }, { status: 400 });
    }

    const client = createThirdwebClient({ clientId });
    const contract = getContract({ client, address: contractAddress as `0x${string}`, chain: base });

    // get active claim condition -> price & currency
    const conditionId = await readContract({
      contract,
      method: "function getActiveClaimConditionId() view returns (uint256)",
      params: []
    }) as bigint;

    const cond = await readContract({
      contract,
      method: "function getClaimConditionById(uint256 _conditionId) view returns (uint256 startTimestamp,uint256 maxClaimableSupply,uint256 supplyClaimed,uint256 quantityLimitPerWallet,bytes32 merkleRoot,uint256 pricePerToken,address currency,string metadata)",
      params: [conditionId]
    }) as unknown as any[];

    const pricePerToken = cond[5] as bigint;
    const currency = cond[6] as `0x${string}`;

    const allowlistProof = {
      proof: [] as `0x${string}`[],
      quantityLimitPerWallet: 0n,
      pricePerToken: 0n,
      currency: "0x0000000000000000000000000000000000000000" as `0x${string}`,
      startTimestamp: 0n,
      endTimestamp: 0n,
      uid: "0x0000000000000000000000000000000000000000000000000000000000000000" as `0x${string}`
    };

    const quantity = 1n;
    const prepared = await prepareContractCall({
      contract,
      method: "function claim(address _receiver, uint256 _quantity, address _currency, uint256 _pricePerToken, (bytes32[] proof,uint256 quantityLimitPerWallet,uint256 pricePerToken,address currency,uint256 startTimestamp,uint256 endTimestamp,bytes32 uid) _allowlistProof, bytes _data) payable",
      params: [receiver, quantity, currency, pricePerToken, allowlistProof, "0x"],
      value: pricePerToken * quantity,
    });

    return Response.json({
      chainId: `eip155:${chainId}`,
      method: "eth_sendTransaction",
      params: [
        {
          to: prepared.to,
          data: prepared.data,
          value: prepared.value ? `0x${prepared.value.toString(16)}` : "0x0",
        }
      ]
    });
  } catch (e:any) {
    return Response.json({ error: e?.message || "tx error" }, { status: 500 });
  }
}
