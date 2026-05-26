import PropTypes from 'prop-types';
import { useMemo } from 'react';

import {
  Box,
  Link,
  Stack,
  Typography
} from '@mui/material';

import { DataGrid } from '@mui/x-data-grid';

import { NumericFormat } from 'react-number-format';

import Dot from '../../../components/@extended/Dot';

import { useOrderProducts } from '../../../hooks/useOrderProducts';

function OrderStatus({ status }) {
  let color;
  let title;

  if (status > 50) {
    color = 'success';
    title = 'Approved';
  } else if (status > 25) {
    color = 'warning';
    title = 'Pending';
  } else {
    color = 'error';
    title = 'Rejected';
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      alignItems="center"
      height="100%"
    >
      <Dot color={color} />

      <Typography>
        {title}
      </Typography>
    </Stack>
  );
}

OrderStatus.propTypes = {
  status: PropTypes.number
};

export default function OrderTable({
  apiRef
}) {
  const { products, isLoading } =
    useOrderProducts();

  const rows = useMemo(() => {
    return products.map((product) => ({
      id: product.id,

      tracking_no: 10000 + product.id,

      name: product.title,

      total_order: product.stock,

      status: product.stock,

      amount: product.price * 10
    }));
  }, [products]);

  const columns = [
    {
      field: 'tracking_no',
      headerName: 'Tracking No.',
      flex: 1,
      minWidth: 100,

      renderCell: (params) => (
        <Link
          color="secondary"
          sx={{ cursor: 'pointer' }}
        >
          {params.value}
        </Link>
      )
    },

    {
      field: 'name',
      headerName: 'Product Name',
      minWidth: 300,
      flex: 1.5
    },

    {
      field: 'total_order',
      headerName: 'Total Order',
      type: 'number',
      minWidth: 100,
      align: 'right',
      headerAlign: 'right',
      flex: 1
    },

    {
      field: 'status',
      headerName: 'Status',
      minWidth: 100,
      flex: 1,

      renderCell: (params) => (
        <OrderStatus
          status={params.value}
        />
      )
    },

    {
      field: 'amount',
      headerName: 'Total Amount',
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      minWidth: 100,
      flex: 1,

      renderCell: (params) => (
        <NumericFormat
          value={Number(
            params.value
          ).toFixed(2)}
          displayType="text"
          thousandSeparator
          prefix="$"
        />
      )
    }
  ];

  return (
    <Box
      sx={{
        height: 580,
        width: '100%'
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        apiRef={apiRef}
        loading={isLoading}
        hideFooter
        sx={{
          border: 'none',

          '& .MuiDataGrid-columnHeaders': {
            bgcolor: 'grey.50',
            borderBottom: '1px solid',
            borderColor: 'divider'
          },

          '& .MuiDataGrid-cell': {
            borderBottom: '1px solid',
            borderColor: 'grey.100'
          },

          '& .MuiDataGrid-footerContainer': {
            borderTop: '1px solid',
            borderColor: 'divider'
          }
        }}
      />
    </Box>
  );
}

OrderTable.propTypes = {
  apiRef: PropTypes.any
};