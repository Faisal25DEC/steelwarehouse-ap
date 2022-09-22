import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import * as Yup from "yup";
import NextLink from 'next/link';

import { Link as RouterLink } from 'react-router-dom';
// @mui
import {
  Box, Button, Card, Container, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Switch, Table, TableBody, TableContainer,
  TablePagination, Link
} from "@mui/material";
// @mui
import { LoadingButton } from "@mui/lab";
import { useForm } from "react-hook-form";
import { PATH_SALE } from "../../routes/paths";
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';

import { updateSaleOrderList, getSaleOrderList, updateSaleOrderStatus } from "../../redux/slices/saleOrder";

import axios from "../../utils/axios";

import {
  FormProvider, RHFTextField
} from "../../components/hook-form";

import LoadingScreen from "../../components/LoadingScreen";
import { useDispatch, useSelector } from "../../redux/store";
// routes
// hooks
import useSettings from "../../hooks/useSettings";
import useTable, { emptyRows, getComparator } from "../../hooks/useTable";
import useTabs from "../../hooks/useTabs";
// _mock_
// components
import Iconify from "../../components/Iconify";
import Page from "../../components/Page";
import Scrollbar from "../../components/Scrollbar";
import {
  TableEmptyRows,
  TableHeadCustom,
  TableNoData
} from "../../components/table";

import CoilSettingTableRow from "../coil/CoilSettingTableRow";

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: "id", label: "Order ID", align: "left" },
  { id: "status", label: "Order Status", align: "left" },
  { id: "customerName", label: "Customer Name", align: "left" },
  { id: "priority", label: "Priority", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },
  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "center" },
];


// ----------------------------------------------------------------------

export default function SaleOrder() {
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

  const { enqueueSnackbar } = useSnackbar();

  const AddSaleOrderSchema = Yup.object().shape({
    name: Yup.string().required("Sale Order Name is required"),
  });

  const EditSaleOrderSchema = Yup.object().shape({
    name: Yup.string().required("Sale Order Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddSaleOrderSchema),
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
    // console.log(updateSaleOrderList(id, description, saleOrderName));
  };

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  // const [dialog, setDialog] = useState(DIALOG_DATA);
  const dispatch = useDispatch();
  const { SaleOrderList, isLoading } = useSelector((state) => state.saleOrder);
  


  useEffect(() => {
    dispatch(getSaleOrderList());
  }, [dispatch, open]);

  const handleStatusChange = async (saleOrderID, status) => {
    return updateSaleOrderStatus(saleOrderID, status);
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
    SaleOrderList,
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
            heading="Order"
            links={[
              { name: 'List'}
            ]}

            action={

              <Link
      key='Nama'
      variant="body2"
      component={RouterLink}
      to={PATH_SALE.order.new}
      // sx={{
      //   lineHeight: 2,
      //   display: 'flex',
      //   alignItems: 'center',
      //   color: 'text.primary',
      //   '& > div': { display: 'inherit' },
      // }}
    >
      <Button variant="contained" startIcon={<Iconify icon={'eva:plus-fill'} />}>
                New Orders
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
                      rowCount={SaleOrderList.length}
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
                            handleDialog={setOpen}
                            setOpenEdit={setOpenEdit}
                            handleStatusChange={handleStatusChange}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, SaleOrderList.length)}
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

function applySortFilter({ SaleOrderList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = SaleOrderList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  SaleOrderList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    SaleOrderList = SaleOrderList.filter(
      (saleOrder) => saleOrder.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    SaleOrderList = SaleOrderList.filter((saleOrder) => saleOrder.status === filterStatus);
  }

  if (filterRole !== "all") {
    SaleOrderList = SaleOrderList.filter((saleOrder) => saleOrder.role === filterRole);
  }

  return SaleOrderList;
}
