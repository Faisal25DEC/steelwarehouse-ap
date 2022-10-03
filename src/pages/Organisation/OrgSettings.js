import { capitalCase } from 'change-case';
// @mui

import { Container, Tab, Box, Tabs } from '@mui/material';
// routes
import { PATH_COIL, PATH_ADMIN_ORG } from '../../routes/paths';
// hooks
import useTabs from '../../hooks/useTabs';
import useSettings from '../../hooks/useSettings';
// components
import Page from '../../components/Page';
import Iconify from '../../components/Iconify';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
import Company from './Company';
import Department from './Department';
import Designation from './Designation';
import Employee from './Employee';
import Warehouse from './Warehouse';


export default function OrgSettings() {
    const { themeStretch } = useSettings();
  
    const { currentTab, onChangeTab } = useTabs('Employee');
  
    const COIL_SETTINGS_TABS = [
      {
        value: 'Employee',
        icon: <Iconify icon={'clarity:employee-group-solid'} width={20} height={20} />,
        component: <Employee />,
      },
      {
        value: 'Company',
        icon: <Iconify icon={'fa6-solid:warehouse'} width={20} height={20} />,
        component: <Company />
    },
      {
        value: 'Department',
        icon: <Iconify icon={'mingcute:department-fill'} width={20} height={20} />,
        component: <Department />,
      },
      {
        value: 'Designation',
        icon: <Iconify icon={'carbon:user-role'} width={20} height={20} />,
        component: <Designation />,
      },
      {
        value: 'Warehouse',
        icon: <Iconify icon={'mingcute:warehpuse-fill'} width={20} height={20} />,
        component: <Warehouse />,
      }
    ];
  
    return (
      <Page title="Organisation: Organisation Settings">
        <Container maxWidth={themeStretch ? false : 'lg'}>
          <HeaderBreadcrumbs
            heading="Organisation Settings"
            links={[
              { name: 'Organisation', href: PATH_ADMIN_ORG },
              { name: 'Settings' },
            ]}

            action={
              <Tabs
            allowScrollButtonsMobile
            variant="scrollable"
            scrollButtons="auto"
            value={currentTab}
            onChange={onChangeTab}
          >
            {COIL_SETTINGS_TABS.map((tab) => (
              <Tab disableRipple key={tab.value} label={capitalCase(tab.value)} icon={tab.icon} value={tab.value} />
            ))}
          </Tabs>
            }
          />
          <Box sx={{ mb: 5 }} />
  
          {COIL_SETTINGS_TABS.map((tab) => {
            const isMatched = tab.value === currentTab;
            return isMatched && <Box key={tab.value}>{tab.component}</Box>;
          })}
        </Container>
      </Page>
    );
  }
  