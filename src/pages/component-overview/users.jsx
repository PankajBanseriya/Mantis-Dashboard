import { useState, useMemo } from 'react';
import { Box, Grid, Stack, Typography, TextField, InputAdornment, Avatar, Chip, IconButton, Tooltip } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { SearchOutlined, EyeOutlined, DeleteOutlined } from '@ant-design/icons';
import MainCard from '../../components/MainCard';
import { minWidth } from '@mui/system';
import { useUsers } from '../../hooks/useUsers';

const fetcher = (url) => axios.get(url).then((res) => res.data);

export default function Users() {
  const [search, setSearch] = useState('');

  const { users, isLoading } = useUsers();

   const filteredRows = useMemo(() => {
    if (!search) return users;

    return users.filter(
      (row) =>
        `${row.firstName} ${row.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        row.email
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [users, search]);

  const columns = [
    {
      field: 'firstName',
      headerName: 'User',
      minWidth: 270,
      flex: 1.5,
      renderCell: (params) => (
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 0.5 }}>
          <Avatar src={params.row.image} sx={{ width: 32, height: 32 }} />
          <Stack>
            <Typography variant="subtitle1">{`${params.row.firstName} ${params.row.lastName}`}</Typography>
            <Typography variant="caption" color="text.secondary">
              {params.row.email}
            </Typography>
          </Stack>
        </Stack>
      )
    },
    {
      field: 'role',
      headerName: 'Role',
      minWidth: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === 'admin' ? 'primary' : 'secondary'}
          variant="combined"
          sx={{ textTransform: 'capitalize' }}
        />
      )
    },
    {
      field: 'company',
      headerName: 'Company',
      flex: 1,
      minWidth: 150,
      valueGetter: (params) => params?.name || 'Freelance'
    },
    {
      field: 'phone',
      headerName: 'Phone',
      minWidth: 150
    },
    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 100,
      sortable: false,
      renderCell: () => (
        <Stack direction="row" spacing={1} height="100%" alignItems="center">
          <Tooltip title="View Details">
            <IconButton color="primary" size="small">
              <EyeOutlined />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete User">
            <IconButton color="error" size="small">
              <DeleteOutlined />
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ];

  return (
    <Grid container spacing={2}>
      <Grid>
        <Typography variant="h2">Users</Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <TextField
            placeholder="Search users..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ width: { xs: '100%', sm: 400 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined />
                </InputAdornment>
              )
            }}
          />
        </Stack>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <MainCard content={false}>
          <Box sx={{ height: 450, width: '100%' }}>
            <DataGrid
              rows={filteredRows}
              columns={columns}
              loading={isLoading}
              hideFooter
              pagination="false"
              disableRowSelectionOnClick
              sx={{
                border: 'none',
                '& .MuiDataGrid-columnHeaders': {
                  bgcolor: 'grey.50',
                  borderBottom: '1px solid',
                  borderColor: 'divider'
                },
                paddingLeft: 2
              }}
            />
          </Box>
        </MainCard>
      </Grid>
    </Grid>
  );
}
