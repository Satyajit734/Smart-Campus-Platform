
const Attendance = require("../models/Attendance");
const User = require("../models/User");


const parseDate = (date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
        return null;
    }

    const parsed = new Date(`${date}T00:00:00.000Z`);

    if (parsed.toISOString().slice(0, 10) !== date) {
        return null;
    }

    return parsed;
};


const getStudents = async (req, res) => {
    try {
        const { department, course, semester } = req.query;

        const currentUser = await User.findById(req.user.id);

        if (!currentUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const selectedDepartment =
            currentUser.role === "faculty"
                ? currentUser.department
                : department;

        if (!selectedDepartment || !course || !semester) {
            return res.status(400).json({
                message: "Department, course and semester are required"
            });
        }

        if (
            currentUser.role === "faculty" &&
            department &&
            department !== currentUser.department
        ) {
            return res.status(403).json({
                message: "You cannot access another department"
            });
        }

        const students = await User.find({
            role: "student",
            department: selectedDepartment,
            course,
            semester: Number(semester),
            isActive: true
        }).select("name email studentId department course semester");

        return res.status(200).json({
            count: students.length,
            students
        });

    } catch (error) {
        console.error("Get Students Error:", error);

        return res.status(500).json({
            message: "Server error while fetching students"
        });
    }
};



const markAttendance = async (req, res) => {
    try {
        const {
            department,
            course,
            semester,
            subject,
            date,
            records
        } = req.body;

        if (
            !department ||
            !course ||
            !semester ||
            !subject ||
            !date ||
            !Array.isArray(records) ||
            records.length === 0
        ) {
            return res.status(400).json({
                message: "All attendance fields are required"
            });
        }

        const attendanceDate = parseDate(date);

        if (!attendanceDate) {
            return res.status(400).json({
                message: "Invalid date. Use YYYY-MM-DD format"
            });
        }

        const currentUser = await User.findById(req.user.id);

        if (!currentUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

    
        if (
            currentUser.role === "faculty" &&
            currentUser.department !== department
        ) {
            return res.status(403).json({
                message: "You cannot mark attendance for another department"
            });
        }

       
        if (!Number.isInteger(Number(semester)) || Number(semester) < 1) {
            return res.status(400).json({
                message: "Invalid semester"
            });
        }

       
        const studentIds = records.map(record =>
            String(record.student)
        );

        if (new Set(studentIds).size !== studentIds.length) {
            return res.status(400).json({
                message: "Duplicate students are not allowed"
            });
        }

       
        const invalidRecord = records.some(record =>
            !record.student ||
            !["Present", "Absent"].includes(record.status)
        );

        if (invalidRecord) {
            return res.status(400).json({
                message: "Invalid student ID or attendance status"
            });
        }

      
        const students = await User.find({
            _id: { $in: studentIds },
            role: "student",
            department,
            course,
            semester: Number(semester),
            isActive: true
        }).select("_id");

        if (students.length !== records.length) {
            return res.status(400).json({
                message: "Some students do not belong to this class"
            });
        }

     
        const attendance = await Attendance.create({
            faculty: req.user.id,
            department,
            course,
            semester: Number(semester),
            subject: subject.trim(),
            date: attendanceDate,
            records
        });

        return res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Attendance already marked for this class, subject and date"
            });
        }

        console.error("Mark Attendance Error:", error);

        return res.status(500).json({
            message: "Server error while marking attendance"
        });
    }
};



const getMyAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({
            "records.student": req.user.id
        })
            .populate("faculty", "name email")
            .sort({ date: -1 })
            .lean();

       
        const myAttendance = attendance.map(item => {
            const myRecord = item.records.find(
                record =>
                    record.student.toString() === req.user.id
            );

            return {
                _id: item._id,
                subject: item.subject,
                department: item.department,
                course: item.course,
                semester: item.semester,
                date: item.date,
                faculty: item.faculty,
                status: myRecord.status
            };
        });

        
        const summary = {};

        myAttendance.forEach(item => {
            if (!summary[item.subject]) {
                summary[item.subject] = {
                    total: 0,
                    present: 0,
                    absent: 0,
                    percentage: 0
                };
            }

            const subject = summary[item.subject];

            subject.total++;

            if (item.status === "Present") {
                subject.present++;
            } else {
                subject.absent++;
            }

            subject.percentage = Number(
                ((subject.present / subject.total) * 100).toFixed(2)
            );
        });

        return res.status(200).json({
            attendance: myAttendance,
            summary
        });

    } catch (error) {
        console.error("My Attendance Error:", error);

        return res.status(500).json({
            message: "Server error while fetching attendance"
        });
    }
};


const getAttendanceReport = async (req, res) => {
    try {
        const {
            department,
            course,
            semester,
            subject,
            date
        } = req.query;

        const filter = {};

        if (department) filter.department = department;
        if (course) filter.course = course;
        if (semester) filter.semester = Number(semester);
        if (subject) filter.subject = subject;

        if (date) {
            const attendanceDate = parseDate(date);

            if (!attendanceDate) {
                return res.status(400).json({
                    message: "Invalid date. Use YYYY-MM-DD format"
                });
            }

            const nextDay = new Date(attendanceDate);
            nextDay.setUTCDate(nextDay.getUTCDate() + 1);

            filter.date = {
                $gte: attendanceDate,
                $lt: nextDay
            };
        }

        const reports = await Attendance.find(filter)
            .populate("faculty", "name email facultyId")
            .populate("records.student", "name email studentId")
            .sort({ date: -1 });

        return res.status(200).json({
            count: reports.length,
            reports
        });

    } catch (error) {
        console.error("Attendance Report Error:", error);

        return res.status(500).json({
            message: "Server error while generating attendance report"
        });
    }
};


module.exports = {
    getStudents,
    markAttendance,
    getMyAttendance,
    getAttendanceReport
};
