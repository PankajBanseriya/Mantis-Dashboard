import { useTheme } from '@mui/material/styles';
import { chartsGridClasses, LineChart } from '@mui/x-charts';
import Skeleton from '@mui/material/Skeleton';

export default function ReportAreaChart({ chartData, labels, isLoading }) {
  const theme = useTheme();

  if (isLoading) return <Skeleton variant="rectangular" height={340} sx={{ m: 2 }} />;

  return (
    <LineChart
      xAxis={[{ data: labels, scaleType: 'point', disableLine: true, tickSize: 7 }]}
      yAxis={[{ tickMaxStep: 20, position: 'none' }]}
      series={[{ 
        data: chartData, 
        showMark: false, 
        id: 'ReportAreaChart', 
        color: theme.palette.warning.main, 
        label: 'Post Views' 
      }]}
      height={340}
      margin={{ top: 30, bottom: 25, left: 20, right: 20 }}
      sx={{
        '& .MuiLineElement-root': { strokeWidth: 1 },
        [`& .${chartsGridClasses.line}`]: { strokeDasharray: '4 4' },
        '& .MuiChartsAxis-root.MuiChartsAxis-directionX .MuiChartsAxis-tick': { stroke: 'transparent' },
        py: 1.55,
      }}
    />
  );
}