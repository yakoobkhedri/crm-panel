'use client';

import FusePageSimple from '@fuse/core/FusePageSimple';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import FuseLoading from '@fuse/core/FuseLoading';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useSalesChart } from '../../api/hooks/useSalesChart';

function ChartsAppView() {
	const { data: salesData, isLoading } = useSalesChart();

	if (isLoading) {
		return <FuseLoading />;
	}

	// نمودار خطی
	const lineChartOptions: ApexOptions = {
		chart: {
			type: 'line',
			toolbar: { show: false }
		},
		stroke: { curve: 'smooth', width: 3 },
		colors: ['#2196f3'],
		xaxis: {
			categories: salesData?.map((d) => d.month) || []
		},
		yaxis: {
			labels: {
				formatter: (val) => `${(val / 1000000).toFixed(0)}M`
			}
		},
		tooltip: {
			y: {
				formatter: (val) => `${val.toLocaleString()} تومان`
			}
		}
	};

	const lineChartSeries = [
		{
			name: 'فروش',
			data: salesData?.map((d) => d.sales) || []
		}
	];

	// نمودار ستونی
	const barChartOptions: ApexOptions = {
		chart: {
			type: 'bar',
			toolbar: { show: false }
		},
		colors: ['#4caf50'],
		xaxis: {
			categories: salesData?.map((d) => d.month) || []
		},
		plotOptions: {
			bar: { borderRadius: 4, columnWidth: '50%' }
		}
	};

	const barChartSeries = [
		{
			name: 'سفارشات',
			data: salesData?.map((d) => d.orders) || []
		}
	];

	// نمودار دایره‌ای
	const pieChartOptions: ApexOptions = {
		chart: { type: 'pie' },
		labels: salesData?.map((d) => d.month) || [],
		colors: ['#2196f3', '#4caf50', '#ff9800', '#f44336', '#9c27b0', '#00bcd4']
	};

	const pieChartSeries = salesData?.map((d) => d.sales) || [];

	return (
		<FusePageSimple
			header={
				<div className="px-6 py-4">
					<Typography className="text-3xl font-bold">نمودارها</Typography>
					<Typography color="text.secondary">گزارش‌های تصویری CRM</Typography>
				</div>
			}
			content={
				<div className="p-6">
					<Grid
						container
						spacing={3}
					>
						{/* نمودار خطی */}
						<Grid size={{ xs: 12, md: 8 }}>
							<Card>
								<CardHeader title="روند فروش" />
								<CardContent>
									<Chart
										options={lineChartOptions}
										series={lineChartSeries}
										type="line"
										height={350}
									/>
								</CardContent>
							</Card>
						</Grid>

						{/* نمودار دایره‌ای */}
						<Grid size={{ xs: 12, md: 4 }}>
							<Card>
								<CardHeader title="سهم ماهانه" />
								<CardContent>
									<Chart
										options={pieChartOptions}
										series={pieChartSeries}
										type="pie"
										height={350}
									/>
								</CardContent>
							</Card>
						</Grid>

						{/* نمودار ستونی */}
						<Grid size={{ xs: 12 }}>
							<Card>
								<CardHeader title="تعداد سفارشات" />
								<CardContent>
									<Chart
										options={barChartOptions}
										series={barChartSeries}
										type="bar"
										height={350}
									/>
								</CardContent>
							</Card>
						</Grid>
					</Grid>
				</div>
			}
		/>
	);
}

export default ChartsAppView;
