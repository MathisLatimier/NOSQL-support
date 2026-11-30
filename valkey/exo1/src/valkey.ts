import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

// 1. Nombre de vues d'un produit -> String (compteur)
await valkey.incr("product:1:views");
console.log("vues :", await valkey.get("product:1:views"));

// 2. Champs d'une session utilisateur -> Hash
await valkey.hset("session:abc", { userId: "user:1", role: "customer" });
console.log("session :", await valkey.hgetall("session:abc"));

// 3. 20 derniers produits consultes -> List
await valkey.lpush("user:1:recent", ["product:1"]);
await valkey.ltrim("user:1:recent", 0, 19);
console.log("recents :", await valkey.lrange("user:1:recent", 0, -1));

// 4. Utilisateur connecte -> Set
await valkey.sadd("users:online", ["user:1"]);
console.log("user:1 connecte :", await valkey.sismember("users:online", "user:1"));

// 5. Produits les plus consultes -> Sorted Set
await valkey.zincrby("products:top", 1, "product:1");
await valkey.zincrby("products:top", 3, "product:2");
console.log("top :", await valkey.zrangeWithScores("products:top", { start: 0, end: -1 }, { reverse: true }));

// 6. Cache d'une fiche produit complete -> String JSON
await valkey.set(
  "cache:product:1",
  JSON.stringify({ id: "product:1", name: "Laptop Pro 14", price: 1499 }),
  { expiry: { type: "EX", count: 60 } },
);
console.log("cache :", JSON.parse((await valkey.get("cache:product:1")) as string));

valkey.close();
