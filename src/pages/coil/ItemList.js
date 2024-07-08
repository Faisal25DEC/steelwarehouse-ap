import { paramCase } from "change-case";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";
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
  Dialog,
  TextField,
  DialogTitle,
  DialogContent,
  Stack,
  DialogActions,
  DialogContentText,
} from "@mui/material";
// @mui
import { LoadingButton } from "@mui/lab";

import { useForm, Controller } from "react-hook-form";

import axios from "../../utils/axios";

import {
  FormProvider,
  RHFSelect,
  RHFSwitch,
  RHFTextField,
  RHFUploadAvatar,
} from "../../components/hook-form";

import LoadingScreen from "../../components/LoadingScreen";
import { useDispatch, useSelector } from "../../redux/store";
import {
  getCoilItemList,
  updateCoilItemStatus,
  updateCoilItemList,
} from "../../redux/slices/coil";
// routes
import { PATH_COIL } from "../../routes/paths";
// hooks
import useTabs from "../../hooks/useTabs";
import useSettings from "../../hooks/useSettings";
import useTable, { getComparator, emptyRows } from "../../hooks/useTable";

// components
import Page from "../../components/Page";
import Iconify from "../../components/Iconify";
import Scrollbar from "../../components/Scrollbar";
import {
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TableSelectedActions,
} from "../../components/table";

import CoilSettingTableRow from "./CoilSettingTableRow";

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: "name", label: "Item Name", align: "left" },
  { id: "status", label: "Item Status", align: "left" },
  { id: "id", label: "Item ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },

  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "center" },
];

const DIALOG_DATA = {
  id: "add",
  label: "Add Item",
};

// ----------------------------------------------------------------------

export default function ItemList() {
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

  const AddItemSchema = Yup.object().shape({
    name: Yup.string().required("Item Name is required"),
  });

  const EditItemSchema = Yup.object().shape({
    name: Yup.string().required("Item Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddItemSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data) => {
    try {
      const response = await axios.post("/product/type", data);
      if (response.status === 201) {
        enqueueSnackbar("Item added successfully!");
        handleClose();
        reset();
      } else {
        enqueueSnackbar("Error while adding Item details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
      console.log(error);
    }
  };

  const onSubmit1 = async () => {
    console.log(updateCoilItemList(id, description, itemName));
  };

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  // const [dialog, setDialog] = useState(DIALOG_DATA);
  const dispatch = useDispatch();
  const { itemList, isLoading } = useSelector((state) => state.coil);

  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    dispatch(getCoilItemList());
  }, [dispatch, open]);

  const handleStatusChange = async (itemID, status) => {
    return updateCoilItemStatus(itemID, status);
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

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } =
    useTabs("all");

  const dataFiltered = applySortFilter({
    itemList,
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
      <Page title="Item: List">
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant="contained"
            onClick={handleOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Item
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
                      rowCount={itemList.length}
                      numSelected={selected.length}
                      onSort={onSort}
                    />

                    <TableBody>
                      {dataFiltered
                        .slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        .map((row) => (
                          <CoilSettingTableRow
                            key={row.id}
                            row={row}
                            handleDialog={setOpen}
                            setOpenEdit={setOpenEdit}
                            handleStatusChange={handleStatusChange}
                            setItemName={setItemName}
                            setDescription={setDescription}
                            setId={setId}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(
                          page,
                          rowsPerPage,
                          itemList.length
                        )}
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
                sx={{ px: 3, py: 1.5, top: 0, position: { md: "absolute" } }}
              />
            </Box>
          </Card>
        </Container>
      </Page>

      <Dialog open={open} onClose={handleClose} fullWidth="100%">
        <>
          <DialogTitle>Add Item</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField name="name" required label="Enter Item Name" />

                <RHFTextField
                  name="description"
                  multiline
                  rows={4}
                  label="Enter Item Description"
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color="inherit">
                  Cancel
                </Button>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
                >
                  Save Item
                </LoadingButton>
              </DialogActions>
            </FormProvider>
          </DialogContent>
        </>
      </Dialog>
      <Dialog open={openEdit} onClose={handleClose} fullWidth="100%">
        <>
          <DialogTitle>Edit Item</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={onSubmit1}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField
                  name="name"
                  required
                  label="Enter Item Name"
                  onChange={(e) => setItemName(e.target.value)}
                  value={itemName}
                />

                <RHFTextField
                  name="description"
                  multiline
                  rows={4}
                  label="Enter Item Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color="inherit">
                  Cancel
                </Button>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
                >
                  Save Item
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

function applySortFilter({
  itemList,
  comparator,
  filterName,
  filterStatus,
  filterRole,
}) {
  const stabilizedThis = itemList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  itemList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    itemList = itemList.filter(
      (item) => item.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    itemList = itemList.filter((item) => item.status === filterStatus);
  }

  if (filterRole !== "all") {
    itemList = itemList.filter((item) => item.role === filterRole);
  }

  return itemList;
}
