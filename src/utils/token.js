import jwt from "jsonwebtoken";
import env from "../utils/config.js";
import { ApiError } from "../utils/handler.js";
import httpstatus from "http-status";

const generateAccessToken = (id) => {
  return jwt.sign({ id }, env.JWT_ACCESS_KEY, {
    expiresIn: env.ACCESS_TOKEN_EXPIRES_IN,
  });
};

const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, env.JWT_ACCESS_KEY);
  } catch (error) {
    switch (error.name) {
      case "TokenExpiredError":
        throw new ApiError(httpstatus.UNAUTHORIZED, "Please authenticate");

      case "JsonWebTokenError":
        throw new ApiError(httpstatus.UNAUTHORIZED, "Invalid access token");

      case "NotBeforeError":
        throw new ApiError(httpstatus.UNAUTHORIZED, "Token is not active yet");

      default:
        throw new ApiError(
          httpstatus.INTERNAL_SERVER_ERROR,
          "Token verification failed",
        );
    }
  }
};

export { generateAccessToken, verifyAccessToken };
