import { useCustomer } from '../../api/hooks/customers/useCustomer';

type CustomerTitleProps = {
	customerId?: string;
};

function CustomerTitle(props: CustomerTitleProps) {
	const { customerId } = props;
	const { data: Customer } = useCustomer(customerId);

	return Customer?.name || 'Customer';
}

export default CustomerTitle;
