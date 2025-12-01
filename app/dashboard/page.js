// app/(dashboard)/page.js
"use client"
import { Box, Button, Stack, Typography } from "@mui/material";

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Dashboard
      </Typography>
      <Stack direction="row" gap={2}>
        <Button
          variant="contained"
          onClick={() => (window.location.href = "/dashboard/users")}
        >
          Users
        </Button>
        <Button
          variant="outlined"
          onClick={() => (window.location.href = "/dashboard/products")}
        >
          Products
        </Button>
      </Stack>
    </Box>
  );
}
