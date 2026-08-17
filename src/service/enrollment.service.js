import httpstatus from "http-status";
import { ApiError } from "../utils/handler.js";
import paginate from "../utils/pagination.js";
import Enrollment from "../models/Enrollment.model.js";
import Student from "../models/Student.model.js";
import Course from "../models/Course.model.js";

const createEnrollment = async (req, res) => {
  const { studentId, courseId } = req.body;

  const student = await Student.findById(studentId);

  if (!student) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Student not found!"
    );
  }

  const course = await Course.findById(courseId);

  if (!course) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Course not found!"
    );
  }

  if (course.status !== "Active") {
    throw new ApiError(
      httpstatus.BAD_REQUEST,
      "Course is not active!"
    );
  }

  const existingEnrollment = await Enrollment.findOne({
    studentId,
    courseId,
  });

  if (existingEnrollment) {
    throw new ApiError(
      httpstatus.CONFLICT,
      "Student is already enrolled in this course!"
    );
  }

  const enrollment = await Enrollment.create({
    studentId,
    courseId,
  });

  return enrollment;
};

const getEnrollmentById = async (enrollmentId) => {
  const enrollment = await Enrollment.findById(
    enrollmentId
  )
    .populate("studentId", "studentName studentEmail")
    .populate(
      "courseId",
      "title instructorName category duration status"
    );

  if (!enrollment) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Enrollment not found!"
    );
  }

  return enrollment;
};

const updateEnrollment = async (req, res) => {
  const { enrollmentStatus } = req.body;

  const enrollment = await Enrollment.findByIdAndUpdate(
    req.params.enrollmentId,
    {
      enrollmentStatus,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .populate("studentId", "studentName studentEmail")
    .populate(
      "courseId",
      "title instructorName category duration status"
    );

  if (!enrollment) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Enrollment not found!"
    );
  }

  return enrollment;
};

const deleteEnrollment = async (enrollmentId) => {
  const enrollment =
    await Enrollment.findByIdAndDelete(enrollmentId);

  if (!enrollment) {
    throw new ApiError(
      httpstatus.NOT_FOUND,
      "Enrollment not found!"
    );
  }

  return enrollment;
};

const getByPagination = async (req, filter, options) => {
  const { studentId, courseId, enrollmentStatus } =
    req.query;

  if (studentId) {
    filter.studentId = studentId;
  }

  if (courseId) {
    filter.courseId = courseId;
  }

  if (enrollmentStatus) {
    filter.enrollmentStatus = enrollmentStatus;
  }

  const data = await paginate(
    Enrollment,
    filter,
    options
  );

  return data;
};

const getStudentEnrollments = async (studentId) => {
  const enrollments = await Enrollment.find({
    studentId,
  })
    .populate(
      "courseId",
      "title description instructorName category duration status"
    )
    .sort({ enrollmentDate: -1 });

  return enrollments;
};

const getCourseEnrollments = async (courseId) => {
  const enrollments = await Enrollment.find({
    courseId,
  })
    .populate(
      "studentId",
      "studentName studentEmail"
    )
    .sort({ enrollmentDate: -1 });

  return enrollments;
};

export default {
  createEnrollment,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment,
  getByPagination,
  getStudentEnrollments,
  getCourseEnrollments,
};