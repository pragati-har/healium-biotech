import { MongoClient, type Db } from "mongodb";

declare global {
  var __healiumMongoClient: MongoClient | undefined;
}

export async function getDatabase(): Promise<{ client: MongoClient; db: Db }> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured");

  let client = globalThis.__healiumMongoClient;
  if (!client) {
    client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalThis.__healiumMongoClient = client;
  }

  await client.connect();
  return {
    client,
    db: client.db(process.env.MONGODB_DB_NAME || "healium_biotech"),
  };
}

