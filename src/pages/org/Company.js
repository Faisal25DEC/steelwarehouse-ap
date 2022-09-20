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
import { updateCompanyList, getCompanyList, updateCompanyStatus  } from "../../redux/slices/admin";

import {
  FormProvider,
  RHFSelect,
  RHFSwitch,
  RHFTextField,
  RHFUploadAvatar,
} from "../../components/hook-form";

import LoadingScreen from "../../components/LoadingScreen";
import { useDispatch, useSelector } from "../../redux/store";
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
import {TableEmptyRows, TableHeadCustom, TableNoData, TableSelectedActions } from "../../components/table";

  import CoilSettingTableRow from "../coil/CoilSettingTableRow";

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: "name", label: "Company Name", align: "left" },
  { id: "status", label: "Company Status", align: "left" },
  { id: "id", label: "Company ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },

  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "center" },
];

const DIALOG_DATA = {
  id: "add",
  label: "Add Company",
};

// ----------------------------------------------------------------------

export default function Company() {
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

  const AddCompanySchema = Yup.object().shape({
    name: Yup.string().required("Company Name is required"),
  });

  const EditCompanySchema = Yup.object().shape({
    name: Yup.string().required("Company Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddCompanySchema),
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
        enqueueSnackbar("Company added successfully!");

        handleClose();
      } else {
        enqueueSnackbar("Error while adding Company details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }
    reset();
  };

  const onSubmit1 = async () => {
    console.log(updateCompanyList(id, description, companyName));
  };

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  //const [dialog, setDialog] = useState(DIALOG_DATA);
  const dispatch = useDispatch();
  const { companyList, isLoading } = useSelector((state) => state.admin);
  const [companyName, setCompanyName] = useState("");
  const [description, setDescription] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    dispatch(getCompanyList());
  }, [dispatch, open]);

  const handleStatusChange = async (companyID, status) => {
    return updateCompanyStatus(companyID, status);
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
    companyList,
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
      <Page title='Company'>
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant='contained'
            onClick={handleOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Company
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
                      rowCount={companyList.length}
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
                            setCompanyName={setCompanyName}
                            setDescription={setDescription}
                            setId={setId}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, companyList.length)}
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
          <DialogTitle>Add Company</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField name='name' required label='Enter Company Name' value={"hi"} />

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Company Description'
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Company
                </LoadingButton>
              </DialogActions>
            </FormProvider>
          </DialogContent>
        </>
      </Dialog>
      <Dialog open={openEdit} onClose={handleClose} fullWidth='100%'>
        <>
          <DialogTitle>Edit Company</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={onSubmit1}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField
                  name='name'
                  required
                  label='Enter Company Name'
                  onChange={(e) => setCompanyName(e.target.value)}
                  value={companyName}
                />

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Company Description'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Company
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

function applySortFilter({ companyList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = companyList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  companyList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    companyList = companyList.filter(
      (company) => company.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    companyList = companyList.filter((company) => company.status === filterStatus);
  }

  if (filterRole !== "all") {
    companyList = companyList.filter((company) => company.role === filterRole);
  }

  return companyList;
}
