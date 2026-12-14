import { motion } from 'motion/react';
import Typography from '@mui/material/Typography';
import { FixedSizeList } from 'react-window';
import { useFilteredCustomers } from '../../../hooks/useFilteredCustomers';
import CustomerListItem from './CustomerListItem';
import FuseLoading from '@fuse/core/FuseLoading';

function CustomersList() {
	const { data: filteredCustomers, isLoading } = useFilteredCustomers();

	if (isLoading) {
		return <FuseLoading />;
	}

	if (filteredCustomers?.length === 0) {
		return (
			<div className="flex h-full flex-1 items-center justify-center">
				<Typography
					color="text.secondary"
					variant="h5"
				>
					مشتری‌ای وجود ندارد!
				</Typography>
			</div>
		);
	}

	return (
		<motion.div
			initial={{ y: 20, opacity: 0 }}
			animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
			className="flex max-h-full w-full flex-auto flex-col"
		>
			<FixedSizeList
				height={600}
				itemCount={filteredCustomers?.length || 0}
				itemSize={72}
				width="100%"
			>
				{({ index, style }) => (
					<div style={style}>
						<CustomerListItem Customer={filteredCustomers[index]} />
					</div>
				)}
			</FixedSizeList>
		</motion.div>
	);
}

export default CustomersList;