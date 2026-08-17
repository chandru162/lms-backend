import Joi from "joi";

const createLead = {
  body: Joi.object().keys({
    leadName: Joi.string().required(),
    mobileNumber: Joi.string().required(),
    email: Joi.string().email().required(),
    address: Joi.string().allow(""),
    courseInterested: Joi.string().allow(""),
    leadSource: Joi.string().valid(
      "Website",
      "Facebook",
      "Instagram",
      "Google Ads",
      "Referral",
      "Walk-In",
      "Call",
      "Other"
    ),
    status: Joi.string().valid(
      "New",
      "Contacted",
      "Follow Up",
      "Qualified",
      "Interested",
      "Not Interested",
      "Converted",
      "Closed"
    ),
    assignedEmployee: Joi.string().allow(null, ""),
    // createdBy: Joi.string().required(),
  }),
};

const updateLead = {
  params: Joi.object().keys({
    leadId: Joi.string().required(),
  }),
  body: Joi.object().keys({
    leadName: Joi.string().required(),
    mobileNumber: Joi.string().required(),
    email: Joi.string().email().required(),
    address: Joi.string().allow(""),
    courseInterested: Joi.string().allow(""),
    leadSource: Joi.string().valid(
      "Website",
      "Facebook",
      "Instagram",
      "Google Ads",
      "Referral",
      "Walk-In",
      "Call",
      "Other"
    ),
    status: Joi.string().valid(
      "New",
      "Contacted",
      "Follow Up",
      "Qualified",
      "Interested",
      "Not Interested",
      "Converted",
      "Closed"
    ),
    assignedEmployee: Joi.string().allow(null, ""),
    // createdBy: Joi.string().required(),
  }),
};

const deleteLead = {
  params: Joi.object().keys({
    leadId: Joi.string().required(),
  }),
};

export default {
  createLead,
  updateLead,
  deleteLead,
};