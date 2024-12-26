import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { compare } from "bcrypt";
import db from "./db";

export const authOptions = {
  adapter: PrismaAdapter(db),
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt", // Use JWT strategy for storing sessions
  },
  pages: {
    signIn: "/login", // Redirect to this page for sign-in
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "hameedoluwaseun@gmail.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) {
            throw new Error("Email and Password are required");
          }

          const existingUser = await db.user.findUnique({
            where: { email: credentials.email },
          });
          if (!existingUser) {
            throw new Error("No user found with this email");
          }

          const passwordMatch = await compare(credentials.password, existingUser.password);
          if (!passwordMatch) {
            throw new Error("Invalid password");
          }

          // User object to return
          return {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
            image: existingUser.avatar,
            gender: existingUser.gender,
            emailVerified: existingUser.emailVerified,
          };
        } catch (error) {
          console.error("Authorization error:", error.message);
          throw new Error("Invalid credentials");
        }
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.id,
          name: token.name,
          email: token.email,
          role: token.role,
          image: token.avatar,
          emailVerified: token.emailVerified,
        };
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
        token.image = user.avatar;
        token.emailVerified = user.emailVerified;
      }
      return token;
    },
  },
};

export default NextAuth(authOptions);
