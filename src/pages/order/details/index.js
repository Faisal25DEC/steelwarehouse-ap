import PropTypes from "prop-types";
// @mui
import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  Card,
  Collapse,
  Divider,
  Grid,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
// utils
// import { fDate } from '../../../../utils/formatTime';
// import { fCurrency } from '../../../../utils/formatNumber';
// // components
// import Label from '../../../../components/Label';
// import Image from '../../../../components/Image';
// import Scrollbar from '../../../../components/Scrollbar';

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import LoadingScreen from "../../../components/LoadingScreen";
import useToggle from "../../../hooks/useToggle";
import { getEmployeeList } from "../../../redux/slices/admin";
import { getMachineList, orderVerified } from "../../../redux/slices/coil";
import {
  getOrderById,
  getOrdersSuggestItem,
  updateOrder,
} from "../../../redux/slices/saleOrder";
import Iconify from "../../../components/Iconify";
import Label from "../../../components/Label";
import Scrollbar from "../../../components/Scrollbar";
import useResponsive from "../../../hooks/useResponsive";
import { fDate } from "../../../utils/formatTime";
import {
  itemStatus,
  orderPriority,
  orderPurpose,
  orderStatus,
} from "../../sale/SaleConstants";
import CollapsableItem from "./CollapsableItem";
import OrderListDialog from "./OrderListDialog";

import axios from "../../../utils/axios";

// ----------------------------------------------------------------------

const RowResultStyle = styled(TableRow)(({ theme }) => ({
  "& td": {
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
  },
}));

// ----------------------------------------------------------------------

OrderDetails.propTypes = {
  order: PropTypes.object.isRequired,
};

