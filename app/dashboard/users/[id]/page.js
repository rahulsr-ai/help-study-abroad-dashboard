// app/(dashboard)/users/[id]/page.js

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import axios from "axios";

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id;
    if (!id) return;

    const fetchUser = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/users/${id}`);
        setUser(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [params.id]);

  if (loading) {
    return (
      <Box minHeight="50vh" display="flex" alignItems="center" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{ mb: 2 }}
          onClick={() => router.push("/dashboard/users")}
        >
          Back to Users
        </Button>
        <Typography>User not found.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{ mb: 2 }}
        onClick={() => router.push("/dashboard/users")}
      >
        Back to Users
      </Button>

      <Card>
        <CardContent>
          <Typography variant="h5" mb={2}>
            {user.firstName} {user.lastName}
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography>Email: {user.email}</Typography>
              <Typography>Username: {user.username}</Typography>
              <Typography>Gender: {user.gender}</Typography>
              <Typography>Phone: {user.phone}</Typography>
              <Typography>Age: {user.age}</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" fontWeight="bold">
                Address
              </Typography>
              <Typography>
                {user.address?.address}, {user.address?.city}
              </Typography>
              <Typography>
                {user.address?.state} {user.address?.postalCode}
              </Typography>

              <Typography variant="subtitle1" fontWeight="bold" mt={2}>
                Company
              </Typography>
              <Typography>{user.company?.name}</Typography>
              <Typography>{user.company?.department}</Typography>
              <Typography>{user.company?.title}</Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
