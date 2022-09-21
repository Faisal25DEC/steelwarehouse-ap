import { paramCase } from "change-case";
import { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
// import { useTheme } from "@mui/material/styles";
// import { CSVLink } from "react-csv";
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
} from "@mui/material";
// import { Icon } from "@iconify/react";

import LoadingScreen from "../../components/LoadingScreen";
import { useDispatch, useSelector } from "../../redux/store";
import { getCoilList } from "../../redux/slices/coil";
// routes
import { PATH_DASHBOARD } from "../../routes/paths";
// hooks
import useTabs from "../../hooks/useTabs";
import useSettings from "../../hooks/useSettings";
import useTable, { getComparator, emptyRows } from "../../hooks/useTable";
// _mock_
import { _userList } from "../../_mock";
// components
import Page from "../../components/Page";
import Iconify from "../../components/Iconify";
import Scrollbar from "../../components/Scrollbar";
import HeaderBreadcrumbs from "../../components/HeaderBreadcrumbs";
import {
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TableSelectedActions,
} from "../../components/table";
// sections
import CoilTableRow from "../../sections/coilList/CoilTableRow";
import CoilTableToolbar from "../../sections/coilList/CoilTableToolbar";

// ----------------------------------------------------------------------

const STATUS_OPTIONS = ["in-Stock", "sold"];

const MAKE_OPTIONS = ["all", "TATA STEEL", "JSW", "AMNS", "SAIL"];
const ITEM_OPTIONS = ["all", "HR COIL", "CRCA COIL"];
const GRADE_OPTIONS = ["all", "E250 BR", "E250 A", "THT024", "AU03"];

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
  { label: "Tonnage", key: "netWeight" },
];

const TABLE_HEAD = [
  { id: "coilNumber", label: "Coil No", align: "left" },
  { id: "currentWeight", label: "Current WT (in KG)", align: "left" },
  { id: "make", label: "Make", align: "left" },
  { id: "item", label: "Item", align: "left" },
  { id: "grade", label: "Grade", align: "left" },
  { id: "thick", label: "Thick", align: "left" },
  { id: "width", label: "Width", align: "left" },
];

// ----------------------------------------------------------------------

