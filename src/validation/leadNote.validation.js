import Joi from "joi";

const createLeadNote = {
  body: Joi.object().keys({
    leadId: Joi.string().required(),
    note: Joi.string().required(),
  }),
};

const updateLeadNote = {
  params: Joi.object().keys({
    leadNoteId: Joi.string().required(),
  }),
  body: Joi.object().keys({
    note: Joi.string().required(),
  }),
};

const deleteLeadNote = {
  params: Joi.object().keys({
    leadNoteId: Joi.string().required(),
  }),
};

export default {
  createLeadNote,
  updateLeadNote,
  deleteLeadNote,
};
