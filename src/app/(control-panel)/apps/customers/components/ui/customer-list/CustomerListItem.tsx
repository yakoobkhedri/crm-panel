import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import ListItemButton from '@mui/material/ListItemButton';
import { Customer } from '../../../api/types';

type CustomerListItemPropsType = {
	Customer: Customer;
};

/**
 * The Customer list item.
 */
function CustomerListItem(props: CustomerListItemPropsType) {
	const { Customer } = props;

	return (
		<>
			<ListItemButton
				className="border-divider border-b-1 px-4 py-4 md:px-8"
				sx={{ bgcolor: 'background.paper' }}
				component={NavLinkAdapter}
				to={`/apps/customers/${Customer.id}`}
			>
				<ListItemAvatar>
					<Avatar
						alt={Customer.name}
						src={Customer.avatar}
					/>
				</ListItemAvatar>
				<ListItemText
					classes={{ root: 'm-0', primary: 'font-medium leading-5 truncate' }}
					primary={Customer.name}
					secondary={
						<Typography
							className="inline"
							component="span"
							variant="body2"
							color="text.secondary"
						>
							{Customer.title}
						</Typography>
					}
				/>
			</ListItemButton>
		</>
	);
}

export default CustomerListItem;
