import httpstatus from "http-status";
import enrollmentService from "../service/enrollment.service.js";
import pick from "../utils/pick.js";
import { Response } from "../utils/handler.js";

const enrollmentCreate = async (req, res) => {
  const enrollment =
    await enrollmentService.createEnrollment(req, res);

  const response = Response(
    true,
    enrollment,
    "Student enrolled successfully"
  );

  res.status(httpstatus.CREATED).send(response);
};

const enrollmentGetById = async (req, res) => {
  const enrollment =
    await enrollmentService.getEnrollmentById(
      req.params.enrollmentId
    );

  const response = Response(
    true,
    enrollment,
    "Enrollment fetched successfully"
  );

  res.status(httpstatus.OK).send(response);
};

const enrollmentUpdate = async (req, res) => {
  const enrollment =
    await enrollmentService.updateEnrollment(req, res);

  const response = Response(
    true,
    enrollment,
    "Enrollment status updated successfully"
  );

  res.status(httpstatus.OK).send(response);
};

const enrollmentDelete = async (req, res) => {
  const enrollment =
    await enrollmentService.deleteEnrollment(
      req.params.enrollmentId
    );

  const response = Response(
    true,
    enrollment,
    "Enrollment deleted successfully"
  );

  res.status(httpstatus.OK).send(response);
};

const enrollmentGetByPagination = async (req, res) => {
  const filter = pick(req.query, [
    "studentId",
    "courseId",
    "enrollmentStatus",
  ]);

  const options = pick(req.query, [
    "sortBy",
    "limit",
    "page",
  ]);

  const enrollment =
    await enrollmentService.getByPagination(
      req,
      filter,
      options
    );

  const response = Response(
    true,
    enrollment,
    "Enrollments fetched successfully"
  );

  res.status(httpstatus.OK).send(response);
};

const studentEnrollments = async (req, res) => {
  const enrollments =
    await enrollmentService.getStudentEnrollments(
      req.params.studentId
    );

  const response = Response(
    true,
    enrollments,
    "Student enrollments fetched successfully"
  );

  res.status(httpstatus.OK).send(response);
};

const courseEnrollments = async (req, res) => {
  const enrollments =
    await enrollmentService.getCourseEnrollments(
      req.params.courseId
    );

  const response = Response(
    true,
    enrollments,
    "Course enrollments fetched successfully"
  );

  res.status(httpstatus.OK).send(response);
};

export default {
  enrollmentCreate,
  enrollmentGetById,
  enrollmentUpdate,
  enrollmentDelete,
  enrollmentGetByPagination,
  studentEnrollments,
  courseEnrollments,
};