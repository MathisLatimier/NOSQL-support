import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

// La requete proposee remplace tout l'objet stock :
// { $set: { stock: { quantity: 8 } } } => stock devient { quantity: 8 }
// reserved et warehouse sont perdus.

// Correction : on cible uniquement le champ imbrique
await products.updateOne(
    { name: "Laptop Pro 14" },
    { $set: { "stock.quantity": 8 } },
);

const result = await products.findOne({ name: "Laptop Pro 14" });

console.dir(result, { depth: null });

await client.close()
