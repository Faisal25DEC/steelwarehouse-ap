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
import { getCoilMakeList, updateCoilMakeStatus } from "../../redux/slices/coil";
// routes
import { PATH_COIL } from "../../routes/paths";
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
import {
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TableSelectedActions,
} from "../../components/table";

import CoilSettingTableRow from "./CoilSettingTableRow";

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: "name", label: "Make Name", align: "left" },
  { id: "status", label: "Make Status", align: "left" },
  { id: "id", label: "Make ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },

  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "center" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "right" },
];

// ----------------------------------------------------------------------

export default function MakeList() {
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

  const AddMakeSchema = Yup.object().shape({
    name: Yup.string().required("Make Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddMakeSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data) => {
    try {
      const response = await axios.post("product/make", data);
      if (response.status === 201) {
        enqueueSnackbar("Make added successfully!");
        handleClose();
      } else {
        enqueueSnackbar("Error while adding Make details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }
    reset();
  };

  const { themeStretch } = useSettings();
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const { makeList, isLoading } = useSelector((state) => state.coil);

  useEffect(() => {
    dispatch(getCoilMakeList());
  }, [dispatch, open]);

  const handleStatusChange = async (makeID, status) => {
    return updateCoilMakeStatus(makeID, status);
  };

  const handleClose = () => {
    setOpen(false);
    reset();
  };
  const [filterName, setFilterName] = useState("");

  const [filterRole, setFilterRole] = useState("all");

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } = useTabs("all");

  const dataFiltered = applySortFilter({
    makeList,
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
      <Page title='Make: List'>
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant='contained'
            onClick={setOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Make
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
                      rowCount={makeList.length}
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
                            handleStatusChange={handleStatusChange}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, makeList.length)}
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
          <DialogTitle>Add Make</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField name='name' label='Enter Make Name *' />

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Make Description'
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Make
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

function applySortFilter({ makeList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = makeList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  makeList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    makeList = makeList.filter(
      (make) => make.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    makeList = makeList.filter((make) => make.status === filterStatus);
  }

  if (filterRole !== "all") {
    makeList = makeList.filter((make) => make.role === filterRole);
  }

  return makeList;
}
