// List users in the database (no password hashes).
import mongoose from "mongoose";
await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 15000 });
const users = await mongoose.connection.db.collection("users").find({}, { projection: { name: 1, username: 1, email: 1, createdAt: 1 } }).toArray();
console.log("Database:", mongoose.connection.name, "| users:", users.length);
for (const u of users) console.log("-", u.name, "|", u.username, "|", u.email, "|", u.createdAt?.toISOString?.());
await mongoose.disconnect();
