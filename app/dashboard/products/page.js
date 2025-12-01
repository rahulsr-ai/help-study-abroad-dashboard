
"use client";

import { useEffect, useMemo, useCallback, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  CircularProgress,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useProductsStore } from "@/app/store/productsStore";

export default function ProductsPage() {
  const router = useRouter();
  const {
    products,
    total,
    limit,
    skip,
    loading,
    error,
    fetchProducts,
    searchQuery,
    setSearchQuery,
    category,
    setCategory,
  } = useProductsStore();

  const [input, setInput] = useState(searchQuery);

  useEffect(() => {
    fetchProducts({ skip: 0, limit: 10, q: "", category: "all" });
  }, [fetchProducts]);

  const page = useMemo(() => Math.floor(skip / limit) + 1, [skip, limit]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / limit)), [total, limit]);

  const handlePageChange = useCallback(
    (_, newPage) => {
      const newSkip = (newPage - 1) * limit;
      fetchProducts({ skip: newSkip, limit, q: searchQuery, category });
    },
    [fetchProducts, limit, searchQuery, category]
  );

  const triggerSearch = useCallback(() => {
    const q = input.trim();
    setSearchQuery(q);
    fetchProducts({ skip: 0, limit, q, category });
  }, [input, limit, category, fetchProducts, setSearchQuery]);

  const handleCategoryChange = useCallback(
    (e) => {
      const newCategory = e.target.value;
      setCategory(newCategory);
      fetchProducts({ skip: 0, limit, q: searchQuery, category: newCategory });
    },
    [fetchProducts, limit, searchQuery, setCategory]
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      triggerSearch();
    }
  };

  const handleCardClick = useCallback(
    (id) => {
      router.push(`/dashboard/products/${id}`);
    },
    [router]
  );

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Products
      </Typography>

      <Paper sx={{ p: 2, mb: 2, display: "flex", flexWrap: "wrap", gap: 2 }}>
        <TextField
          label="Search products"
          variant="outlined"
          size="small"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          sx={{ minWidth: 220 }}
        />

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Category</InputLabel>
          <Select value={category} label="Category" onChange={handleCategoryChange}>
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="beauty">Beauty</MenuItem>
            <MenuItem value="fragrances">Fragrances</MenuItem>
            <MenuItem value="furniture">Furniture</MenuItem>
            <MenuItem value="groceries">Groceries</MenuItem>
            {/* DummyJSON docs se aur categories add kar sakte ho if needed. [web:50] */}
          </Select>
        </FormControl>
      </Paper>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <>
          <Grid container spacing={2}>
            {products.map((p) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                <Card>
                  <CardActionArea onClick={() => handleCardClick(p.id)}>
                    <CardMedia
                      component="img"
                      height="160"
                      image={p.thumbnail}
                      alt={p.title}
                      sx={{ objectFit: "cover" }}
                    />
                    <CardContent>
                      <Typography variant="subtitle1" noWrap>
                        {p.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {p.category} • ⭐ {p.rating}
                      </Typography>
                      <Typography variant="h6">${p.price}</Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
            {products.length === 0 && (
              <Grid item xs={12}>
                <Typography align="center">No products found.</Typography>
              </Grid>
            )}
          </Grid>

          <Box display="flex" justifyContent="center" mt={3}>
            <Pagination count={totalPages} page={page} onChange={handlePageChange} />
          </Box>
        </>
      )}
    </Box>
  );
}
