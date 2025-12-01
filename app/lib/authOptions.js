// lib/authOptions.js

import Credentials from "next-auth/providers/credentials";
import axios from "axios";

export const authConfig = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials) return null;

        try {
          const res = await axios.post("https://dummyjson.com/auth/login", {
            username: credentials.username,
            password: credentials.password,
          });

          const data = res.data;

          if (data && data.accessToken) {
            return {
              id: data.id,
              name: `${data.firstName} ${data.lastName}`,
              email: data.email,
              token: data.accessToken,
              refreshToken: data.refreshToken,
            };
          }

          return null;
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token;
      }
      return token;
    },
    async session({ session, token }) {
      if (token?.accessToken) {
        session.accessToken = token.accessToken;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
};
