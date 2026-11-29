import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URL);
await client.connect();
const db = client.db("b14_client");

const users = await db
  .collection("user")
  .find({ email: { $regex: "^tmp-", $options: "i" } })
  .toArray();
const ids = users.flatMap((user) => [user._id, String(user._id)]);

const sessions = await db.collection("session").deleteMany({ userId: { $in: ids } });
const accounts = await db.collection("account").deleteMany({ userId: { $in: ids } });
const menu = await db.collection("menuItems").deleteMany({ vendorId: { $in: ids } });
const removed = await db.collection("user").deleteMany({ _id: { $in: ids } });

console.log({
  users: users.map((user) => user.email),
  sessions: sessions.deletedCount,
  accounts: accounts.deletedCount,
  menuItems: menu.deletedCount,
  usersDeleted: removed.deletedCount,
});

await client.close();
