import { useEffect } from "react";
// @mui
import { Container } from '@mui/material';
// routes
import { PATH_SALE } from '../../routes/paths';
// hooks
import useSettings from '../../hooks/useSettings';
// layouts
import Layout from '../../layouts';

// components
import LoadingScreen from "../../components/LoadingScreen";
import { useDispatch, useSelector } from "../../redux/store";

import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// sections
import InvoiceNewEditForm from '../../sections/@dashboard/invoice/new-edit-form'
// ----------------------------------------------------------------------

import { getCustomerList } from "../../redux/slices/admin";

NewSaleOrder.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};

// ----------------------------------------------------------------------

export default function NewSaleOrder() {
  const dispatch = useDispatch();
  const {customerList, isLoading} = useSelector((state) => state.admin);
  const { themeStretch } = useSettings();
  
  useEffect(() => {
    dispatch(getCustomerList());
  }, [dispatch]);

  return (
    <Page title="Sale Order: Create a new order">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Create a new order"
          links={[
            { name: 'Order List', href: PATH_SALE.order.list },
            { name: 'New Order' },
          ]}
        />
        {isLoading ? 
        <LoadingScreen />
        :
        <InvoiceNewEditForm customerList={customerList} isEdit={false} />
        }
      </Container>
    </Page>
  );
}
