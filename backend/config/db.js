const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let memoryServer;

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (uri) {
    try {
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 3000,
      });
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.log(
        `Could not reach MongoDB at ${uri} (${error.message}). Starting in-memory MongoDB instead.`
      );
    }
  }

  try {
    memoryServer = await MongoMemoryServer.create();
    const memUri = memoryServer.getUri("connecthub");
    const conn = await mongoose.connect(memUri);
    console.log(`ConnectHub in-memory MongoDB ready: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
