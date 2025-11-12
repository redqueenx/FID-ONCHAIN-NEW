# FID Onchain – Farcaster Mini App (Frame)

## What you got
- `/app/api/frame/route.ts` → Frame metadata (HTML meta tags, vNext)
- `/app/api/tx/route.ts` → Returns a prepared transaction for claim() on your Drop (Base)
- `/app/page.tsx` → Web fallback page (nice to share outside Warpcast)
- `/public/fid.png` → Your frame image (already included)

## Env (Vercel → Project Settings → Environment Variables)
- `NEXT_PUBLIC_THIRDWEB_CLIENT_ID` = 25c6e713e4b2666dda286945ac1501b8
- `NEXT_PUBLIC_CONTRACT_ADDRESS` = 0xf393a0Ee23c9E993a6Da4135798c65d9cEE1368c
- `NEXT_PUBLIC_CHAIN_ID` = 8453

(You can also add non-public mirrors: `THIRDWEB_CLIENT_ID`, `CONTRACT_ADDRESS`, `CHAIN_ID`)

## Deploy
```
npm install
npm run dev
# then Deploy to Vercel
```
Frame URL after deploy:
`https://<your-domain>.vercel.app/api/frame`

In Warpcast:
Paste the Frame URL into a cast. The button triggers a tx from `/api/tx` to mint 1 NFT.
