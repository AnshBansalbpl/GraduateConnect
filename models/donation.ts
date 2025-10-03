import { Schema, model, models } from "mongoose"

const DonationSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    message: String,
  },
  { timestamps: true },
)

export const Donation = models.Donation || model("Donation", DonationSchema)
