import { useState, useMemo } from 'react';

import {
  Box,
  Grid,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
  Tooltip,
  IconButton
} from '@mui/material';

import { DataGrid } from '@mui/x-data-grid';

import {
  DeleteOutlined,
  EyeOutlined,
  SearchOutlined
} from '@ant-design/icons';

import MainCard from '../../components/MainCard';
import { useNavigate } from 'react-router';
import { flex } from '@mui/system';
import { useProducts } from '../../hooks/useProduct';

export default function Products() {
  const [search, setSearch] = useState('');

  const navigate = useNavigate();

  const { products, isLoading } = useProducts();

  const filteredRows = useMemo(() => {
    if (!products) return [];
    console.log(products)

    return products.filter(
      (row) =>
        row.title.toLowerCase().includes(search.toLowerCase()) ||
        row.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const columns = [
    {
      field: 'image',
      headerName: 'Image',
      minWidth: 80,
      renderCell: (params) => (
        <Avatar
          variant="rounded"
          src={params.value}
          sx={{
            width: 40,
            height: 40,
            mt: 0.5,
            bgcolor: 'grey.100'
          }}
        />
      ),
      sortable: false
    },

    {
      field: 'title',
      headerName: 'Product Name',
      flex: 3,
      minWidth: 250,
      renderCell: (params) => (
        <Typography
          color="primary"
          sx={{
            cursor: 'pointer',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            height: '100%'
          }}
          onClick={() => navigate(`/product/${params.row.id}`)}
        >
          {params.value}
        </Typography>
      )
    },

    {
      field: 'category',
      headerName: 'Category',
      flex: 1.5,
      minWidth: 180,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color="secondary.light"
          sx={{
            textTransform: 'capitalize'
            
          }}
        />
      )
    },

    {
      field: 'price',
      headerName: 'Price',
      minWidth: 120,
      renderCell: (params) => (
        <Typography
          sx={{
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            height: '100%'
          }}
        >
          $ {params.value}
        </Typography>
      )
    },

    {
      field: 'rating',
      headerName: 'Rating',
      minWidth: 120,
      renderCell: (params) => (
        <Typography
          color="warning.main"
          sx={{
            display: 'flex',
            alignItems: 'center',
            height: '100%'
          }}
        >
          ★ {params.row.rating?.rate}
        </Typography>
      )
    },

    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 120,
      flex: 1,
      sortable: false,
      renderCell: (params) => (
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          height="100%"
        >
          <Tooltip title="View Details">
            <IconButton
              color="primary"
              size="medium"
              onClick={() => navigate(`/product/${params.row.id}`)}
            >
              <EyeOutlined />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete">
            <IconButton color="error" size="medium">
              <DeleteOutlined />
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ];

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="h2">Products</Typography>
      </Grid>

      {/* SEARCH */}
      <Grid size={{ xs: 12 }}>
        <TextField
          placeholder="Search products..."
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            width: {
              xs: '100%',
              sm: 400
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlined />
              </InputAdornment>
            )
          }}
        />
      </Grid>

      {/* TABLE */}
      <Grid size={{ xs: 12 }}>
        <MainCard content={false}>
          <Box sx={{ height: 450 }}>
            <DataGrid
              rows={filteredRows}
              columns={columns}
              loading={isLoading}
              disableRowSelectionOnClick
              hideFooter
              sx={{
                border: 'none',
                '& .MuiDataGrid-columnHeaders': {
                  bgcolor: 'grey.100'
                },
                '& .MuiDataGrid-cell:focus': {
                  outline: 'none'
                },
                pl: 3,
              }}
            />
          </Box>
        </MainCard>
      </Grid>
    </Grid>
  );
}