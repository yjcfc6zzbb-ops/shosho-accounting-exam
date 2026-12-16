const ASSETS = {
  "sleeping-cat": "https://www.innerscene.com/api/library/domestic-cat-curled-asleep-73a8a293/download",
  "bookshelf": "https://www.innerscene.com/api/library/vintage-bookshelf-with-turned-legs-a374ce3a/download",
  "antique-desk": "https://www.innerscene.com/api/library/antique-roll-top-desk-tambour-open-with-pigeonholes-f21eab49/download"
};

export async function onRequestGet({ request }) {
  const key = new URL(request.url).searchParams.get("asset");
  const url = ASSETS[key];
  if (!url) return new Response("Unknown library asset", {
    status: 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
  });
  try {
    const upstream = await fetch(url, {
      redirect: "follow",
      headers: { "user-agent": "ShoshoAcademy/1.0 (3D library scene)" },
      signal: AbortSignal.timeout(20000)
    });
    if (!upstream.ok) return new Response("The public model host returned " + upstream.status, {
      status: 502, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=60" }
    });
    const type = upstream.headers.get("content-type") || "model/gltf-binary";
    if (!type.includes("model") && !type.includes("octet-stream") && !type.includes("binary")) {
      return new Response("The public model host did not return a GLB file", { status: 502 });
    }
    const bytes = new Uint8Array(await upstream.arrayBuffer());
    const magic = new TextDecoder().decode(bytes.subarray(0, 4));
    if (bytes.byteLength < 1000 || bytes.byteLength > 8 * 1024 * 1024 || magic !== "glTF") {
      return new Response("Invalid or oversized GLB asset", { status: 502 });
    }
    return new Response(bytes, {
      status: 200,
      headers: {
        "content-type": "model/gltf-binary",
        "content-length": String(bytes.byteLength),
        "cache-control": "public, max-age=604800, s-maxage=2592000",
        "access-control-allow-origin": "*",
        "x-content-type-options": "nosniff"
      }
    });
  } catch (error) {
    console.error("3D asset proxy failed:", error?.name || "unknown");
    return new Response("Unable to load the public 3D asset", {
      status: 502, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
    });
  }
}

export async function onRequest({ request }) {
  if (request.method !== "GET") return new Response("Method not allowed", { status: 405 });
  return new Response("Method not allowed", { status: 405 });
}
