import NextAuth, { type DefaultSession } from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { connectDB } from "./db"
import { User } from "@/models/user"

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string
      role: "admin" | "jobPoster" | "alumni"
      email?: string | null
      name?: string | null
      image?: string | null
    }
  }
}

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  session: { strategy: "jwt" },
  secret: process.env.JWT_SECRET,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (creds) => {
        if (!creds?.email || !creds?.password) return null
        await connectDB()
        const user = await User.findOne({ email: creds.email })
        if (!user?.passwordHash) return null
        const ok = await bcrypt.compare(creds.password, user.passwordHash)
        if (!ok) return null
        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile, user }) {
      // Merge role/id from DB on login or token refresh
      await connectDB()
      if (account?.provider === "google" && profile?.email) {
        let dbUser = await User.findOne({ email: profile.email })
        if (!dbUser) {
          const isAdmin = profile.email === process.env.ADMIN_EMAIL
          dbUser = await User.create({
            name: profile.name,
            email: profile.email,
            googleId: (profile as any).sub,
            role: isAdmin ? "admin" : "alumni",
          })
        }
        token.sub = dbUser._id.toString()
        ;(token as any).role = dbUser.role
      } else if (user) {
        // credentials login path
        token.sub = (user as any).id
        ;(token as any).role = (user as any).role
      } else if (token?.email) {
        // refresh from DB
        const dbUser = await User.findOne({ email: token.email })
        if (dbUser) {
          token.sub = dbUser._id.toString()
          ;(token as any).role = dbUser.role
        }
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = (token.sub as string) || ""
      session.user.role = (token as any).role || "alumni"
      return session
    },
  },
  pages: {
    // use default pages; custom UI at /login and /register using signIn
  },
})
