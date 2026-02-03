import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  nodeEnv: process.env.NODE_ENV || "development",
  JWT_SECRET: process.env.JWT_SECRET || "JournalSecretKey",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d"
};
