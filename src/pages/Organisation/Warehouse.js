import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import * as Yup from "yup";
// @mui
import {
  Box, Button, Card, Container, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Switch, Table, TableBody, TableContainer,
  TablePagination
} from "@mui/material";
// @mui
import { LoadingButton } from "@mui/lab";

import { useForm } from "react-hook-form";

import { updateWarehouseList,getWarehouseList, updateWarehouseStatus } from "../../redux/slices/admin";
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
  { id: "name", label: "Warehouse Name", align: "left" },
  { id: "status", label: "Warehouse Status", align: "left" },
  { id: "id", label: "Warehouse ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },

  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "center" },
];

const DIALOG_DATA = {
  id: "add",
  label: "Add Warehouse",
};

// ----------------------------------------------------------------------

export default function Warehouse() {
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
  const [warehouseName, setWarehouseName] = useState("");
  const [description, setDescription] = useState("");
  const [id, setId] = useState("");
  const AddWarehouseSchema = Yup.object().shape({
    warehouseName: Yup.string().required("Warehouse Name is required"),
  });

  const EditWarehouseSchema = Yup.object().shape({
    warehouseName: Yup.string().required("Warehouse Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddWarehouseSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async () => {

    const data = {warehouseName, description}
console.log(data)
    try {
      const response = await axios.post("api/warehouse", data);
      if (response.status === 201) {
        enqueueSnackbar("Warehouse added successfully!");

        handleClose();
        reset();
      } else {
        enqueueSnackbar("Error while adding Warehouse details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }
  };

  const onSubmit1 = async () => {
    console.log(updateWarehouseList(id, description, warehouseName));
  };

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  // const [dialog, setDialog] = useState(DIALOG_DATA);
  const dispatch = useDispatch();
  const { warehouseList, isLoading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getWarehouseList());
  }, [dispatch, open]);

  const handleStatusChange = async (warehouseID, status) => {
    return updateWarehouseStatus(warehouseID, status);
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
    warehouseList,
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
      <Page title='Warehouse: List'>
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant='contained'
            onClick={handleOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Warehouse
          </Button>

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
                      rowCount={warehouseList.length}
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
                            setWarehouseName={setWarehouseName}
                            setDescription={setDescription}
                            setId={setId}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, warehouseList.length)}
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

      <Dialog open={open} onClose={handleClose} fullWidth='100%'>
        <>
          <DialogTitle>Add Warehouse</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={()=>{ 
            console.log(onSubmit);
           // handleSubmit(onSubmit)
            
          }
          } >
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField name='name' required label='Enter Warehouse Name' value={warehouseName} 
                   onChange={(e) => {
                    setWarehouseName(e.target.value);
                   }}/>

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Warehouse Description'
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                  }}
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Warehouse
                </LoadingButton>
              </DialogActions>
            </FormProvider>
          </DialogContent>
        </>
      </Dialog>
      <Dialog open={openEdit} onClose={handleClose} fullWidth='100%'>
        <>
          <DialogTitle>Edit Warehouse</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={onSubmit1}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField
                  name='name'
                  required
                  label='Enter Warehouse Name'
                  onChange={(e) => setWarehouseName(e.target.value)}
                  value={warehouseName}
                />

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Warehouse Description'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Warehouse
                </LoadingButton>
              </DialogActions>
            </FormProvider>
          </DialogContent>
        </>
      </Dialog>
    </>
  );
}

// ----------------------------------------------------------------------

function applySortFilter({ warehouseList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = warehouseList?.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  warehouseList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    warehouseList = warehouseList.filter(
      (warehouse) => warehouse.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    warehouseList = warehouseList.filter((warehouse) => warehouse.status === filterStatus);
  }

  if (filterRole !== "all") {
    warehouseList = warehouseList.filter((warehouse) => warehouse.role === filterRole);
  }

  return warehouseList;
}
