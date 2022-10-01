// @mui
import { Card, Container } from '@mui/material';
// routes
import { PATH_ADMIN_ORG, PATH_DASHBOARD } from '../../../routes/paths';
// hooks
import useSettings from '../../../hooks/useSettings';
// layouts
import Layout from '../../../layouts';
// components
import Page from '../../../components/Page';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
// sections
import CustomerNewEditForm from './CustomerNewEditForm';

// ----------------------------------------------------------------------

CustomerCreate.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};

// ----------------------------------------------------------------------

export default function CustomerCreate() {
  const { themeStretch } = useSettings();

  return (
    <Page title="Party / Customer: Create a new party / customer">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Create a new party / customer"
          links={[
            { name: 'Customer List', href: PATH_ADMIN_ORG.customer.list },
            { name: 'New party / customer' },
          ]}
        />
        <Card sx={{ marginBottom: 3 }}/>
        <CustomerNewEditForm />
        
      </Container>
    </Page>
  );
}
