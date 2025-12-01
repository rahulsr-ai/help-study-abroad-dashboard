"use client";

import { useEffect, useMemo, useCallback, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useUsersStore } from "@/app/store/usersStore";

export default function UsersPage() {
  const router = useRouter();
  const { users, total, limit, skip, loading, error, fetchUsers } = useUsersStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers({ skip: 0, limit: 10 });
  }, [fetchUsers]);

  const page = useMemo(() => Math.floor(skip / limit), [skip, limit]);

  const handleChangePage = useCallback(
    (_, newPage) => {
      const newSkip = newPage * limit;
      fetchUsers({ skip: newSkip, limit });
    },
    [fetchUsers, limit]
  );

  // Client-side filter on current page rows only
  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;

    const q = search.toLowerCase();
    return users.filter((u) => {
      const name = `${u.firstName} ${u.lastName}`.toLowerCase();
      return (
        name.includes(q) ||
        (u.email && u.email.toLowerCase().includes(q)) ||
        (u.phone && u.phone.toLowerCase().includes(q))
      );
    });
  }, [users, search]);

  const handleRowClick = useCallback(
    (id) => {
      router.push(`/dashboard/users/${id}`);
    },
    [router]
  );

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Users
      </Typography>

      <Box display="flex" gap={2} mb={2} flexWrap="wrap">
        <TextField
          label="Search in current page"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Gender</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Company</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredUsers.map((u) => (
                  <TableRow
                    key={u.id}
                    hover
                    sx={{ cursor: "pointer" }}
                    onClick={() => handleRowClick(u.id)}
                  >
                    <TableCell>{`${u.firstName} ${u.lastName}`}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.gender}</TableCell>
                    <TableCell>{u.phone}</TableCell>
                    <TableCell>{u.company?.name ?? "-"}</TableCell>
                  </TableRow>
                ))}
                {filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No users found in this page.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={total}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={limit}
            rowsPerPageOptions={[limit]}
          />
        </Paper>
      )}
    </Box>
  );
}
