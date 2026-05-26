import { useMemo, useState } from 'react';

import {
  Grid,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  List,
  ListItemButton,
  ListItemText
} from '@mui/material';

import { EllipsisOutlined } from '@ant-design/icons';

import MainCard from '../../../components/MainCard';
import ReportAreaChart from './ReportAreaChart';

import { usePosts } from '../../../hooks/usePosts';

export default function AnalyticsReport() {
  const { posts, isLoading } = usePosts();

  const chartValues = useMemo(
    () => posts.map((post) => post.views),
    [posts]
  );

  const chartLabels = useMemo(
    () =>
      posts.map(
        (_, index) => `Day ${index + 1}`
      ),
    [posts]
  );

  const metrics = useMemo(() => {
    if (!posts.length) {
      return {
        growth: '0',
        ratio: '0',
        risk: 'Calculating...'
      };
    }

    const totalViews = posts.reduce(
      (acc, curr) => acc + curr.views,
      0
    );

    const avgReactions =
      posts.reduce(
        (acc, curr) =>
          acc + curr.reactions.likes,
        0
      ) / posts.length;

    return {
      growth: `+${(
        totalViews / 100
      ).toFixed(2)}%`,

      ratio: `${(
        avgReactions / 100
      ).toFixed(2)}%`,

      risk:
        avgReactions > 50
          ? 'Low'
          : 'Moderate'
    };
  }, [posts]);

  const [anchorEl, setAnchorEl] =
    useState(null);

  const handleOpen = (event) =>
    setAnchorEl(event.currentTarget);

  const handleClose = () =>
    setAnchorEl(null);

  return (
    <>
      <Grid
        container
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <Grid item>
          <Typography variant="h5">
            Analytics Report
          </Typography>
        </Grid>

        <Grid item>
          <IconButton onClick={handleOpen}>
            <EllipsisOutlined
              style={{
                fontSize: '1.25rem'
              }}
            />
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose}>
              Weekly
            </MenuItem>

            <MenuItem onClick={handleClose}>
              Monthly
            </MenuItem>

            <MenuItem onClick={handleClose}>
              Yearly
            </MenuItem>
          </Menu>
        </Grid>
      </Grid>

      <MainCard
        sx={{ mt: 2 }}
        content={false}
      >
        <List
          sx={{
            p: 0,
            '& .MuiListItemButton-root': {
              py: 2
            }
          }}
        >
          <ListItemButton divider>
            <ListItemText primary="Products Growth" />

            <Typography variant="h5">
              {isLoading
                ? '...'
                : metrics.growth}
            </Typography>
          </ListItemButton>

          <ListItemButton divider>
            <ListItemText primary="Products Expenses Ratio" />

            <Typography variant="h5">
              {isLoading
                ? '...'
                : metrics.ratio}
            </Typography>
          </ListItemButton>

          <ListItemButton divider>
            <ListItemText primary="Shipping Risk Cases" />

            <Typography variant="h5">
              {isLoading
                ? '...'
                : metrics.risk}
            </Typography>
          </ListItemButton>
        </List>

        <ReportAreaChart
          chartData={chartValues}
          labels={chartLabels}
          isLoading={isLoading}
        />
      </MainCard>
    </>
  );
}