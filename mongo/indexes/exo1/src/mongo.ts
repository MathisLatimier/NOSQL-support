import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

await products.createIndex({ "categories.id": 1 });

const result = await products.find({
    "categories.id": "accessories",
}).toArray();

console.log(result);

const explain = await products.find({
    "categories.id": "accessories",
}).explain();

console.dir(explain.queryPlanner.winningPlan, { depth: null });

await client.close()
