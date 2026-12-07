'use client';

import { ReactNode } from 'react';
import { DealAppContextProvider } from '../../contexts/DealAppContext/DealAppContextProvider';

type DealAppProps = {
	children?: ReactNode;
};

/**
 * The Deal app.
 */
function DealApp(props: DealAppProps) {
	const { children } = props;
	return <DealAppContextProvider>{children}</DealAppContextProvider>;
}

export default DealApp;
