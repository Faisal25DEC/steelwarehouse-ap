// @mui
import { Container } from '@mui/material';
// routes
import { PATH_DASHBOARD, PATH_SALE } from '../../routes/paths';
// hooks
import useSettings from '../../hooks/useSettings';
// components
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// sections
import InvoiceNewEditForm from '../../sections/@dashboard/invoice/new-edit-form';

// ----------------------------------------------------------------------

export default function NewSaleOrder() {
  const { themeStretch } = useSettings();

  return (
    <Page title="Sale Order: Create a new sale order">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Add new sale order"
          links={[
            { name: "Order's", href: PATH_SALE.order.list },
            { name: 'New Order' },
          ]}
        />

        <InvoiceNewEditForm />
      </Container>
    </Page>
  );
}
