import { paramCase } from 'change-case';
import { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { CSVLink } from "react-csv";
// @mui
import {
  Box,
  Tab,
  Tabs,
  Card,
  Table,
  Switch,
  Button,
  Tooltip,
  Divider,
  TableBody,
  Container,
  IconButton,
  TableContainer,
  TablePagination,
  FormControlLabel,
} from '@mui/material';
import { Icon } from '@iconify/react';

import LoadingScreen from '../../components/LoadingScreen';
import { useDispatch, useSelector } from '../../redux/store';
import { getCoilList } from '../../redux/slices/coil';
// routes
import { PATH_DASHBOARD } from '../../routes/paths';
// hooks
import useTabs from '../../hooks/useTabs';
import useSettings from '../../hooks/useSettings';
import useTable, { getComparator, emptyRows } from '../../hooks/useTable';
// _mock_
import { _userList } from '../../_mock';
// components
import Page from '../../components/Page';
import Iconify from '../../components/Iconify';
import Scrollbar from '../../components/Scrollbar';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
import { TableEmptyRows, TableHeadCustom, TableNoData, TableSelectedActions } from '../../components/table';
// sections
import CoilTableRow from "../../sections/coilList/CoilTableRow";
import CoilTableToolbar from "../../sections/coilList/CoilTableToolbar"

// ----------------------------------------------------------------------

const STATUS_OPTIONS = [ 'in-Stock', 'sold'];

const MAKE_OPTIONS = [
    'all',
  'TATA',
  'JSW',
  'AMNS',
  'SAIL'
];
const csvHeaders = [
  { label: "ITEM", key: "type" },
  { label: "Sub Grade", key: "subGrade" },
  { label: "Grade", key: "grade" },
  { label: "YS", key: "ys" },
  { label: "UTS", key: "uts" },
  { label: "Co. Name", key: "company" },
  { label: "Coil no", key: "coilNumber" },
  { label: "Thick", key: "thick" },
  { label: "Width", key: "width" },
  { label: "Tonnage", key: "currentWeight" },
  { label: "Make", key: "make" },
  { label: "Tonnage", key: "netWeight" }
];

const TABLE_HEAD = [
  { id: 'coilNumber', label: 'Coil No', align: 'left' },
  { id: 'currentWeight', label: 'Current WT (in KG)', align: 'left' },
  { id: 'make', label: 'Make', align: 'left' },
  { id: 'item', label: 'Item', align: 'left' },
  { id: 'grade', label: 'Grade', align: 'left' },
  { id: 'thick', label: 'Thick', align: 'left' },
  { id: 'width', label: 'Width', align: 'left' },
  
  
];

// ----------------------------------------------------------------------

export default function CoilList() {
  const theme = useTheme();
  const {
    dense,
    page,
    order,
    orderBy,
    rowsPerPage,
    setPage,
    //
    selected,
    setSelected,
    onSelectRow,
    onSelectAllRows,
    //
    onSort,
    onChangeDense,
    onChangePage,
    onChangeRowsPerPage,
  } = useTable();

  const dispatch = useDispatch();
  const { coilList, isLoading } = useSelector((state) => state.coil);
  
  useEffect(() => {
    dispatch(getCoilList());
    console.log(coilList)
  }, [dispatch]);

  

  const { themeStretch } = useSettings();

  const navigate = useNavigate();


  const [filterName, setFilterName] = useState('');

  const [filterRole, setFilterRole] = useState('all');

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } = useTabs('in-Stock');

  const handleFilterName = (filterName) => {
    setFilterName(filterName);
    setPage(0);
  };

  const handleFilterRole = (event) => {
    setFilterRole(event.target.value);
  };

  const handleDeleteRow = (id) => {
    const deleteRow = coilList.filter((row) => row.id !== id);
    setSelected([]);
  };

  const handleDeleteRows = (selected) => {
    const deleteRows = coilList.filter((row) => !selected.includes(row.id));
    setSelected([]);
  };

  const handleEditRow = (id) => {
    navigate(PATH_DASHBOARD.user.edit(paramCase(id)));
  };

  const dataFiltered = applySortFilter({
    coilList,
    comparator: getComparator(order, orderBy),
    filterName,
    filterRole,
    filterStatus,
  });

  const denseHeight = dense ? 52 : 72;

  const isNotFound =
    (!dataFiltered.length && !!filterName) ||
    (!dataFiltered.length && !!filterRole) ||
    (!dataFiltered.length && !!filterStatus);

    const csvReport = {
      data: coilList,
      headers: csvHeaders,
      filename: 'coilList.csv'
    };

  return (
    <Page title="Coil: List">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Coil List"
          links={[
            { name: 'List' },
          ]}
        />
        
            <Box sx={{p:3}}>
           
         <CSVLink {...csvReport}>
        
          <Icon icon="fa6-solid:file-csv" fontSize={40} color={theme.palette.primary.main} />
          </CSVLink>
          </Box>
  
       
        <Card>
        {isLoading ? <LoadingScreen/> :
        <>
          
          <Tabs
            allowScrollButtonsMobile
            variant="scrollable"
            scrollButtons="auto"
            value={filterStatus}
            onChange={onChangeFilterStatus}
            sx={{ px: 2, bgcolor: 'background.neutral' }}
          >
            {STATUS_OPTIONS.map((tab) => (
              <Tab disableRipple key={tab} label={tab} value={tab} />
            ))}
          </Tabs>

          <Divider />


          <CoilTableToolbar
            filterName={filterName}
            filterRole={filterRole}
            onFilterName={handleFilterName}
            onFilterRole={handleFilterRole}
            optionsRole={MAKE_OPTIONS}
          />
          <Scrollbar>
            <TableContainer sx={{ minWidth: 800, position: 'relative' }}>
              {selected.length > 0 && (
                <TableSelectedActions
                  dense={dense}
                  numSelected={selected.length}
                  rowCount={coilList.length}
                  onSelectAllRows={(checked) =>
                    onSelectAllRows(
                      checked,
                      coilList.map((row) => row.id)
                    )
                  }
                  actions={
                    <Tooltip title="Delete">
                      <IconButton color="primary" onClick={() => handleDeleteRows(selected)}>
                        <Iconify icon={'eva:trash-2-outline'} />
                      </IconButton>
                    </Tooltip>
                  }
                />
              )}

              <Table size={dense ? 'small' : 'medium'}>
                <TableHeadCustom
                  order={order}
                  orderBy={orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={coilList.length}
                  numSelected={selected.length}
                  onSort={onSort}
               
                />

                <TableBody>
                  {dataFiltered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                    <CoilTableRow
                      key={row.id}
                      row={row}
                      selected={selected.includes(row.id)}
                      onSelectRow={() => onSelectRow(row.id)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                      onEditRow={() => handleEditRow(row.name)}
                    />
                  ))}

                  <TableEmptyRows height={denseHeight} emptyRows={emptyRows(page, rowsPerPage, coilList.length)} />

                  <TableNoData isNotFound={isNotFound} />
                </TableBody>
              </Table>
            </TableContainer>
          </Scrollbar>

          <Box sx={{ position: 'relative' }}>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={dataFiltered.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={onChangePage}
              onRowsPerPageChange={onChangeRowsPerPage}
            />

            <FormControlLabel
              control={<Switch checked={dense} onChange={onChangeDense} />}
              label="Dense"
              sx={{ px: 3, py: 1.5, top: 0, position: { md: 'absolute' } }}
            />
          </Box>
          </>
}
        </Card>

      </Container>
    </Page>
  );
}

// ----------------------------------------------------------------------

function applySortFilter({ coilList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = coilList.map((el, index) => [el, index]);


  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  coilList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    coilList = coilList.filter((item) => item.coilNumber.toLowerCase().indexOf(filterName.toLowerCase()) !== -1);
  }

  if (filterStatus !== 'in-Stock') {
    coilList = coilList.filter((item) => item.status === filterStatus);
  }
  if (filterRole !== 'all') {
    coilList = coilList.filter((item) => item.make === filterRole);
  }

  return coilList;
}
