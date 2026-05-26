import { useNavigate, useParams } from 'react-router';

import {
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
  Rating,
  Stack,
  Chip,
  Divider,
  Box,
  Alert
} from '@mui/material';

import MainCard from '../../components/MainCard';

import { useProduct } from '../../hooks/useProduct';

export default function ProductDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    product,
    isLoading,
    error
  } = useProduct(id);

  if (isLoading) {
    return (
      <Grid container justifyContent="center" alignItems="center" sx={{ height: '60vh' }}>
        <CircularProgress />
      </Grid>
    );
  }

  if (error) {
    return <Alert severity="error">Failed to load product.</Alert>;
  }

  if (!product) {
    return <Typography>Product not found</Typography>;
  }

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="h2" sx={{ fontWeight: 700 }}>
          Product Details
        </Typography>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <MainCard>
          <Grid container spacing={3}>
            {/* IMAGE */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center'
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{
                      width: '100%',
                      height: '350px',
                      objectFit: 'contain'
                    }}
                  />
                </Box>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
                <CardContent>
                  <Stack spacing={2}>
                    <Typography variant="h3">
                      {product.title}
                    </Typography>

                    <Chip
                      label={product.category}
                      color="secondary"
                      sx={{
                        width: 'fit-content',
                        textTransform: 'capitalize'
                      }}
                    />

                    <Stack direction="row" spacing={1} alignItems="center">
                      <Rating
                        value={product.rating?.rate}
                        precision={0.5}
                        readOnly
                      />

                      <Typography>
                        ({product.rating?.count} reviews)
                      </Typography>
                    </Stack>

                    <Divider />

                    <Typography
                      variant="h3"
                      color="primary"
                      sx={{ fontWeight: 700 }}
                    >
                      $ {product.price}
                    </Typography>

                    <Typography color="text.secondary">
                      {product.description}
                    </Typography>

                    <Divider />

                    <Stack direction="row" spacing={2}>
                      <Button variant="contained" size="large">
                        Add to Cart
                      </Button>
                      <Button
                        variant="outlined"
                        size="large"
                        onClick={() => navigate(-1)}
                      >
                        Back
                      </Button>
                    </Stack>
                  </Stack>
                </CardContent>
            </Grid>
          </Grid>
        </MainCard>
      </Grid>
    </Grid>
  );
}