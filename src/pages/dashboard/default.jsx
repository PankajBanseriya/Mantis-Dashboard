import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { useGridApiRef } from '@mui/x-data-grid';

import MainCard from '../../components/MainCard';
import AnalyticEcommerce from '../../components/cards/statistics/AnalyticEcommerce';
import OrdersTable from '../../sections/dashboard/default/OrdersTable';
import AnalyticsReport from '../../sections/dashboard/default/AnalyticsReport';

import { useDashboardProducts } from '../../hooks/useDashboardProducts';
import { useDashboardUsers } from '../../hooks/useDashboardUsers';
import { useDashboardQuotes } from '../../hooks/useDashboardQuotes';

import EllipsisOutlined from '@ant-design/icons/EllipsisOutlined';
import { useState } from 'react';

export default function DashboardDefault() {
  const [orderMenuAnchor, setOrderMenuAnchor] = useState(null);

  const apiRef = useGridApiRef();

  const { products } = useDashboardProducts();
  const { users } = useDashboardUsers();
  const { quotes } = useDashboardQuotes();

  const handleExportCSV = () => {
    apiRef.current.exportDataAsCsv({
      fileName: 'OrderData'
    });

    handleOrderMenuClose();
  };

  const handlePrint = () => {
    apiRef.current.exportDataAsPrint();

    handleOrderMenuClose();
  };

  const handleOrderMenuClick = (event) => {
    setOrderMenuAnchor(event.currentTarget);
  };

  const handleOrderMenuClose = () => {
    setOrderMenuAnchor(null);
  };

  return (
    <Grid
      container
      rowSpacing={4.5}
      columnSpacing={2.75}
    >
      <Grid
        sx={{ mb: -2.25 }}
        size={12}
      >
        <Typography variant="h2">
          Dashboard
        </Typography>
      </Grid>
      <Grid
        size={{
          xs: 12,
          sm: 6,
          lg: 3
        }}
      >
        <AnalyticEcommerce
          title="Total Products"
          count={
            products?.total?.toLocaleString() || '0'
          }
          percentage={59.3}
          extra="35,000"
        />
      </Grid>

      <Grid
        size={{
          xs: 12,
          sm: 6,
          lg: 3
        }}
      >
        <AnalyticEcommerce
          title="Total Users"
          count={
            users?.total?.toLocaleString() || '0'
          }
          percentage={70.5}
          isLoss
          color="warning"
          extra="8,900"
        />
      </Grid>

      <Grid
        size={{
          xs: 12,
          sm: 6,
          lg: 3
        }}
      >
        <AnalyticEcommerce
          title="Active Orders"
          count={
            quotes?.total?.toLocaleString() || '0'
          }
          percentage={27.4}
          isLoss
          color="error"
          extra="1,943"
        />
      </Grid>

      <Grid
        size={{
          xs: 12,
          sm: 6,
          lg: 3
        }}
      >
        <AnalyticEcommerce
          title="Total Sales"
          count="$35,078"
          percentage={27.4}
          extra="$20,395"
        />
      </Grid>

      <Grid
        size={{
          xs: 12,
          md: 7,
          lg: 8
        }}
      >
        <Grid
          container
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Grid>
            <Typography variant="h5">
              Recent Orders
            </Typography>
          </Grid>

          <Grid>
            <IconButton
              onClick={handleOrderMenuClick}
            >
              <EllipsisOutlined
                style={{
                  fontSize: '1.25rem'
                }}
              />
            </IconButton>

            <Menu
              anchorEl={orderMenuAnchor}
              onClose={handleOrderMenuClose}
              open={Boolean(orderMenuAnchor)}
            >
              <MenuItem onClick={handleExportCSV}>
                Export as CSV
              </MenuItem>

              <MenuItem onClick={handleExportCSV}>
                Export as Excel
              </MenuItem>

              <MenuItem onClick={handlePrint}>
                Print Table
              </MenuItem>
            </Menu>
          </Grid>
        </Grid>

        <MainCard
          sx={{ mt: 2 }}
          content={false}
        >
          <OrdersTable apiRef={apiRef} />
        </MainCard>
      </Grid>

      <Grid
        size={{
          xs: 12,
          md: 5,
          lg: 4
        }}
      >
        <AnalyticsReport />
      </Grid>
    </Grid>
  );
}