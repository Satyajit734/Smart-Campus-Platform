
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");

const {
    getStudents,
    markAttendance,
    getMyAttendance,
    getAttendanceReport
} = require("../controllers/attendanceController");


router.get(
    "/students",
    authMiddleware,
    authorizeRoles("faculty", "admin"),
    getStudents
);


router.post(
    "/",
    authMiddleware,
    authorizeRoles("faculty", "admin"),
    markAttendance
);


router.get(
    "/my",
    authMiddleware,
    authorizeRoles("student"),
    getMyAttendance
);


router.get(
    "/report",
    authMiddleware,
    authorizeRoles("admin"),
    getAttendanceReport
);

module.exports = router;
