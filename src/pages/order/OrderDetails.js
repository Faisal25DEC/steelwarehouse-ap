import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
// @mui
import { Container } from '@mui/material';
import { useSelector } from 'react-redux';
// routes
import { PATH_ADMIN_ORG, PATH_DASHBOARD, PATH_SALE } from '../../routes/paths';
// _mock_
import { _invoices } from '../../_mock';
// hooks
import useSettings from '../../hooks/useSettings';
// components
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// sections
import Order from './details';
import { getOrderById } from '../../redux/slices/saleOrder';


import { dispatch } from '../../redux/store';
import { SkeletonProduct } from '../../components/skeleton';

// ----------------------------------------------------------------------

export default function OrderDetails() {
  const { themeStretch } = useSettings();
  const { OrderById, isLoading } = useSelector((state) => state.saleOrder);

  const { id = '' } = useParams();

  useEffect (() => {
    dispatch(getOrderById(id));
  }, [dispatch,id]);

//  const orderById = {
//     date: 1666719808001,
//     status: 1,
//     priority: 1,
//     deliveryDate: 1666719374559,
//     customerName: 'S N Steel Traders' ,
//     lastUpdate: 1666719808001,
//     addedEmpName: 'Syed Nawaz',
//     modifiedEmpName: 'Syed Nawaz',
//     deliveryAddress: {
//       type: 2,
//       street1: s,
//       street2: s,
//       city: s,
//       state: s,
//       pinCode: 12,
//       id: 1
//     },
//     billingAddress: {
//       type: 2,
//       street1: s,
//       street2: s,
//       city: s,
//       state: s,
//       pinCode: 12,
//       id: 1
//     },
//     orderItemResponseList: [
//       {
//         thick: 5,
//         width: 2200,
//         length: 1200,
//         qty: 1,
//         make: 'TATA STEEL',
//         grade: Grade,
//         subGrade: 'HRBO',
//         type: 'HR',
//         id: 8
//       }]
//     }
  return (
    <>
    {!isLoading && (
    <Page title="Order: View">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Order Details"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'Order', href: PATH_SALE.order.list},
            { name: `# ${OrderById?.id}` || '' },
          ]}
        />

        <Order order={OrderById} />
      </Container>
    </Page>
     )}

     {/* {isLoading && <SkeletonProduct />} */}
     </>
  );
}
