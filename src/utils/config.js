import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

export default {
  PORT: process.env.PORT,

  JWT_ACCESS_KEY: process.env.JWT_ACCESS_KEY,

  MONGODB_URI: process.env.MONGODB_URI,

  ACCESS_TOKEN_EXPIRES_IN:process.env.ACCESS_TOKEN_EXPIRES_IN,

  NODE_ENV : process.env.NODE_ENV,
};
