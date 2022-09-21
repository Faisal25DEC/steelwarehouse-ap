// @mui
import { Container } from '@mui/material';
// routes
import { PATH_SALE } from '../../routes/paths';
// hooks
import useSettings from '../../hooks/useSettings';
// layouts
import Layout from '../../layouts';
// components
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// sections
import InvoiceNewEditForm from '../../sections/@dashboard/invoice/new-edit-form'
// ----------------------------------------------------------------------

NewSaleOrder.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};

// ----------------------------------------------------------------------

export default function NewSaleOrder() {
  const { themeStretch } = useSettings();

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
        <InvoiceNewEditForm />
      </Container>
    </Page>
  );
}
