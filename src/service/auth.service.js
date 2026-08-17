import bcrypt from "bcrypt";
import httpStatus from "http-status";
import Merchant from "../models/Merchant.model.js";
import { ApiError } from "../utils/handler.js";
import { generateAccessToken } from "../utils/token.js";

const register = async (req) => {
  const {
    shopId,
    shopName,
    shopDomain,
    password,
  } = req.body;

  const existingMerchant =
    await Merchant.findOne({
      shopDomain,
    });

  if (existingMerchant) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "Merchant already exists"
    );
  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const merchant =
    await Merchant.create({
      shopId,
      shopName,
      shopDomain,
      password: hashedPassword,
    });

  return merchant;
};

const login = async (req) => {
  const {
    shopId,
    password,
  } = req.body;

  const merchant =
    await Merchant.findOne({
      shopId,
    });

  if (!merchant) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Merchant not found"
    );
  }

  const isPasswordValid =
    await bcrypt.compare(
      password,
      merchant.password
    );

  if (!isPasswordValid) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      "Invalid password"
    );
  }

  merchant.accessToken =
    accessToken;

  merchant.sessionId =
    sessionId;

  await merchant.save();

  const jwtToken =
    await generateAccessToken(
      merchant._id
    );

  return {
    merchant,
    token: jwtToken,
  };
};

const getMerchant = async (
  merchantId
) => {
  const merchant =
    await Merchant.findById(
      merchantId
    ).select(
      "-password -accessToken"
    );

  if (!merchant) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Merchant not found"
    );
  }

  return merchant;
};

const logout = async () => {
  return {
    message:
      "Merchant logged out successfully",
  };
};

export default {
  register,
  login,
  getMerchant,
  logout,
};