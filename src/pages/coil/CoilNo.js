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
  Checkbox,
  TableRow,
  TableCell,
  Typography,
  MenuItem,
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
import { getCoilNoList, updateCoilItemStatus } from "../../redux/slices/coil";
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
  { id: 'name', label: 'Company Name', align: 'left' },
  { id: 'id', label: 'Company ID', align: 'left' },
  { id: 'series', label: 'Current Coil Series', align: 'left' },
  { id: 'value', label: 'Next Coil Number', align: 'left' }
];

// ----------------------------------------------------------------------

export default function CoilNo() {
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

  const updateCoilNumber = Yup.object().shape({
    // companyId: Yup.string().required("Select company"),
    // coilNo: Yup.string().required("Coil Number is required")
  });

  const methods = useForm({
    resolver: yupResolver(updateCoilNumber),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async () => {
    const data = { companyID: companyId, coilNo: no, coilSeries: series };
    try {
      const response = await axios.put("coil/companies/coilno", data);
      if (response.status === 200) {
        enqueueSnackbar("Coil Number updated successfully!");

        handleClose();
      } else {
        enqueueSnackbar("Error while updating Coil Number details..", {
          variant: "error",
        });
      }
    } catch (error) {
      setError("afterSubmit", { ...error, message: error.message });
    }
    reset();
  };

  const [open, setOpen] = useState(false);
  const [companyId, setCompanyID] = useState(-1);
  const [no, setNo] = useState("");
  const [series, setSeries] = useState("");
  const dispatch = useDispatch();
  const { coilNumberList, isLoading } = useSelector((state) => state.coil);

  const handleCompanyChange = function (companyID) {
    const filterCompanyList = function (company) {
      return company.companyID === companyID * 1;
    };
    const filterCompany = coilNumberList.filter(filterCompanyList);
    if (filterCompany) {
      setNo(filterCompany[0].coilNo);
      setSeries(filterCompany[0].coilSeries);
      setCompanyID(companyID);
    }
  };
  useEffect(() => {
    dispatch(getCoilNoList());
  }, [dispatch, open]);

  const { themeStretch } = useSettings();

  const handleClose = () => {
    setOpen(false);
    setNo("");
    setSeries("");
    setCompanyID();
    reset();
  };

  const dataFiltered = applySortFilter({
    coilNumberList,
    comparator: getComparator(order, orderBy),
  });

  const denseHeight = dense ? 52 : 72;

  return (
    <>
      <Page title='Item: List'>
        <Container maxWidth={themeStretch ? false : "lg"}>
          <Button
            variant='contained'
            onClick={setOpen}
            sx={{ mb: 5 }}
            startIcon={<Iconify icon={"ic:outline-change-circle"} />}
          >
            Update Coil No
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
                      rowCount={coilNumberList.length}
                      numSelected={selected.length}
                    />

                    <TableBody>
                      {dataFiltered
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((row) => (
                          <TableRow hover>
                            <TableCell sx={{ display: "flex", alignItems: "left" }}>
                              <Typography variant='subtitle2' noWrap>
                                {row.companyName}
                              </Typography>
                            </TableCell>

                            <TableCell align='left'>{row.companyID}</TableCell>

                            <TableCell align='left' sx={{ textTransform: "capitalize" }}>
                              {row.coilSeries ? row.coilSeries : "--"}
                            </TableCell>

                            <TableCell align='left'>{row.coilNo}</TableCell>
                          </TableRow>
                        ))}

                      <TableEmptyRows
                        height={denseHeight}
                        emptyRows={emptyRows(page, rowsPerPage, coilNumberList.length)}
                      />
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

      <Dialog open={open} onClose={handleClose} fullWidth={100}>
        <>
          <DialogTitle>Update Coil Number</DialogTitle>

          <DialogContent>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3} sx={{ mt: 3 }}>
                <RHFSelect
                  name='companyId'
                  required
                  label='Select Company'
                  onChange={(e) => {
                    handleCompanyChange(e.target.value);
                  }}
                >
                  <option />

                  {coilNumberList.map((option) => (
                    <option key={option.companyId} value={option.companyID}>
                      {option.companyName}
                    </option>
                  ))}
                </RHFSelect>

                <RHFTextField
                  name='coilSeries'
                  label='Modify Coil Series'
                  value={series}
                  onChange={(e) => {
                    setSeries(e.target.value);
                  }}
                />

                <RHFTextField
                  name='coilNo'
                  required
                  label='Modify Coil Number'
                  type='number'
                  value={no}
                  onChange={(e) => setNo(e.target.value)}
                />
              </Stack>
              <DialogActions>
                <Button onClick={handleClose} color='inherit'>
                  Cancel
                </Button>
                <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                  Update Coil Number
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

function applySortFilter({ coilNumberList, comparator, filterName, filterStatus, filterRole }) {
  const stabilizedThis = coilNumberList.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  coilNumberList = stabilizedThis.map((el) => el[0]);

  return coilNumberList;
}
