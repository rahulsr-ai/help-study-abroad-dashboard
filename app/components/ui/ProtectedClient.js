"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Box, CircularProgress } from "@mui/material";
import { useAuthStore } from "@/app/store/authStore";

export default function ProtectedClient({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  useEffect(() => {
    if (status === "loading") return;

    if (!session?.accessToken) {
      clearAuth();
      router.replace("/login");
    } else {
      setAuth(session.accessToken, session.user?.name ?? null);
    }
  }, [session, status, router, setAuth, clearAuth]);

  if (status === "loading") {
    return (
      <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  }

  return children;
}
