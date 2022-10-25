import { paramCase } from "change-case";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";
// @mui
import { styled, alpha } from '@mui/material/styles';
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
  FormControlLabel, ListItemButton, ListItemIcon, Checkbox, ListItemSecondaryAction, ListItemText,
  Dialog,
  TextField,
  DialogTitle,
  DialogContent,
  Stack, List,
  Paper, CardHeader,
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
import { getMachineList, updateMachineStatus, getCoilItemList } from "../../redux/slices/coil";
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
const ListWrapperStyle = styled(Paper)(({ theme }) => ({
  width: '100%',
  border: `solid 1px ${theme.palette.divider}`,
}));

const TABLE_HEAD = [
  { id: "name", label: "Machine Name", align: "left" },
 
  { id: "status", label: "Status", align: "left" },
  { id: "id", label: "ID", align: "left" },
  // { id: "addedBy", label: "Added By", align: "left" },
  // { id: "modifiedDate", label: "Last Modified Date", align: "left" },
  // { id: "modifiedBy", label: "Last Modified By", align: "center" },
  { id: "thicknessRange", label: "Thickness Range", align: "left" },
  { id: "widthRange", label: "Width Range", align: "left" },
  { id: "Edit/Delete", label: "Edit/Delete", align: "right" }
];

// ----------------------------------------------------------------------

export default function MachineList() {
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

  const [checked, setChecked] = useState([]);
  const handleCheck = (value) => () => {
    const currentIndex = checked.indexOf(value.id);
    const newChecked = [...checked];
    if (currentIndex === -1) {
      newChecked.push(value.id);
    } else {
      newChecked.splice(currentIndex, 1);
    }
    setChecked(newChecked);
  };

  const AddMachineSchema = Yup.object().shape({
    name: Yup.string().required("Machine Name is required"),
    thicknessRange: Yup.string().required("Machine Thickness Range is required"),
    widthRange: Yup.string().required("Machine Width Range is required")
  });

  const methods = useForm({
    resolver: yupResolver(AddMachineSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data) => {
    if(checked.length === 0){
      enqueueSnackbar("Choose atleast one coil item", {
        variant: "error",
      });
      return;
    }
    data.typeIDs = checked;
    try {
      const response = await axios.post("machine", data);
      if (response.status === 201) {
        enqueueSnackbar("Machine added successfully!");
        reset();
        handleClose();
      } else {
        enqueueSnackbar("Error while adding Machine details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }
  };

  const { themeStretch } = useSettings();
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const { itemList, machineList, isLoading } = useSelector((state) => state.coil);

  useEffect(() => {
    dispatch(getMachineList());
    dispatch(getCoilItemList());
    console.log(machineList);
  }, [dispatch, open]);

  const handleStatusChange = async (machineID, status) => {
    return updateMachineStatus(machineID, status);
  };

  const handleClose = () => {
    setOpen(false);
    setChecked([]);
    reset();
  };
  const [filterName, setFilterName] = useState("");

  const [filterRole, setFilterRole] = useState("all");

  const { currentTab: filterStatus, onChangeTab: onChangeFilterStatus } = useTabs("all");

  const dataFiltered = applySortFilter({
    machineList,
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
      <Page title='Machine: List'>
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant='contained'
            onClick={setOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"eva:plus-fill"} />}
          >
            New Machine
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
                      rowCount={machineList.length}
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
                        emptyRows={emptyRows(page, rowsPerPage, machineList.length)}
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
          <DialogTitle>Add Machine</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFTextField name='name' label='Enter Name *' />

                <RHFTextField
                  name='thicknessRange'
                  type="number"

                  label='Enter Thickness Range *'
                />
                <RHFTextField
                  name='widthRange'
                  type="number"

                  label='Enter Width Range *'
                />
                <Paper
                  variant="outlined"
                  sx={{
                    borderRadius: 1.5,
                    bgcolor: (theme) => alpha(theme.palette.grey[500], 0.04),
                  }}
                >
                  <CardHeader title="Select Coil Item" />
                  <Box
                    sx={{
                      p: 5,
                      minHeight: 180,
                      maxHeight: 280,
                      pt: 2,

                      overflowY: 'scroll',

                      bgcolor: (theme) => (theme.palette.mode === 'light' ? 'grey.200' : 'grey.800'),

                    }}
                  >
                    <ListWrapperStyle>
                      <List>
                        {itemList.map((value) => {
                          const labelId = `checkbox-list-label-${value}`;
                          return (
                            <ListItemButton key={value.id} dense onClick={handleCheck(value)}>
                              <ListItemIcon>
                                <Checkbox
                                  edge="start"
                                  checked={checked.indexOf(value.id) !== -1}
                                  tabIndex={-1}
                                  disableRipple
                                  inputProps={{ 'aria-labelledby': labelId }}
                                />
                              </ListItemIcon>
                              <ListItemText id={`${value.id}`} primary={`${value.name}`} />
                            </ListItemButton>
                          );
                        })}

                      </List>

                    </ListWrapperStyle>


                  </Box>
                </Paper>
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Save Machine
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

function applySortFilter({ machineList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = machineList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  machineList = stabilizedThis.map((el) => el[0]);

  if (filterName) {
    machineList = machineList.filter(
      (machine) => machine.name.toLowerCase().indexOf(filterName.toLowerCase()) !== -1
    );
  }

  if (filterStatus !== "all") {
    machineList = machineList.filter((machine) => machine.status === filterStatus);
  }

  if (filterRole !== "all") {
    machineList = machineList.filter((machine) => machine.role === filterRole);
  }

  return machineList;
}
