import express from "express";
import courseController from "../controller/course.controller.js";

const router = express.Router();

router.post("/create", courseController.createCourse);

router.get("/list", courseController.getCourseByPagination);

router.put("/update/:courseId", courseController.updateCourse);

router.delete("/delete/:courseId", courseController.deleteCourse);

export default router;