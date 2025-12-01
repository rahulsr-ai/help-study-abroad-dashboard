// app/api/auth/[...nextauth]/route.js

import NextAuth from "next-auth";
import { authConfig } from "@/app/lib/authOptions";

const handler = NextAuth(authConfig);

export { handler as GET, handler as POST };
