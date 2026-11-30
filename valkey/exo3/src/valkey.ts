import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await valkey.del(["stream:events"]);

// 1. et 2. deux evenements avec type et productId
await valkey.xadd("stream:events", [
  ["type", "product.updated"],
  ["productId", "product:1"],
]);
await valkey.xadd("stream:events", [
  ["type", "product.updated"],
  ["productId", "product:2"],
]);

// 3. lecture depuis 0-0
const result = await valkey.xread({
  "stream:events": "0-0",
});

// 4. resultat brut
console.dir(result, { depth: null });

valkey.close();
