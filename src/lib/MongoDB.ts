import { MongoClient } from "mongodb";
import { MongoMemoryServer } from "mongodb-memory-server";

const mongoServer = await MongoMemoryServer.create();
const uri = mongoServer.getUri(); // temporary URI

const client = new MongoClient(uri);
const clientPromise = client.connect();

export default clientPromise;