export default function OrderDetails({ order }) {
  const theme = useTheme();
  const upMd = useResponsive("up", "md");
  const dispatch = useDispatch();
  const { employeeList, isLoading } = useSelector((state) => state.admin);
  const { machineList, isLoading: isLoading1 } = useSelector(
    (state) => state.coil
  );
  const { orderSuggestItem, isLoading: isLoading2 } = useSelector(
    (state) => state.saleOrder
  );

  const [employee, setEmployee] = useState({ id: "", name: "" });
  const [machine, setMachine] = useState({ id: "", name: "" });
  const [open, setOpen] = useState(false);
  const [isOrderEditable, setIsOrderEditable] = useState(true);
  const [isAddressOpen, setIsAddressOpen] = useState(false);

  const {
    toggle: openFrom,
    onOpen: onOpenFrom,
    onClose: onCloseFrom,
  } = useToggle();
  const { toggle: openTo, onOpen: onOpenTo, onClose: onCloseTo } = useToggle();
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    dispatch(getEmployeeList());
  }, []);
  useEffect(() => {
    dispatch(getMachineList());
  }, []);
  useEffect(() => {
    if (order.assignedEmpID !== 0) {
      const assignedEmployee = employeeList.find(
        (emp) => emp.id === order.assignedEmpID
      );

      setEmployee({ id: assignedEmployee?.id, name: assignedEmployee?.name });
    }
  }, []);
  useEffect(() => {
    if (order.assignedMachineID !== 0) {
      const assignedMachine = machineList.find(
        (emp) => emp.id === order.assignedMachineID
      );
      setMachine({ id: assignedMachine?.id, name: assignedMachine?.name });
    }
  }, []);

  //? Set isOrderEditable to false when order status is not draft
  useEffect(() => {
    if (order && order.status !== orderStatus.VERIFIED) {
      setIsOrderEditable(false);
    }
  }, [order]);

  // useEffect(() => {
  //   dispatch(updateOrder({machineID:machine.id, orderId :id}));
  // }, [machine]);
  /*  useEffect(() => {
    if(!employee.id==""){
    dispatch(updateOrder({employeeID :employee.id,  orderId :id}));
    }
  }, [dispatch, employee]); */

  /* if (!order) {
    return null;
  } */

  const {
    customerName,
    status,
    priority,
    deliveryDate,
    date,
    totalPrice,
    deliveryAddress,
    billingAddress,
    orderItemResponseList,
    id,
    purpose,
    addedEmpName,
    lastUpdate,
    modifiedEmpName,
  } = order;

  const calculateWT = (itemDetails) => {
    if (
      itemDetails.length &&
      itemDetails.qty &&
      itemDetails.thick &&
      itemDetails.width
    ) {
      const wt =
        Math.round(
          (itemDetails.length / 1000) *
            itemDetails.thick *
            (itemDetails.width / 1000) *
            7.85 *
            (itemDetails.qty / 1000) *
            10000000
        ) / 10000000;
      //  Math.round((((itemDetails.length /1000) * itemDetails.thick (itemDetails.width / 1000) * 7.85)(itemDetails.quantity/1000))*10000000)/10000000, 'wt')
      return wt.toString().concat("  MT");
    }
  };
  const verified = async () => {
    const data = { id, orderStatus: orderStatus.VERIFIED };
    await orderVerified(data);
    dispatch(getOrderById(order.id));
  };
  let totalQty = 0;
  const getTotalQty = () => {
    orderItemResponseList.forEach((element) => {
      totalQty += element.qty;
    });
    return totalQty;
  };
  let totalWt = 0;
  const getTotalWt = () => {
    orderItemResponseList.forEach((itemDetails) => {
      totalWt +=
        Math.round(
          (itemDetails.length / 1000) *
            itemDetails.thick *
            (itemDetails.width / 1000) *
            7.85 *
            (itemDetails.qty / 1000) *
            10000000
        ) / 10000000;
    });
    return totalWt;
  };

  const onSelect = (data) => {
    console.log(data);
    updateOrder({ assignedEmpID: data.id, orderId: id });
    setEmployee({ id: data.id, name: data.name });
  };
  const onSelectTo = (data) => {
    updateOrder({ assignedMachineID: data.id, orderId: order.id });
    console.log(data);
    setMachine({ id: data.id, name: data.name });
  };

  const getDataOfItems = (data) => {
    console.log("data");
    console.log(data);
    console.log("data");

    setSelectedItems(data);
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <Card sx={{ pt: 5, px: 5 }}>
          <Grid container>
            <Grid item xs={12} sm={4} sx={{ mb: 2 }}>
              <Typography variant="h5" sx={{ color: "text.disabled" }}>
                Customer Name
              </Typography>
              <Box sx={{ wordWrap: "break-word" }}>
                <Typography variant="h6">{customerName}</Typography>
              </Box>
            </Grid>
            <Grid item xs={4} sm={2} sx={{ mb: 2 }}>
              <Typography variant="h5" sx={{ color: "text.disabled" }}>
                Status
              </Typography>
              <Label
                variant={theme.palette.mode === "light" ? "ghost" : "filled"}
                color={
                  (status === orderStatus.PROCESSED && "success") ||
                  (status === orderStatus.VERIFIED && "warning") ||
                  (status === orderStatus.DRAFT && "error") ||
                  (status === orderStatus.PLANNED && "primary") ||
                  (status === orderStatus.PROCESSING && "info") ||
                  "default"
                }
                sx={{ textTransform: "uppercase" }}
              >
                {(status === orderStatus.PROCESSED && "Processes") ||
                  (status === orderStatus.VERIFIED && "Verified") ||
                  (status === orderStatus.DRAFT && "Draft") ||
                  (status === orderStatus.PLANNED && "Planned") ||
                  (status === orderStatus.PROCESSING && "Processing")}
              </Label>
            </Grid>
            <Grid item xs={4} sm={2} sx={{ mb: 2 }}>
              <Typography variant="h5" sx={{ color: "text.disabled" }}>
                Priority
              </Typography>
              <Label
                variant={theme.palette.mode === "light" ? "ghost" : "filled"}
                color={
                  (priority === orderPriority.LOW && "success") ||
                  (priority === orderPriority.MEDIUM && "primary") ||
                  (priority === orderPriority.HIGH && "warning") ||
                  (priority === orderPriority.URGENT && "error") ||
                  "default"
                }
                sx={{ textTransform: "uppercase" }}
              >
                {(priority === orderPriority.LOW && "Low") ||
                  (priority === orderPriority.MEDIUM && "Medium") ||
                  (priority === orderPriority.HIGH && "High") ||
                  (priority === orderPriority.URGENT && "Urgent")}
              </Label>
            </Grid>
            <Grid item xs={4} sm={2} sx={{ mb: 2 }}>
              <Typography variant="h5" sx={{ color: "text.disabled" }}>
                Purpose
              </Typography>
              <Box sx={{ wordWrap: "break-word" }}>
                <Typography variant="h6">
                  {(purpose === orderPurpose.DISTRIBUTION && "Distribution") ||
                    (purpose === orderPurpose.JOB_WORK && "Job Work")}
                </Typography>
              </Box>
            </Grid>

            {status === orderStatus.DRAFT && (
              <Grid item xs={12} sm={2} sx={{ mb: 2 }}>
                <LoadingButton
                  size="medium"
                  variant="contained"
                  // loading={loadingSend && isSubmitting}
                  onClick={verified}
                >
                  Mark as verified
                </LoadingButton>
              </Grid>
            )}
          </Grid>

          <Divider sx={{ mb: 2, borderStyle: "ridge" }} />
          <Stack
            spacing={{ xs: 2, md: 5 }}
            direction={{ xs: "column", md: "row" }}
            divider={
              <Divider
                flexItem
                orientation={upMd ? "vertical" : "horizontal"}
                sx={{ borderStyle: "dashed" }}
              />
            }
            sx={{ p: 3 }}
          >
            <Stack sx={{ width: 1 }}>
              <Stack direction="column" alignItems="left" sx={{ mb: 1 }}>
                {isOrderEditable ? (
                  <>
                    <Button
                      size="small"
                      endIcon={<Iconify icon="eva:edit-fill" />}
                      onClick={onOpenFrom}
                    >
                      Assigned Employee :
                    </Button>
                    <OrderListDialog
                      open={openFrom}
                      onClose={onCloseFrom}
                      onSelect={onSelect}
                      options={employeeList}
                      id="Employee ID"
                      select="Employee"
                    />
                  </>
                ) : (
                  <Typography
                    paragraph
                    variant="overline"
                    sx={{ color: "text.disabled" }}
                  >
                    Assigned Employee
                  </Typography>
                )}
                <Typography variant="body2">ID : {employee.id}</Typography>{" "}
                <Typography variant="body2"> Name : {employee.name}</Typography>
              </Stack>
            </Stack>
            <Stack sx={{ width: 1 }}>
              <Stack direction="column" alignItems="left" sx={{ mb: 1 }}>
                {isOrderEditable ? (
                  <>
                    <Button
                      size="small"
                      endIcon={<Iconify icon="eva:edit-fill" />}
                      onClick={onOpenTo}
                    >
                      Assigned Machine :
                    </Button>
                    <OrderListDialog
                      open={openTo}
                      onClose={onCloseTo}
                      onSelect={onSelectTo}
                      options={machineList}
                      id="Machine ID"
                      select="Machine"
                    />
                  </>
                ) : (
                  <Typography
                    paragraph
                    variant="overline"
                    sx={{ color: "text.disabled" }}
                  >
                    Assigned Machine
                  </Typography>
                )}
                <Typography variant="body2">ID : {machine.id} </Typography>{" "}
                <Typography variant="body2">Name : {machine.name}</Typography>
              </Stack>
            </Stack>

            <Stack sx={{ width: 1 }}>
              <Stack direction="column" alignItems="left" sx={{ mb: 1 }}>
                <Typography
                  paragraph
                  variant="overline"
                  sx={{ color: "text.disabled" }}
                >
                  Create Date
                </Typography>
                <Typography variant="body2">{fDate(date)}</Typography>
              </Stack>
            </Stack>
            <Stack sx={{ width: 1 }}>
              <Stack
                direction="column"
                alignItems="left"
                justifyContent="space-between"
                sx={{ mb: 1 }}
              >
                <Typography
                  paragraph
                  variant="overline"
                  sx={{ color: "text.disabled" }}
                >
                  Delivery Date
                </Typography>
                <Typography variant="body2">{fDate(deliveryDate)}</Typography>
              </Stack>
            </Stack>
          </Stack>

          <Divider sx={{ mb: 2, borderStyle: "riged" }} />

          <Stack sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" gap={2}>
              <IconButton
                size="small"
                color={isAddressOpen ? "primary" : "default"}
                onClick={() => setIsAddressOpen((v) => !v)}
              >
                <Iconify
                  icon={
                    isAddressOpen
                      ? "eva:arrow-ios-upward-fill"
                      : "eva:arrow-ios-downward-fill"
                  }
                />
              </IconButton>
              <Typography variant="subtitle2">
                Delivery and Billing Addresses
              </Typography>
            </Stack>

            <Collapse in={isAddressOpen} unmountOnExit>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                paddingY={4}
                paddingX={2}
                divider={
                  <Divider
                    flexItem
                    orientation="vertical"
                    sx={{ borderStyle: "dashed" }}
                  />
                }
              >
                <Stack
                  direction="column"
                  flex={1}
                  spacing={1}
                  alignItems="center"
                >
                  <Typography variant="subtitle2">Delivery Address</Typography>
                  <Box>
                    <Typography variant="body2">
                      Street: {order.deliveryAddress.street1},{" "}
                      {order.deliveryAddress.street2}
                    </Typography>
                    <Typography variant="body2">
                      City: {order.deliveryAddress.city}
                    </Typography>
                    <Typography variant="body2">
                      State: {order.deliveryAddress.state}
                    </Typography>
                    <Typography variant="body2">
                      Pin Code: {order.deliveryAddress.pinCode}
                    </Typography>
                  </Box>
                </Stack>

                <Stack
                  direction="column"
                  flex={1}
                  spacing={1}
                  alignItems="center"
                >
                  <Typography variant="subtitle2">Billing Address</Typography>
                  <Box>
                    <Typography variant="body2">
                      Street: {order.billingAddress.street1},{" "}
                      {order.billingAddress.street2}
                    </Typography>
                    <Typography variant="body2">
                      City: {order.billingAddress.city}
                    </Typography>
                    <Typography variant="body2">
                      State: {order.billingAddress.state}
                    </Typography>
                    <Typography variant="body2">
                      Pin Code: {order.billingAddress.pinCode}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Collapse>
          </Stack>

          <Divider sx={{ mb: 2, borderStyle: "dashed" }} />
          <Scrollbar>
            <TableContainer sx={{ minWidth: 960 }}>
              <Table>
                <TableHead
                  sx={{
                    borderBottom: (theme) =>
                      `solid 1px ${theme.palette.divider}`,
                    "& th": { backgroundColor: "transparent" },
                  }}
                >
                  <TableRow>
                    <TableCell>&nbsp;</TableCell>
                    <TableCell align="left">#</TableCell>
                    <TableCell align="left">Item</TableCell>
                    <TableCell align="left">Quantity</TableCell>
                    <TableCell align="left">Approx Net Wt</TableCell>
                    <TableCell align="left">Status</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {orderItemResponseList.map((item, index) => (
                    <CollapsableItem
                      orderId={id}
                      index={index}
                      item={item}
                      key={item.id}
                      axios={axios}
                      getDataOfItems={getDataOfItems}
                      isOrderEditable={isOrderEditable}
                      orderStatusValue={status}
                    />
                  ))}

                  {(status === orderStatus.VERIFIED ||
                    status === orderStatus.PLANNED) && (
                    <RowResultStyle>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>
                        <Typography variant="h6">Total</Typography>
                      </TableCell>

                      <TableCell variant="h6">
                        <Typography variant="h6"> {getTotalQty()}</Typography>
                      </TableCell>
                      <TableCell align="left" width="fit-content">
                        <Typography variant="h6">{getTotalWt()} MT</Typography>
                      </TableCell>
                    </RowResultStyle>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Scrollbar>
        </Card>
      )}
    </>
  );
}
