import Joi from "joi";

const createUser = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    mobile: Joi.string().required(),
    email: Joi.string().required(),
    password: Joi.string().required(),
    role: Joi.string().required(),
  }),
};
const logInUser = {
  body: Joi.object().keys({
    email: Joi.string().required(),
    password: Joi.string().required(),
  }),
};

const updateUser = {
  params: Joi.object().keys({
    userId: Joi.string().required(),
  }),
  body: Joi.object().keys({
    name: Joi.string().required(),
    mobile: Joi.string().required(),
    email: Joi.string().required(),
    password: Joi.string().optional(),
    role: Joi.string().required(),
  }),
};

const deleteUser = {
  params: Joi.object().keys({
    userId: Joi.string().required(),
  }),
};

export default {
  createUser,
  updateUser,
  deleteUser,
  logInUser,
};
