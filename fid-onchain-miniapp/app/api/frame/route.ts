export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const image = `${origin}/fid.png`;

  const html = `<!DOCTYPE html>
  <html>
    <head>
      <meta property="og:title" content="FID Onchain — Mint" />
      <meta property="og:image" content="${image}" />

      <meta name="fc:frame" content="vNext" />
      <meta name="fc:frame:image" content="${image}" />
      <meta name="fc:frame:button:1" content="Mint Your FID Onchain" />
      <meta name="fc:frame:button:1:action" content="tx" />
      <meta name="fc:frame:button:1:target" content="${origin}/api/tx" />
      <meta name="fc:frame:post_url" content="${origin}/api/frame" />
    </head>
    <body style="background:#000;color:#fff;font-family:Inter,system-ui">
      FID Onchain Frame
    </body>
  </html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
    status: 200
  });
}