export default function CoilList() {
  // const theme = useTheme();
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
  const [coilList] = useState([
    {
      id: 1,
      coilNumber: " - 2829",
      addedDate: 1660747122549,
      netWeight: 15700.0,
      grossWeight: 15700.0,
      currentWeight: 15700.0,
      thick: 4.0,
      width: 1830.0,
      ys: 312.0,
      uts: 464.0,
      vehicleNumber: "KA01AM5268",
      purpose: "Distributions",
      grade: "E250 BR",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
    {
      id: 2,
      coilNumber: " - 2830",
      addedDate: 1660747473281,
      netWeight: 26850.0,
      grossWeight: 26850.0,
      currentWeight: 26850.0,
      thick: 10.0,
      width: 1500.0,
      ys: 436.0,
      uts: 503.0,
      vehicleNumber: "TN37CR4312",
      purpose: "Distributions",
      grade: "E250 A",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
    {
      id: 3,
      coilNumber: " - 2831",
      addedDate: 1660748043459,
      netWeight: 16510.0,
      grossWeight: 16510.0,
      currentWeight: 16510.0,
      thick: 10.0,
      width: 1250.0,
      ys: 547.0,
      uts: 644.0,
      vehicleNumber: "JH24AX3180",
      purpose: "Distributions",
      grade: "THT024",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
    {
      id: 4,
      coilNumber: " - 2832",
      addedDate: 1660748418991,
      netWeight: 19890.0,
      grossWeight: 19890.0,
      currentWeight: 19890.0,
      thick: 10.0,
      width: 1250.0,
      ys: 424.0,
      uts: 561.0,
      vehicleNumber: "JH02AX3180",
      purpose: "Distributions",
      grade: "THT024",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
    {
      id: 5,
      coilNumber: " - 2833",
      addedDate: 1660748704081,
      netWeight: 28275.0,
      grossWeight: 28275.0,
      currentWeight: 28275.0,
      thick: 8.0,
      width: 1500.0,
      ys: 361.0,
      uts: 491.0,
      vehicleNumber: "KA51AF9891",
      purpose: "Distributions",
      grade: "E250 A",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
    {
      id: 6,
      coilNumber: "6830",
      addedDate: 1660749401427,
      netWeight: 24080.0,
      grossWeight: 24165.0,
      currentWeight: 24080.0,
      thick: 3.15,
      width: 1250.0,
      ys: 215.0,
      uts: 332.0,
      vehicleNumber: "KA01AM1435",
      purpose: "Distributions",
      grade: "AU03",
      subGrade: null,
      company: null,
      type: "CRCA COIL",
      make: "TATA STEEL",
    },
    {
      id: 7,
      coilNumber: " - 6831",
      addedDate: 1660795562350,
      netWeight: 30580.0,
      grossWeight: 30580.0,
      currentWeight: 30580.0,
      thick: 5.0,
      width: 1500.0,
      ys: 382.0,
      uts: 425.0,
      vehicleNumber: "KA 01 AH 2502",
      purpose: "Distributions",
      grade: "E250 A",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
    {
      id: 8,
      coilNumber: " - 6832",
      addedDate: 1660817474111,
      netWeight: 29080.0,
      grossWeight: 29080.0,
      currentWeight: 29080.0,
      thick: 3.0,
      width: 1250.0,
      ys: 284.0,
      uts: 371.0,
      vehicleNumber: "RJ 02 GC 2645",
      purpose: "Distributions",
      grade: "E250 A",
      subGrade: null,
      company: null,
      type: "HR COIL",
      make: "TATA STEEL",
    },
  ]);
  const { isLoading } = useSelector((state) => state.coil);

  // useEffect(() => {
  //   dispatch(getCoilList());
  //   console.log(coilList);
  // }, [dispatch]);

  const { themeStretch } = useSettings();

  const navigate = useNavigate();

  const [filterName, setFilterName] = useState("");

  const [filterMake, setFilterMake] = useState("all");

  const [filterItem, setFilterItem] = useState("all");

  const [filterGrade, setFilterGrade] = useState("all");

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } = useTabs("in-Stock");

  const handleFilterName = (filterName) => {
    setFilterName(filterName);
    setPage(0);
  };

  const handleFilterMake = (event) => {
    setFilterMake(event.target.value);
  };

  const handleFilterItem = (event) => {
    setFilterItem(event.target.value);
  };

  const handleFilterGrade = (event) => {
    setFilterGrade(event.target.value);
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
    filterMake,
    filterStatus,
    filterItem,
    filterGrade,
  });

  const denseHeight = dense ? 52 : 72;

  const isNotFound =
    (!dataFiltered.length && !!filterName) ||
    (!dataFiltered.length && !!filterMake) ||
    (!dataFiltered.length && !!filterStatus);

  const csvReport = {
    data: coilList,
    headers: csvHeaders,
    filename: "coilList.csv",
  };

  return (
    <Page title='Coil: List'>
      <Container maxWidth={themeStretch ? false : "lg"}>
        <HeaderBreadcrumbs heading='Coil List' links={[{ name: "List" }]} />
        <Card>
          {isLoading ? (
            <LoadingScreen />
          ) : (
            <>
              <Tabs
                allowScrollButtonsMobile
                variant='scrollable'
                scrollButtons='auto'
                value={filterStatus}
                onChange={onChangeFilterStatus}
                sx={{ px: 2, bgcolor: "background.neutral" }}
              >
                {STATUS_OPTIONS.map((tab) => (
                  <Tab disableRipple key={tab} label={tab} value={tab} />
                ))}
              </Tabs>

              <Divider />

              <CoilTableToolbar
                csvReport={csvReport}
                filterName={filterName}
                filterMake={filterMake}
                filterItem={filterItem}
                filterGrade={filterGrade}
                onFilterName={handleFilterName}
                onFilterMake={handleFilterMake}
                onFilterItem={handleFilterItem}
                onFilterGrade={handleFilterGrade}
                optionsMake={MAKE_OPTIONS}
                optionsItem={ITEM_OPTIONS}
                optionsGrade={GRADE_OPTIONS}
              />
              <Scrollbar>
                <TableContainer sx={{ minWidth: 800, position: "relative" }}>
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
                        <Tooltip title='Delete'>
                          <IconButton color='primary' onClick={() => handleDeleteRows(selected)}>
                            <Iconify icon={"eva:trash-2-outline"} />
                          </IconButton>
                        </Tooltip>
                      }
                    />
                  )}

                  <Table size={dense ? "small" : "medium"}>
                    <TableHeadCustom
                      order={order}
                      orderBy={orderBy}
                      headLabel={TABLE_HEAD}
                      rowCount={coilList.length}
                      numSelected={selected.length}
                      onSort={onSort}
                    />

                    <TableBody>
                      {dataFiltered
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((row) => (
                          <CoilTableRow
                            key={row.id}
                            row={row}
                            selected={selected.includes(row.id)}
                            onSelectRow={() => onSelectRow(row.id)}
                            onDeleteRow={() => handleDeleteRow(row.id)}
                            onEditRow={() => handleEditRow(row.name)}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, coilList.length)}
                      />

                      <TableNoData isNotFound={isNotFound} />
                    </TableBody>
                  </Table>
                </TableContainer>
              </Scrollbar>

              <Box sx={{ position: "relative" }}>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25]}
                  component='div'
                  count={dataFiltered.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={onChangePage}
                  onRowsPerPageChange={onChangeRowsPerPage}
                />

                <FormControlLabel
                  control={<Switch checked={dense} onChange={onChangeDense} />}
                  label='Dense'
                  sx={{ px: 3, py: 1.5, top: 0, position: { md: "absolute" } }}
                />
              </Box>
            </>
          )}
        </Card>
      </Container>
    </Page>
  );
}

// ----------------------------------------------------------------------

function applySortFilter({
  coilList,
  comparator,
  filterName,
  filterStatus,
  filterMake,
  filterItem,
  filterGrade,
}) {
  const stabilizedThis = coilList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  coilList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    coilList = coilList.filter(
      (item) => item.coilNumber.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "in-Stock") {
    coilList = coilList.filter((item) => item.status === filterStatus);
  }
  if (filterMake !== "all" && filterItem !== "all" && filterGrade !== "all") {
    coilList = coilList.filter((coil) => {
      // console.log(coil.item, filterItem);
      return coil.make === filterMake && coil.type === filterItem && coil.grade === filterGrade;
    });
  } else if (filterMake !== "all" && filterItem !== "all") {
    coilList = coilList.filter((coil) => {
      return coil.make === filterMake && coil.type === filterItem;
    });
  } else if (filterItem !== "all" && filterGrade !== "all") {
    coilList = coilList.filter((coil) => {
      return coil.type === filterItem && coil.grade === filterGrade;
    });
  } else if (filterMake !== "all" && filterGrade !== "all") {
    coilList = coilList.filter((coil) => {
      return coil.make === filterMake && coil.grade === filterGrade;
    });
  } else if (filterMake !== "all") {
    coilList = coilList.filter((item) => item.make === filterMake);
  } else if (filterItem !== "all") {
    coilList = coilList.filter((item) => item.type === filterItem);
  } else if (filterGrade !== "all") {
    coilList = coilList.filter((item) => item.grade === filterGrade);
  }

  return coilList;
}
