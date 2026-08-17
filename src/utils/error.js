// middlewares/errorHandler.js
import { ApiError } from "./handler.js";
import httpStatus from 'http-status'
import env from './config.js'

const errorHandler = (err, req, res, next) => {
  
  const statusCode = err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
  let response;

  if (err instanceof ApiError) {
    response = err.toJSON();
  } else {
    const apiError = new ApiError(statusCode, `${err.message}` || "Internal Server Error");
    response = apiError.toJSON();
  }

  if (env.NODE_ENV === "development") {
    response.stack = err.stack;
    console.error(err.stack);
  }

  res.status(statusCode).json(response);
};

export default errorHandler;
