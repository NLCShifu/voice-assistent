import { MongoClient } from "mongodb";
import { MongoMemoryServer } from "mongodb-memory-server";

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

const mongoServer = await MongoMemoryServer.create();
const uri = mongoServer.getUri(); // temporary URI

client = new MongoClient(uri);
clientPromise = client.connect();

export default clientPromise;
