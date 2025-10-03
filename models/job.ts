import { Schema, model, models } from "mongoose"

const JobSchema = new Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: String,
    type: { type: String, enum: ["Full-time", "Part-time", "Contract", "Internship", "Other"], default: "Full-time" },
    description: String,
    postedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
)

const ApplicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true, index: true },
    applicantId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    coverLetter: String,
    resumeUrl: String,
  },
  { timestamps: true },
)

export const Job = models.Job || model("Job", JobSchema)
export const Application = models.Application || model("Application", ApplicationSchema)
