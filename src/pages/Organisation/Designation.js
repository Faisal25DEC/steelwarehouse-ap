import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import * as Yup from "yup";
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
import { updateDesignationList, getDesignationList, updateDesignationStatus  } from "../../redux/slices/admin";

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
import {
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TableSelectedActions,
} from "../../components/table";

  import CoilSettingTableRow from "../coil/CoilSettingTableRow";

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: "name", label: "Designation Name", align: "left" },
  { id: "status", label: "Designation Status", align: "left" },
  { id: "id", label: "Designation ID", align: "left" },
  { id: "addedBy", label: "Added By", align: "left" },

  { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  { id: "modifiedBy", label: "Last Modified By", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "center" },
];

const DIALOG_DATA = {
  id: "add",
  label: "Add Designation",
};

// ----------------------------------------------------------------------

export default function Designation() {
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

  const AddDesignationSchema = Yup.object().shape({
    name: Yup.string().required("Designation Name is required"),
  });

  const EditDesignationSchema = Yup.object().shape({
    name: Yup.string().required("Designation Name is required"),
  });

  const methods = useForm({
    resolver: yupResolver(AddDesignationSchema),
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
        enqueueSnackbar("Designation added successfully!");

        handleClose();
        reset();
      } else {
        enqueueSnackbar("Error while adding Designation details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }

  };

  const onSubmit1 = async () => {
    console.log(updateDesignationList(id, description, designationName));
  };

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  // const [dialog, setDialog] = useState(DIALOG_DATA);
  const dispatch = useDispatch();
  const { designationList1, isLoading } = useSelector((state) => state.coil);
  const [designationList] = useState([
    {
    id:1,
    name:"HR COIL",
    description:null,
    isActive:true,
    addedEmpName:"Nitin",
    lastUpdatedTime:1660737871814,
    modifiedEmpName:"Nitin"
    },
    {
    id:2,
    name:"HRPO COIL",
    description:null,
    isActive:true,
    addedEmpName:"Nitin",
    lastUpdatedTime:1660737880667,
    modifiedEmpName:"Nitin"
    },
    {
    id:3,
    name:"CRCA COIL",
    description:null,
    isActive:true,
    addedEmpName:"Nitin",
    lastUpdatedTime:1660737887985,
    modifiedEmpName:"Nitin"
    },
    {
    id:4,
    name:"GP COIL",
    description:null,
    isActive:true,
    addedEmpName:"Nitin",
    lastUpdatedTime:1660737894595,
    modifiedEmpName:"Nitin"
    },
    {
    id:5,
    name:"CHECKERED COIL",
    description:null,
    isActive:false,
    addedEmpName:"Nitin",
    lastUpdatedTime:1661182549054,
    modifiedEmpName:"Syed Nawaz"
    },
    {
    id:6,
    name:"his",
    description:null,
    isActive:true,
    addedEmpName:"Syed Nawaz",
    lastUpdatedTime:1660978999097,
    modifiedEmpName:"Syed Nawaz"
    }
    ])
  const [designationName, setDesignationName] = useState("");
  const [description, setDescription] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    dispatch(getDesignationList());
  }, [dispatch, open]);

  const handleStatusChange = async (designationID, status) => {
    return updateDesignationStatus(designationID, status);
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
    designationList,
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
      <Page title='Designation'>
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant='contained'
            onClick={handleOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Designation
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
                      rowCount={designationList.length}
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
                            setDesignationName={setDesignationName}
                            setDescription={setDescription}
                            setId={setId}
                          />
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, designationList.length)}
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
          <DialogTitle>Add Designation</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField name='name' required label='Enter Designation Name' value={designationName}
                  onChange={(e) => {
                    setDesignationName(e.target.value);
                  }} />

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Designation Description'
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
                  Save Designation
                </LoadingButton>
              </DialogActions>
            </FormProvider>
          </DialogContent>
        </>
      </Dialog>
      <Dialog open={openEdit} onClose={handleClose} fullWidth='100%'>
        <>
          <DialogTitle>Edit Designation</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={onSubmit1}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField
                  name='name'
                  required
                  label='Enter Designation Name'
                  onChange={(e) => setDesignationName(e.target.value)}
                  value={designationName}
                />

                <RHFTextField
                  name='description'
                  multiline
                  rows={4}
                  label='Enter Designation Description'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Designation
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

function applySortFilter({ designationList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = designationList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  designationList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    designationList = designationList.filter(
      (designation) => designation.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    designationList = designationList.filter((designation) => designation.status === filterStatus);
  }

  if (filterRole !== "all") {
    designationList = designationList.filter((designation) => designation.role === filterRole);
  }

  return designationList;
}
