// app/dashboard/products/[id]/page.js

"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  CircularProgress,
  MobileStepper,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import axios from "axios";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const id = params.id;
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`); // [web:50]
        setProduct(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  const handleNext = useCallback(() => {
    if (!product?.images) return;
    setActiveImage((prev) => (prev + 1) % product.images.length);
  }, [product]);

  const handleBack = useCallback(() => {
    if (!product?.images) return;
    setActiveImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  }, [product]);

  if (loading) {
    return (
      <Box minHeight="50vh" display="flex" alignItems="center" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{ mb: 2 }}
          onClick={() => router.push("/dashboard/products")}
        >
          Back to Products
        </Button>
        <Typography>Product not found.</Typography>
      </Box>
    );
  }

  const maxSteps = product.images?.length || 0;

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{ mb: 2 }}
        onClick={() => router.push("/dashboard/products")}
      >
        Back to Products
      </Button>

      <Card>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              {product.images && product.images.length > 0 && (
                <Box>
                  <Box
                    component="img"
                    src={product.images[activeImage]}
                    alt={product.title}
                    sx={{
                      width: "100%",
                      maxHeight: 320,
                      objectFit: "cover",
                      borderRadius: 1,
                    }}
                  />
                  {maxSteps > 1 && (
                    <MobileStepper
                      steps={maxSteps}
                      position="static"
                      activeStep={activeImage}
                      nextButton={
                        <Button size="small" onClick={handleNext}>
                          Next
                          <KeyboardArrowRight />
                        </Button>
                      }
                      backButton={
                        <Button size="small" onClick={handleBack}>
                          <KeyboardArrowLeft />
                          Back
                        </Button>
                      }
                      sx={{ mt: 1 }}
                    />
                  )}
                </Box>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h5" mb={1}>
                {product.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" mb={2}>
                {product.description}
              </Typography>

              <Typography variant="h6" mb={1}>
                ${product.price}
              </Typography>
              <Typography variant="body2" mb={1}>
                Category: {product.category}
              </Typography>
              <Typography variant="body2" mb={1}>
                Brand: {product.brand}
              </Typography>
              <Typography variant="body2" mb={1}>
                Rating: ⭐ {product.rating}
              </Typography>
              <Typography variant="body2" mb={1}>
                Stock: {product.stock} ({product.availabilityStatus})
              </Typography>

              <Typography variant="subtitle1" mt={2} mb={1}>
                Specs
              </Typography>
              <Typography variant="body2">
                Weight: {product.weight} • Warranty: {product.warrantyInformation}
              </Typography>
              <Typography variant="body2">
                Shipping: {product.shippingInformation}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
