// app/(dashboard)/layout.js

"use client";

import ProtectedClient from "@/app/components/ui/ProtectedClient";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { signOut } from "next-auth/react";

export default function DashboardLayout({ children }) {
  return (
    <ProtectedClient>
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Help Study Abroad Admin</Typography>
          <Button color="inherit" onClick={() => signOut({ callbackUrl: "/login" })}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Box p={2}>{children}</Box>
    </ProtectedClient>
  );
}
