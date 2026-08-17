import studentService from "../service/student.service.js";
import pick from "../utils/pick.js";
import { Response } from "../utils/handler.js";
import httpstatus from "http-status";


const createStudent = async (req, res) => {
  const student = await studentService.createStudent(req, res);

  const response = Response(true, student, "success");

  res.status(httpstatus.CREATED).send(response);
};

const updateStudent = async (req, res) => {
  const student = await studentService.updateStudent(req, res);

  const response = Response(true, student, "success");

  res.status(httpstatus.OK).send(response);
};

const deleteStudent = async (req, res) => {
  const student = await studentService.deleteStudent(req, res);

  const response = Response(true, student, "success");

  res.status(httpstatus.OK).send(response);
};

const getStudentsByPagination = async (req, res) => {
  const filter = pick(req.query, [
    "studentName",
    "studentEmail",
  ]);

  const options = pick(req.query, [
    "sort",
    "limit",
    "page",
  ]);

  if (req.query.search) {
    filter.$or = [
      {
        studentName: {
          $regex: req.query.search,
          $options: "i",
        },
      },
      {
        studentEmail: {
          $regex: req.query.search,
          $options: "i",
        },
      },
    ];
  }

  const data = await studentService.getByPagination(
    req,
    filter,
    options,
  );

  const response = Response(true, data, "success");

  res.status(httpstatus.OK).send(response);
};


const studentLogin = async (req, res) => {
  const data = await studentService.studentLogin(
    req,
    res
  );

  const response = Response(
    true,
    data,
    "Student login successful"
  );

  res.status(httpstatus.OK).send(response);
};

const studentLogout = async (req, res) => {
  const data = await studentService.studentLogout(
    req,
    res
  );

  const response = Response(
    true,
    data,
    "Student logout successful"
  );

  res.status(httpstatus.OK).send(response);
};


export default {
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentsByPagination,
  studentLogin,
  studentLogout,
};