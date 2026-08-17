import express from "express";
import studentController from "../controller/student.controller.js";

const router = express.Router();

router.post("/create", studentController.createStudent);

router.get("/list", studentController.getStudentsByPagination);

router.post("/login", studentController.studentLogin);

router.post("/logout", studentController.studentLogout);

router.put("/update/:studentId", studentController.updateStudent);

router.delete("/delete/:studentId", studentController.deleteStudent);

export default router;