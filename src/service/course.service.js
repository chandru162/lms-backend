import httpstatus from "http-status";
import Course from "../models/Course.model.js";

import { ApiError } from "../utils/handler.js";
import paginate from "../utils/pagination.js";

const createCourse = async (req, res) => {
  const course = await Course.create(req.body);

  return course;
};

const updateCourse = async (req, res) => {
  const courseId = req.params.courseId;

  const course = await Course.findByIdAndUpdate(
    courseId,
    req.body,
    {
      returnDocument: "after",
    },
  );

  if (!course) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Course not found",
    );
  }

  return course;
};

const deleteCourse = async (req, res) => {
  const courseId = req.params.courseId;

  const course = await Course.findByIdAndDelete(
    courseId,
  );

  if (!course) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Course not found",
    );
  }

  return course;
};

const getByPagination = async (
  req,
  filter,
  options,
) => {
  const data = await paginate(
    Course,
    filter,
    options,
  );

  return data;
};

export default {
  createCourse,
  updateCourse,
  deleteCourse,
  getByPagination,
};