// Test a MongoDB connection string before putting it in .env.
// Usage: node scripts/check-db.mjs "mongodb+srv://user:pass@cluster/connectiq"
// The URI is not saved anywhere.
import mongoose from "mongoose";

const uri = process.argv[2];

if (!uri) {
  console.error("Give a connection string: node scripts/check-db.mjs \"mongodb+srv://...\"");
  process.exit(1);
}

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  const ping = await mongoose.connection.db.admin().ping();
  console.log("✅ Connected. Ping:", ping.ok === 1 ? "ok" : ping);
  console.log("Host:", mongoose.connection.host);
  console.log("Database:", mongoose.connection.name);
  await mongoose.disconnect();
} catch (error) {
  console.error("❌ Connection failed:", error.message);
  process.exit(1);
}
