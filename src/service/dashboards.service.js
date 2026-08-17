import Course from "../models/Course.model.js";
import Student from "../models/Student.model.js";
import Enrollment from "../models/Enrollment.model.js";

const getDashboard = async (req, res) => {
  const [
    totalCourses,
    activeCourses,
    inactiveCourses,
    totalStudents,
    totalEnrollments,
    activeEnrollments,
    completedEnrollments,
  ] = await Promise.all([
    Course.countDocuments(),

    Course.countDocuments({
      courseStatus: "Active",
    }),

    Course.countDocuments({
      courseStatus: "Inactive",
    }),

    Student.countDocuments(),

    Enrollment.countDocuments(),

    Enrollment.countDocuments({
      enrollmentStatus: "Active",
    }),

    Enrollment.countDocuments({
      enrollmentStatus: "Completed",
    }),
  ]);

  return {
    courses: {
      total: totalCourses,
      active: activeCourses,
      inactive: inactiveCourses,
    },

    students: {
      total: totalStudents,
    },

    enrollments: {
      total: totalEnrollments,
      active: activeEnrollments,
      completed: completedEnrollments,
    },
  };
};

export default {
  getDashboard,
};