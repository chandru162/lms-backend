import crypto from "crypto";

const Response = (success, data, message) => {
  return {
    success: success || false,
    data: data || null,
    message: message || null,
  };
};

class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.success = false;
    this.statusCode = statusCode || 500;
    this.message = message || "Internal Server Error";

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      success: this.success,
      statusCode: this.statusCode,
      message: this.message,
    };
  }
}

export { Response, ApiError };
