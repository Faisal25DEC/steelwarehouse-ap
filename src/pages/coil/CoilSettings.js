import { capitalCase } from 'change-case';
// @mui

import { Container, Tab, Box, Tabs } from '@mui/material';
// routes
import { PATH_COIL } from '../../routes/paths';
// hooks
import useTabs from '../../hooks/useTabs';
import useSettings from '../../hooks/useSettings';
// components
import Page from '../../components/Page';
import Iconify from '../../components/Iconify';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
import CoilList from './CoilList';
import ItemList from './ItemList';
import MakeList from './MakeList';
import MachineList from './MachineList';
import GradeList from './GradeList';
import CoilNo from './CoilNo';


export default function CoilSettings() {
    const { themeStretch } = useSettings();
  
    const { currentTab, onChangeTab } = useTabs('Item');
  
    const COIL_SETTINGS_TABS = [
      {
        value: 'Item',
        icon: <Iconify icon={'iconoir:plug-type-l'} width={20} height={20} />,
        component: <ItemList />,
      },
      {
        value: 'Make',
        icon: <Iconify icon={'la:industry'} width={20} height={20} />,
        component: <MakeList />
    },
      {
        value: 'Grade',
        icon: <Iconify icon={'material-symbols:grade-outline-rounded'} width={20} height={20} />,
        component: <GradeList />,
      },
      {
        value: 'Machine',
        icon: <Iconify icon={'mdi:robot-industrial-outline'} width={20} height={20} />,
        component: <MachineList />,
      },
      {
        value: 'Coil Number',
        icon: <Iconify icon={'fluent:book-number-20-regular'} width={20} height={20} />,
        component: <CoilNo />,
      }
    ];
  
    return (
      <Page title="Coil: Coil Settings">
        <Container maxWidth={themeStretch ? false : 'lg'}>
          <HeaderBreadcrumbs
            heading="Coil Settings"
            links={[
              { name: 'Coil', href: PATH_COIL.list },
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
  