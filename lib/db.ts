import mongoose from "mongoose"

const MONGO_URI = process.env.MONGO_URI as string

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined
}

export async function connectDB() {
  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not set. Add it to your environment variables.")
  }
  if (!global._mongooseConn) {
    global._mongooseConn = mongoose.connect(MONGO_URI, {
      dbName: "graduateconnectdb",
    })
  }
  return global._mongooseConn
}
