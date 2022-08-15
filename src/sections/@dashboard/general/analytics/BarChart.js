import PropTypes from 'prop-types';
import merge from 'lodash/merge';
import ReactApexChart from 'react-apexcharts';
// @mui
import { useTheme, styled } from '@mui/material/styles';
import { Card, CardHeader } from '@mui/material';
// components
import { BaseOptionChart } from '../../../../components/chart';

// ----------------------------------------------------------------------

const CHART_HEIGHT = 405;
const LEGEND_HEIGHT = 0;

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  height: CHART_HEIGHT,
  marginTop: theme.spacing(1),
  '& .apexcharts-canvas svg': { height: CHART_HEIGHT },
  '& .apexcharts-canvas svg,.apexcharts-canvas foreignObject': {
    overflow: 'visible',
  },
  '& .apexcharts-legend': {
    height: LEGEND_HEIGHT,
    alignContent: 'center',
    position: 'relative !important',
    borderTop: `solid 1px ${theme.palette.divider}`,
    top: `calc(${CHART_HEIGHT - LEGEND_HEIGHT}px) !important`,
  },
}));

// ----------------------------------------------------------------------

BarChart.propTypes = {
  title: PropTypes.string,
  chartData: PropTypes.array,
};


export default function BarChart({ title, chartData, ...other }) {
  const theme = useTheme();
  
  const category = chartData.map((i) => i.label);

  const values = chartData.map((i) => i.value);
  const chartOptions = merge(BaseOptionChart(), {
    stroke: { show: false },
    plotOptions: {
      bar: { horizontal: true},
    },
    xaxis: {
      categories: category,
    },
  });

  return (
    <Card {...other}>
      <CardHeader title={title} />
      <ChartWrapperStyle>
        <ReactApexChart type="bar" series={[{ name: "", data: values }]} options={chartOptions}  height="100%"/>
        </ChartWrapperStyle>

    </Card>
  );
}
