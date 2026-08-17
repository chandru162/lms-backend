import httpstatus from "http-status";

import courseService from "../service/course.service.js";

import pick from "../utils/pick.js";

import { Response } from "../utils/handler.js";

const createCourse = async (req, res) => {
  const course = await courseService.createCourse(req, res);

  const response = Response(true, course, "success");

  res.status(httpstatus.CREATED).send(response);
};

const updateCourse = async (req, res) => {
  const course = await courseService.updateCourse(req, res);

  const response = Response(true, course, "success");

  res.status(httpstatus.OK).send(response);
};

const deleteCourse = async (req, res) => {
  const course = await courseService.deleteCourse(req, res);

  const response = Response(true, course, "success");

  res.status(httpstatus.OK).send(response);
};

const getCourseByPagination = async (req, res) => {
  const filter = pick(req.query, [
    "courseTitle",
    "instructorName",
    "category",
    "courseStatus",
  ]);

  const options = pick(req.query, ["sort", "limit", "page"]);

  if (req.query.search) {
    filter.$or = [
      {
        courseTitle: {
          $regex: req.query.search,
          $options: "i",
        },
      },
      {
        instructorName: {
          $regex: req.query.search,
          $options: "i",
        },
      },
      {
        category: {
          $regex: req.query.search,
          $options: "i",
        },
      },
    ];
  }

  const data = await courseService.getByPagination(req, filter, options);

  const response = Response(true, data, "success");

  res.status(httpstatus.OK).send(response);
};

export default {
  createCourse,
  getCourseByPagination,
  updateCourse,
  deleteCourse,
};
