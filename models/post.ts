import { Schema, model, models } from "mongoose"

const PostSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    content: String,
    authorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    tags: [String],
  },
  { timestamps: true },
)

export const Post = models.Post || model("Post", PostSchema)
