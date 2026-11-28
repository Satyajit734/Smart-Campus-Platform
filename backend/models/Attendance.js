
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
    {
        faculty: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        department: {
            type: String,
            required: true,
        },

        course: {
            type: String,
            required: true,
        },

        semester: {
            type: Number,
            required: true,
        },

        subject: {
            type: String,
            required: true,
            trim: true,
        },

        date: {
            type: Date,
            required: true,
        },

        records: [
            {
                student: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true,
                },

                status: {
                    type: String,
                    enum: ["Present", "Absent"],
                    required: true,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);


attendanceSchema.index(
    {
        department: 1,
        course: 1,
        semester: 1,
        subject: 1,
        date: 1,
    },
    {
        unique: true,
    }
);

const Attendance = mongoose.model("Attendance", attendanceSchema);

module.exports = Attendance;
