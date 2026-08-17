import httpStatus from "http-status";
import merchantService from "../service/auth.service.js";
import { Response } from "../utils/handler.js";

const register = async (req, res) => {
  const merchant =
    await merchantService.register(req);

  const response = Response(
    true,
    merchant,
    "App installation initiated successfully"
  );

  res.status(httpStatus.OK).send(response);
};

const login = async (req, res) => {
  const data =
    await merchantService.login(req);

  const response = Response(
    true,
    data,
    "Merchant authenticated successfully"
  );

  res.status(httpStatus.OK).send(response);
};

const getMerchant = async (req, res) => {
  const merchant =
    await merchantService.getMerchant(
      req.merchant.merchantId
    );

  const response = Response(
    true,
    merchant,
    "Merchant fetched successfully"
  );

  res.status(httpStatus.OK).send(response);
};

const logout = async (req, res) => {
  const data =
    await merchantService.logout();

  const response = Response(
    true,
    data,
    "Merchant logout successful"
  );

  res.status(httpStatus.OK).send(response);
};

export default {
  register,
  login,
  getMerchant,
  logout,
};