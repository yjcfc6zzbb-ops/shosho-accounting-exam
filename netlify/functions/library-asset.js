const ASSETS = {
  "sleeping-cat": "https://www.innerscene.com/api/library/domestic-cat-curled-asleep-73a8a293/download",
  "bookshelf": "https://www.innerscene.com/api/library/vintage-bookshelf-with-turned-legs-a374ce3a/download",
  "antique-desk": "https://www.innerscene.com/api/library/antique-roll-top-desk-tambour-open-with-pigeonholes-f21eab49/download"
};

exports.handler = async (event) => {
  const key = event.queryStringParameters?.asset;
  const url = ASSETS[key];
  if (!url) return { statusCode: 404, headers: { "content-type": "text/plain; charset=utf-8" }, body: "Unknown library asset" };
  try {
    const upstream = await fetch(url, { redirect: "follow", headers: { "user-agent": "ShoshoAcademy/1.0 (3D library scene)" } });
    if (!upstream.ok) return { statusCode: 502, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=60" }, body: "The public model host returned " + upstream.status };
    const type = upstream.headers.get("content-type") || "model/gltf-binary";
    if (!type.includes("model") && !type.includes("octet-stream") && !type.includes("binary")) {
      return { statusCode: 502, headers: { "content-type": "text/plain; charset=utf-8" }, body: "The public model host did not return a GLB file" };
    }
    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (bytes.length < 1000 || bytes.length > 8 * 1024 * 1024 || bytes.toString("ascii", 0, 4) !== "glTF") {
      return { statusCode: 502, headers: { "content-type": "text/plain; charset=utf-8" }, body: "Invalid or oversized GLB asset" };
    }
    return {
      statusCode: 200,
      isBase64Encoded: true,
      headers: {
        "content-type": "model/gltf-binary",
        "cache-control": "public, max-age=604800, s-maxage=2592000",
        "access-control-allow-origin": "*",
        "x-content-type-options": "nosniff"
      },
      body: bytes.toString("base64")
    };
  } catch (error) {
    return { statusCode: 502, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }, body: "Unable to load the public 3D asset: " + String(error?.message || error).slice(0, 180) };
  }
};
