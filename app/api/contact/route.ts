import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
  const { name, email, message } = await req.json()
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) {
    return NextResponse.json({ error: "SMTP not configured" }, { status: 500 })
  }
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  })
  await transporter.sendMail({
    from: user,
    to: process.env.ADMIN_EMAIL || user,
    subject: `[GraduateConnect] Contact form from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  })
  return NextResponse.json({ ok: true })
}
