import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import * as Yup from "yup";
import { Link as RouterLink } from 'react-router-dom';
// @mui
import {
  Box, Button, Card, Container, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Switch, Table, TableBody, TableContainer,
  TablePagination, Link
} from "@mui/material";
// @mui
import { LoadingButton } from "@mui/lab";
import { useForm } from "react-hook-form";
import { PATH_ADMIN_ORG } from "../../../routes/paths";
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';

import { updateCustomerList, getCustomerDetailList, updateCustomerStatus } from "../../../redux/slices/admin";

import axios from "../../../utils/axios";

import {
  FormProvider, RHFTextField
} from "../../../components/hook-form";

import LoadingScreen from "../../../components/LoadingScreen";
import { useDispatch, useSelector } from "../../../redux/store";
// routes
// hooks
import useSettings from "../../../hooks/useSettings";
import useTable, { emptyRows, getComparator } from "../../../hooks/useTable";
import useTabs from "../../../hooks/useTabs";

// components
import Iconify from "../../../components/Iconify";
import Page from "../../../components/Page";
import Scrollbar from "../../../components/Scrollbar";
import {
  TableEmptyRows,
  TableHeadCustom,
  TableNoData
} from "../../../components/table";

import CoilSettingTableRow from "../../coil/CoilSettingTableRow";

// ----------------------------------------------------------------------

const TABLE_HEAD = [
    { id: "customerName", label: "Customer Name", align: "left" },
    { id: "status", label: "Customer Status", align: "left" },
    { id: "id", label: "Customer ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },
  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "center" },
];


// ----------------------------------------------------------------------

export default function Customer() {
  const { dense, page, order, orderBy, rowsPerPage, setPage,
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

  const { enqueueSnackbar } = useSnackbar();

  const AddCustomerSchema = Yup.object().shape({
    name: Yup.string().required("Sale Order Name is required"),
  });

  const EditCustomerSchema = Yup.object().shape({
    name: Yup.string().required("Sale Order Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddCustomerSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data) => {
    try {
      const response = await axios.post("product/type", data);
      if (response.status === 201) {
        enqueueSnackbar("Sale Order added successfully!");

        handleClose();
      } else {
        enqueueSnackbar("Error while adding Sale Order details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }
    reset();
  };

  const onSubmit1 = async () => {
    // console.log(updateCustomerList(id, description, CustomerName));
  };

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  // const [dialog, setDialog] = useState(DIALOG_DATA);
  const dispatch = useDispatch();
  const { customerDetailList, isLoading } = useSelector((state) => state.admin);
  


  useEffect(() => {
    dispatch(getCustomerDetailList());
    console.log(customerDetailList)
  }, [dispatch, open]);

  const handleStatusChange = async (customerID, status) => {
    return updateCustomerStatus(customerID, status);
  };
  const { themeStretch } = useSettings();

  const handleClose = () => {
    setOpen(false);
    setOpenEdit(false);
    reset();
  };
  const handleOpen = () => {
    setOpen(true);
  };
  const [filterName, setFilterName] = useState("");

  const [filterRole, setFilterRole] = useState("all");

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } = useTabs("all");

  const dataFiltered = applySortFilter({
    customerDetailList,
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
    
  return (
    <>
      <Page title='Order: List'>
        <Container maxWidth={themeStretch ? false : "lg"}>
        <HeaderBreadcrumbs
            heading="Customer"
            links={[
              { name: 'List'}
            ]}

            action={
                <Link key='SaleOrder' component={RouterLink} to={PATH_ADMIN_ORG.customer.new}>
                  <Button variant="contained" startIcon={<Iconify icon={'eva:plus-fill'} />}>
                    New Customer
                  </Button>
                </Link>
              }
          />
    
          <Card>
            <Scrollbar>
              <TableContainer sx={{ minWidth: 800, position: "relative" }}>
                {isLoading ? (
                  <LoadingScreen />
                ) : (
                  <Table size={dense ? "small" : "medium"}>
                    <TableHeadCustom
                      order={order}
                      orderBy={orderBy}
                      headLabel={TABLE_HEAD}
                      rowCount={customerDetailList.length}
                      numSelected={selected.length}
                      onSort={onSort}
                    />

                    <TableBody>
                      {dataFiltered
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((row) => (
                          <CoilSettingTableRow
                            key={row.id}
                            row={row}
                            linkTo
                            handleDialog={setOpen}
                            setOpenEdit={setOpenEdit}
                            handleStatusChange={handleStatusChange}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, customerDetailList.length)}
                      />

                      <TableNoData isNotFound={isNotFound} />
                    </TableBody>
                  </Table>
                )}
              </TableContainer>
            </Scrollbar>

            <Box sx={{ position: "relative" }}>
              <TablePagination
                rowsPerPageOptions={[25, 50, 100]}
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
          </Card>
        </Container>
      </Page>
    </>
  );
}

// ----------------------------------------------------------------------

function applySortFilter({ customerDetailList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = customerDetailList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  customerDetailList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    customerDetailList = customerDetailList.filter(
      (customer) => customer.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    customerDetailList = customerDetailList.filter((customer) => customer.status === filterStatus);
  }

  if (filterRole !== "all") {
    customerDetailList = customerDetailList.filter((customer) => customer.role === filterRole);
  }

  return customerDetailList;
}
