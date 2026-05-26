import React, { useState } from 'react';

// material-ui
import {
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
  MenuItem,
  Select,
  InputAdornment,
  Snackbar,
  Alert,
  CircularProgress
} from '@mui/material';

// third-party
import * as Yup from 'yup';
import { Formik } from 'formik';
import axios from 'axios';

// project imports
import MainCard from '../../components/MainCard';

const AddProduct = () => {
  const [toast, setToast] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const handleCloseToast = () => {
    setToast({
      open: false,
      message: '',
      severity: 'success'
    });
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h3">Add New Product</Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }} sx={{ mx: 'auto' }}>
          <MainCard title="Product Information">
            <Formik
              initialValues={{
                title: '',
                category: '',
                price: '',
                stock: '',
                description: ''
              }}
              validationSchema={Yup.object().shape({
                title: Yup.string().max(255).required('Product title is required'),
                category: Yup.string().required('Category is required'),
                price: Yup.number()
                  .typeError('Price must be a number')
                  .positive('Price must be positive')
                  .required('Price is required'),
                stock: Yup.number()
                  .typeError('Stock must be a number')
                  .integer('Stock must be integer')
                  .min(0)
                  .required('Stock quantity is required'),
                description: Yup.string().max(500).required('Description is required')
              })}
              onSubmit={async (values, { setStatus, setSubmitting, resetForm }) => {
                try {
                  setSubmitting(true);

                  const response = await axios.post('https://dummyjson.com/products/add', values);
                  console.log(response)

                  if (response.status === 200 || response.status === 201) {
                    setToast({
                      open: true,
                      message: 'Product Created Successfully!',
                      severity: 'success'
                    });
                    console.log("Add Product Response:", response);
                    resetForm();
                    setStatus({ success: true });
                  }
                } catch (err) {
                  setStatus({ success: false });

                  setToast({
                    open: true,
                    message: err?.message || 'Something went wrong',
                    severity: 'error'
                  });
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                <form noValidate onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="product-title">Product Title*</InputLabel>

                        <OutlinedInput
                          id="product-title"
                          type="text"
                          value={values.title}
                          name="title"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          placeholder="Enter product title"
                          fullWidth
                          error={Boolean(touched.title && errors.title)}
                        />

                        {touched.title && errors.title && (
                          <FormHelperText error>{errors.title}</FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="product-category">Category*</InputLabel>

                        <Select
                          id="product-category"
                          name="category"
                          value={values.category}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={Boolean(touched.category && errors.category)}
                          displayEmpty
                          fullWidth
                        >
                          <MenuItem value="" disabled>
                            Select Category
                          </MenuItem>

                          <MenuItem value="smartphones">Smartphones</MenuItem>
                          <MenuItem value="laptops">Laptops</MenuItem>
                          <MenuItem value="fragrances">Fragrances</MenuItem>
                          <MenuItem value="skincare">Skincare</MenuItem>
                          <MenuItem value="groceries">Groceries</MenuItem>
                        </Select>

                        {touched.category && errors.category && (
                          <FormHelperText error>{errors.category}</FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="product-price">Price*</InputLabel>

                        <OutlinedInput
                          id="product-price"
                          type="number"
                          value={values.price}
                          name="price"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          startAdornment={<InputAdornment position="start">$</InputAdornment>}
                          fullWidth
                          error={Boolean(touched.price && errors.price)}
                        />

                        {touched.price && errors.price && (
                          <FormHelperText error>{errors.price}</FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="product-stock">Stock Quantity*</InputLabel>

                        <OutlinedInput
                          id="product-stock"
                          type="number"
                          value={values.stock}
                          name="stock"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          placeholder="0"
                          fullWidth
                          error={Boolean(touched.stock && errors.stock)}
                        />

                        {touched.stock && errors.stock && (
                          <FormHelperText error>{errors.stock}</FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    {/* Description */}
                    <Grid size={{ xs: 12 }}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="product-description">Description*</InputLabel>

                        <OutlinedInput
                          id="product-description"
                          multiline
                          rows={4}
                          value={values.description}
                          name="description"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          placeholder="Enter product description"
                          fullWidth
                          error={Boolean(touched.description && errors.description)}
                        />

                        {touched.description && errors.description && (
                          <FormHelperText error>{errors.description}</FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    {/* Submit Button */}
                    <Grid size={{ xs: 12 }}>
                      <Button
                        disableElevation
                        disabled={isSubmitting}
                        fullWidth
                        size="large"
                        type="submit"
                        variant="contained"
                        color="primary"
                        sx={{ py: 1.5 }}
                      >
                        {isSubmitting ? (
                          <Stack direction="row" spacing={1} alignItems="center">
                            <CircularProgress size={20} color="inherit" />
                            <span>Creating...</span>
                          </Stack>
                        ) : (
                          'Create Product'
                        )}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              )}
            </Formik>
          </MainCard>
        </Grid>
      </Grid>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={handleCloseToast}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <Alert
          onClose={handleCloseToast}
          severity={toast.severity}
          variant="standard"
          sx={{ width: '100%' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddProduct;
