import express from "express";
const router = express.Router();

import authRouter from "./auth.route.js";
import courseRouter from "./course.route.js";
import studentRouter from "./student.route.js";
import enrollmentRouter from "./enrollment.route.js";


const allRouters = [
  {
    path: "/auth",
    router: authRouter,
  },
  {
    path: "/course",
    router: courseRouter,
  },
  {
    path: "/student",
    router: studentRouter,
  },
  {
    path: "/enrollment",
    router: enrollmentRouter,
  },


];

allRouters.forEach((route) => {
  router.use(route.path, route.router);
});

export default router;
