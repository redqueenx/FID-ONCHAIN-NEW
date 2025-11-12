'use client';

import { ThirdwebProvider, ConnectWallet, Web3Button } from "@thirdweb-dev/react";
import { Base } from "@thirdweb-dev/chains";
import Image from "next/image";
import { useState } from "react";

const CONTRACT = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || process.env.CONTRACT_ADDRESS;

export default function Home() {
  const [status, setStatus] = useState<string | null>(null);

  return (
    <ThirdwebProvider activeChain={Base} clientId={process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID}>
      <main style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        background: "radial-gradient(circle at top, #1a0033 0%, #000 70%)",
        color: "white",
        fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial"
      }}>
        <h1 style={{fontSize: "2rem", letterSpacing: "0.5px"}}>Mint Your FID Onchain</h1>
        <p style={{opacity: 0.75, marginTop: 4}}>Base • Contract: {String(CONTRACT).slice(0,6)}…{String(CONTRACT).slice(-4)}</p>

        <div style={{marginTop: 20, boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)", borderRadius: 20, overflow: "hidden"}}>
          <Image src="/fid.png" alt="FID Onchain" width={360} height={360} />
        </div>

        <div style={{marginTop: 18}}>
          <ConnectWallet theme="dark" btnTitle="Connect Wallet" />
        </div>

        <div style={{marginTop: 14}}>
          <Web3Button
            contractAddress={CONTRACT!}
            action={async (contract) => {
              setStatus("Minting...");
              await contract.erc721.claim(1);
              setStatus("✅ Minted!");
            }}
            onError={(err) => setStatus(`❌ ${err.message}`)}
          >
            Mint Your FID Onchain
          </Web3Button>
        </div>

        {status && <div style={{marginTop: 12, opacity: 0.9}}>{status}</div>}

      </main>
    </ThirdwebProvider>
  );
}
