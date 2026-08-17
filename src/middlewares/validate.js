import httpStatus from "http-status";
import pick from "../utils/pick.js";
import { ApiError } from "../utils/handler.js";
import Joi from "joi"

const validate = (schema) => (req, res, next) => {
  const validSchema = pick(schema, ["params", "query", "body"]);

  const object = pick(req, Object.keys(validSchema));

  const { value, error } = Joi.compile(validSchema)
    .prefs({
      abortEarly: false,
      errors: {
        label: "key",
      },
    })
    .validate(object);

  if (error) {
    const errorMessage = error.details
      .map((detail) => detail.message)
      .join(", ");

    return next(new ApiError(httpStatus.BAD_REQUEST, errorMessage));
  }

  Object.assign(req, value);

  return next();
};

export default validate;
