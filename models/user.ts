import { Schema, model, models } from "mongoose"

export type UserRole = "admin" | "jobPoster" | "alumni"

const ProfileSchema = new Schema(
  {
    graduationYear: Number,
    department: String,
    location: String,
    industry: String,
    skills: [String],
    linkedin: String,
    bio: String,
    avatarUrl: String,
  },
  { _id: false },
)

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true, index: true },
    passwordHash: { type: String }, // optional if using OAuth-only
    role: { type: String, enum: ["admin", "jobPoster", "alumni"], default: "alumni" },
    googleId: { type: String },
    profile: { type: ProfileSchema, default: {} },
  },
  { timestamps: true },
)

export type UserDoc = {
  _id: string
  name: string
  email: string
  role: UserRole
  profile: {
    graduationYear?: number
    department?: string
    location?: string
    industry?: string
    skills?: string[]
    linkedin?: string
    bio?: string
    avatarUrl?: string
  }
}

export const User = models.User || model("User", UserSchema)
