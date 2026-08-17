import httpstatus from "http-status";
import { ApiError } from "../utils/handler.js";
import paginate from "../utils/pagination.js";
import commenFunction from "../utils/commenFunction.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Student from "../models/Student.model.js";

const createStudent = async (req, res) => {
  const user = await commenFunction.getUser(req);

  if (!user) {
    throw new ApiError(httpstatus.FORBIDDEN, "Please authenticate!");
  }

  const data = {
    ...req.body,
    merchantId: user._id,
  };

  const student = await Student.create(data);

  return student;
};

const updateStudent = async (req, res) => {
  const user = await commenFunction.getUser(req);

  if (!user) {
    throw new ApiError(httpstatus.FORBIDDEN, "Please authenticate!");
  }

  const studentId = req.params.studentId;

  const student = await Student.findOneAndUpdate(
    {
      _id: studentId,
      merchantId: user._id,
    },
    req.body,
    {
      returnDocument: "after",
      runValidators: true,
    }
  );

  if (!student) {
    throw new ApiError(httpstatus.NOT_FOUND, "Student not found!");
  }

  return student;
};

const deleteStudent = async (req, res) => {
  const user = await commenFunction.getUser(req);

  if (!user) {
    throw new ApiError(httpstatus.FORBIDDEN, "Please authenticate!");
  }

  const studentId = req.params.studentId;

  const student = await Student.findOneAndDelete({
    _id: studentId,
    merchantId: user._id,
  });

  if (!student) {
    throw new ApiError(httpstatus.NOT_FOUND, "Student not found!");
  }

  return student;
};

const getByPagination = async (req, filter, options) => {
  const data = await paginate(Student, filter, options);

  return data;
};




const studentLogin = async (req, res) => {
  const { studentEmail, password } = req.body;

  if (!studentEmail || !password) {
    throw new ApiError(
      httpstatus.BAD_REQUEST,
      "Email and password are required!"
    );
  }

  const student = await Student.findOne({
    studentEmail,
  });

  if (!student) {
    throw new ApiError(
      httpstatus.UNAUTHORIZED,
      "Invalid email or password!"
    );
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    student.password
  );

  if (!isPasswordValid) {
    throw new ApiError(
      httpstatus.UNAUTHORIZED,
      "Invalid email or password!"
    );
  }

  const token = jwt.sign(
    {
      studentId: student._id,
      merchantId: student.merchantId,
      role: "student",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );

  return {
    token,
    student: {
      id: student._id,
      studentName: student.studentName,
      studentEmail: student.studentEmail,
    },
  };
};

const studentLogout = async (req, res) => {

  return {
    message: "Student logged out successfully",
  };
};


export default {
  createStudent,
  updateStudent,
  deleteStudent,
  getByPagination,
  studentLogin,
  studentLogout,
};