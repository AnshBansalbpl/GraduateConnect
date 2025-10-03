import { Schema, model, models } from "mongoose"

const MessageSchema = new Schema(
  {
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    recipientId: { type: Schema.Types.ObjectId, ref: "User", required: true }, // direct messaging
    content: { type: String, required: true },
  },
  { timestamps: true },
)

export const Message = models.Message || model("Message", MessageSchema)
