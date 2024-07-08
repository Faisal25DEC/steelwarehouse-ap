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

import CollapsibleTableRow from "./CollapseTableRow";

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
  getCoilGradeList,
  updateCoilGradeStatus,
} from "../../redux/slices/coil";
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
  {},
  { id: "name", label: "Grade Name", align: "left" },
  { id: "status", label: "Grade Status", align: "left" },
  { id: "id", label: "Grade ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },

  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "center" },
];

// ----------------------------------------------------------------------

export default function GradeList() {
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

  const AddGradeSchema = Yup.object().shape({
    name: Yup.string().required("Grade Name is required"),
  });

  const AddSubGradeSchema = Yup.object().shape({
    subName: Yup.string().required("Sub-Grade Name is required"),
    gradeID: Yup.string().required("Select Grade"),
  });

  const methods = useForm({
    resolver: yupResolver(AddGradeSchema),
  });

  const subMethods = useForm({
    resolver: yupResolver(AddSubGradeSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const {
    reset: reset2,
    setError: setError2,
    handleSubmit: handleSubmit2,
    formState: { errors: error2, isSubmitting: isSubmitting2 },
  } = subMethods;

  const onSubmit2 = async (data) => {
    try {
      data.name = data.subName;
      delete data.subName;
      const response = await axios.post(
        "http://139.59.44.201:8080/api/product/grade/subgrade",
        data
      );
      if (response.status === 201) {
        enqueueSnackbar("Sub-Grade added successfully!");
        handleClose();
      } else {
        enqueueSnackbar("Error while adding Sub-Grade details..", {
          variant: "error",
        });
      }
    } catch (error) {
      enqueueSnackbar("Error while adding details..", {
        variant: "error",
      });
    }
    reset2();
  };

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://139.59.44.201:8080/api/product/grade",
        data
      );
      if (response.status === 201) {
        enqueueSnackbar("Grade added successfully!");
        handleClose();
      } else {
        enqueueSnackbar("Error while adding Grade details..", {
          variant: "error",
        });
      }
    } catch (error) {
      enqueueSnackbar("Error while adding details..", {
        variant: "error",
      });
    }
    reset();
  };

  const dispatch = useDispatch();
  const { gradeList, isLoading } = useSelector((state) => state.coil);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(false);

  useEffect(() => {
    dispatch(getCoilGradeList());
  }, [dispatch, open]);

  const handleStatusChange = async (gradeID, status, isSubGrade) => {
    return updateCoilGradeStatus(gradeID, status, isSubGrade);
  };
  const { themeStretch } = useSettings();

  const handleClose = () => {
    setOpen(false);
    setOpenSub(false);
    reset();
    reset2();
  };

  const [filterName, setFilterName] = useState("");

  const [filterRole, setFilterRole] = useState("all");

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } =
    useTabs("all");

  const dataFiltered = applySortFilter({
    gradeList,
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
      <Page title="Grade: List">
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant="contained"
            onClick={() => {
              setOpen(true);
            }}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Grade
          </Button>

          <Button
            variant="contained"
            onClick={() => {
              setOpenSub(true);
            }}
            sx={{ mb: 5, ml: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Sub-Grade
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
                      rowCount={gradeList.length}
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
                          <CollapsibleTableRow
                            key={row.id}
                            row={row}
                            handleStatusChange={handleStatusChange}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(
                          page,
                          rowsPerPage,
                          gradeList.length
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

      <Dialog open={open} onClose={handleClose} fullWidth={100}>
        <DialogTitle>Add Grade</DialogTitle>
        <DialogContent>
          <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3} sx={{ mt: 3 }}>
              <RHFTextField name="name" label="Enter Grade Name *" />

              <RHFTextField
                name="description"
                multiline
                rows={4}
                label="Enter Grade Description"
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
                Save Grade
              </LoadingButton>
            </DialogActions>
          </FormProvider>
        </DialogContent>
      </Dialog>

      <Dialog open={openSub} onClose={handleClose} fullWidth={100}>
        <DialogTitle>Add Sub-Grade</DialogTitle>
        <DialogContent>
          <FormProvider
            methods={subMethods}
            onSubmit={handleSubmit2(onSubmit2)}
          >
            <Stack spacing={3} sx={{ mt: 3 }}>
              <RHFSelect name="gradeID" label="Select Grade *">
                <option />

                {gradeList.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </RHFSelect>

              <RHFTextField name="subName" label="Enter Sub Grade Name *" />
              <RHFTextField
                name="description"
                multiline
                rows={4}
                label="Enter Grade Description"
              />
            </Stack>
            <DialogActions>
              <Button onClick={handleClose} color="inherit">
                Cancel
              </Button>
              <LoadingButton
                type="submit"
                variant="contained"
                loading={isSubmitting2}
              >
                Save Sub - Grade
              </LoadingButton>
            </DialogActions>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ----------------------------------------------------------------------

function applySortFilter({
  gradeList,
  comparator,
  filterName,
  filterStatus,
  filterRole,
}) {
  const stabilizedThis = gradeList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  gradeList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    gradeList = gradeList.filter(
      (grade) =>
        grade.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    gradeList = gradeList.filter((grade) => grade.status === filterStatus);
  }

  if (filterRole !== "all") {
    gradeList = gradeList.filter((grade) => grade.role === filterRole);
  }

  return gradeList;
}
