import httpstatus from "http-status";
import dashboardService from "../service/dashboard.service.js";
import { Response } from "../utils/handler.js";

const getDashboard = async (req, res) => {
  const data = await dashboardService.getDashboard(req, res);

  const response = Response(
    true,
    data,
    "Dashboard data fetched successfully"
  );

  res.status(httpstatus.OK).send(response);
};

export default {
  getDashboard,
};