import "dotenv/config";

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/pocket-wise",
  accessSecret: process.env.JWT_ACCESS_SECRET || "development-access-secret-change-me",
  refreshSecret: process.env.JWT_REFRESH_SECRET || "development-refresh-secret-change-me",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173"
};
