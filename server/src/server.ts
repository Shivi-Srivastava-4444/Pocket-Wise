import mongoose from "mongoose";
import { app } from "./app";
import { env } from "./config/env";

async function start() {
  await mongoose.connect(env.mongoUri);
  console.log("MongoDB connected");
  app.listen(env.port, "0.0.0.0", () => console.log(`Pocket-Wise API listening on port ${env.port}`));
}

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
