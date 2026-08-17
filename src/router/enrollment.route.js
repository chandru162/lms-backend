import express from "express";
import enrollmentController from "../controller/enrollment.controller.js";

const router = express.Router();

router.post("/create", enrollmentController.enrollmentCreate);

router.get("/list", enrollmentController.enrollmentGetByPagination);

router.get("/detail/:enrollmentId", enrollmentController.enrollmentGetById);

router.put("/update/:enrollmentId", enrollmentController.enrollmentUpdate);

router.delete("/delete/:enrollmentId", enrollmentController.enrollmentDelete);

router.get(
  "/student/:studentId",
  enrollmentController.studentEnrollments
);

router.get(
  "/course/:courseId",
  enrollmentController.courseEnrollments
);

export default router;