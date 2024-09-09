import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
// @mui
import {
  Button,
  Checkbox,
  Collapse,
  Divider,
  IconButton,
  Stack,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
// components

import { Box } from "@mui/system";
import { useSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import LoadingScreen from "../../../components/LoadingScreen";
import Iconify from "../../../components/Iconify";
import cssStyles from "../../../utils/cssStyles";
import Label from "../../../components/Label";
import areArraysEqual from "src/utils/areArraysEqual";
import {
  itemStatus,
  mappedItemStatus,
  orderStatus,
} from "src/pages/sale/SaleConstants";
import SelectedSuggestItems from "./SelectedSuggestItems";
// ----------------------------------------------------------------------

CollapsableItem.propTypes = {
  orderId: PropTypes.number,
  index: PropTypes.number,
  item: PropTypes.object,
  getDataOfItems: PropTypes.func,
  isOrderEditable: PropTypes.bool,
  orderStatus: PropTypes.number,
};

export default function CollapsableItem(props) {
  const {
    orderId,
    index,
    item,
    getDataOfItems,
    axios,
    isOrderEditable,
    orderStatusValue,
  } = props;
  // const theme = useTheme();
  const dispatch = useDispatch();

  // const { orderSuggestItem, isLoading } = useSelector((state) => state.saleOrder);
  const { enqueueSnackbar } = useSnackbar();

  const [open, setOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [orderSuggestItem, setOrderSuggestItem] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [itemQty, setItemQty] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSuggestAdded, setSuggestAdded] = useState(false);
  const [initialItemDataLoaded, setInitialItemDataLoaded] = useState(false);
  const [hasSelectedItemsChanged, setHasSelectedItemsChanged] = useState(false);
  const [isOrderItemEditable, setIsOrderItemEditable] = useState(false);

  const { status } = item;

  useEffect(() => {
    if (
      orderStatusValue === orderStatus.VERIFIED &&
      status === itemStatus.DRAFT
    ) {
      setIsOrderItemEditable(true);
    } else {
      setIsOrderItemEditable(false);
    }
  }, [status]);

  //? Placeholder data
  const selectedItemsRef = useRef([]);

  useEffect(() => {
    if (selectedItemsRef.current) {
      setSelectedItems(selectedItemsRef.current);
    }
  }, []);

  //COmapre arrays on selected item chanaged to sync button disable state
  useEffect(() => {
    const valueDidNotChange = areArraysEqual(
      selectedItemsRef.current,
      selectedItems
    );

    if (valueDidNotChange) {
      setHasSelectedItemsChanged(false);
    } else {
      setHasSelectedItemsChanged(true);
    }
  }, [selectedItems]);

  useEffect(() => {
    if (initialItemDataLoaded && itemQty.length > 0) {
      setItemQty((prevItemQty) =>
        prevItemQty.map((item) => {
          const selectedItem = selectedItemsRef.current.find(
            (selectedItem) => selectedItem.ID === item.ID
          );
          return selectedItem ? { ...item, qty: selectedItem.qty } : item;
        })
      );
    }
  }, [initialItemDataLoaded]);

  //

  /*  useEffect(() => {
         if(open){
             console.log("Hi")
         dispatch(getOrdersSuggestItem(item.id))
         }
     }, [open]) */

  //   const { isActive, name, id, addedEmpName, lastUpdatedTime, modifiedEmpName } = row;
  //   const [active, setActive] = useState(isActive);
  // const [showLoading, setShowLoading] = useState(false);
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
      //  Math.round((((itemDetails.length /1000) * itemDetails.thick (itemDetails.width / 1000) * 7.85)(itemDetails.87/1000))*10000000)/10000000, 'wt')
      return wt.toString().concat("  MT");
    }
  };
  const setData = (data) => {
    // data.forEach((item) => {
    //   setItemQty((oldArray) => [...oldArray, { ID: item.id, qty: 1 }]);
    // });

    const newItemQty = data.map((item) => ({ ID: item.id, qty: 1 }));

    setItemQty(newItemQty);

    setInitialItemDataLoaded(true);
  };

  const CollapsibleTableRow = async () => {
    if (!open) {
      try {
        setLoading(true);
        const response = await axios.get(`order/orderitem/${item.id}/suggest`);
        if (response.status === 200) {
          //   enqueueSnackbar("Department added successfully!");

          setOrderSuggestItem(response.data);
          // setIsOrderItemEditable(true);
          setData(response.data);
        }
      } catch (error) {
        console.log(error);
      }
      console.log(orderSuggestItem);

      setLoading(false);
    }
    setOpen(!open);
  };

  const SelectedItem = (id) => {
    if (!selectedItems.find((item) => item.ID === id)) {
      const currentItem = itemQty.find((item) => item.ID === id);
      setSelectedItems((oldArray) => [...oldArray, currentItem]);
    } else {
      const currentItems = selectedItems.filter((item) => item.ID !== id);
      setSelectedItems(currentItems);
    }
    console.log(selectedItems);
  };
  /* const getQuantity = (id) => {
       const currentItem= itemQty.find((item)=>{item.id==id})
       return currentItem.quantity
    } */
  const decrementQty = (id) => {
    const newState = itemQty.map((obj) => {
      // 👇️ if id equals 2, update country property
      if (obj.ID === id) {
        return { ...obj, qty: obj.qty - 1 };
      }

      // 👇️ otherwise return object as is
      return obj;
    });
    const newState1 = selectedItems.map((obj) => {
      // 👇️ if id equals 2, update country property
      if (obj.ID === id) {
        return { ...obj, qty: obj.qty - 1 };
      }

      // 👇️ otherwise return object as is
      return obj;
    });
    setSelectedItems(newState1);
    setItemQty(newState);
  };
  const incrementQty = (id) => {
    const newState = itemQty.map((obj) => {
      // 👇️ if id equals 2, update country property
      if (obj.ID === id) {
        return { ...obj, qty: obj.qty + 1 };
      }

      // 👇️ otherwise return object as is
      return obj;
    });
    const newState1 = selectedItems.map((obj) => {
      // 👇️ if id equals 2, update country property
      if (obj.ID === id) {
        return { ...obj, qty: obj.qty + 1 };
      }

      // 👇️ otherwise return object as is
      return obj;
    });
    setSelectedItems(newState1);
    setItemQty(newState);
  };

  useEffect(() => {
    getDataOfItems(selectedItems);
  }, [selectedItems, itemQty]);

  const submit = async () => {
    console.log(selectedItems);
    // selectedItems.forEach((item)=>{
    //     setItemQty(oldArray => [...oldArray, {ID:item.id,qty:1}]);
    // })
    try {
      const response = await axios.post(
        `order/orderitem/${item.id}/product`,
        selectedItems
      );
      if (response.status === 201) {
        enqueueSnackbar("product added to order item!");
        setSuggestAdded(response.isAdded);
        // setOpen(!open)
        setErrorMsg("");
      } else {
        setSuggestAdded(response.isAdded);
        setErrorMsg(response.errorMsg);
        enqueueSnackbar("Error adding product to order item..", {
          variant: "error",
        });
      }
    } catch (error) {
      console.log("repsonse.errorrepsosadfnse.error");
      setSuggestAdded(error.isAdded);
      setErrorMsg(error.errorMsg);
      console.log(error);
    }
  };

  console.log(
    "orderSuggestItem",
    orderSuggestItem,
    isLoading,
    isOrderEditable,
    isOrderItemEditable
  );

  return (
    <>
      <TableRow>
        <TableCell>
          {/*  {orderSuggestItem.length !== 0 ? (  */}

          <IconButton
            size="small"
            color={open ? "primary" : "default"}
            onClick={() => CollapsibleTableRow()}
          >
            <Iconify
              icon={
                open
                  ? "eva:arrow-ios-upward-fill"
                  : "eva:arrow-ios-downward-fill"
              }
            />
          </IconButton>

          {/*  ) : (
            ""
         )}  */}
        </TableCell>

        <TableCell>{index + 1}</TableCell>
        {item.subGrade == null ? (
          <TableCell align="left">
            {" "}
            {item.make} / {item.grade} ( {item.thick} mm X {item.length} mm X{" "}
            {item.width} mm ) {item.type}
          </TableCell>
        ) : (
          <TableCell align="left">
            {" "}
            {item.make} / {item.grade} / {item.subGrade} ( {item.thick} mm X{" "}
            {item.length} mm X {item.width} mm ) {item.type}
          </TableCell>
        )}

        <TableCell>{item.qty}</TableCell>
        <TableCell align="left">{calculateWT(item)}</TableCell>
        <TableCell>
          {status === itemStatus.DRAFT ? (
            <Label
              variant="filled"
              color="warning"
              sx={{ textTransform: "capitalize", mr: 1 }}
            >
              Draft
            </Label>
          ) : status === itemStatus.PLANNED ? (
            <Label
              variant="filled"
              color="primary"
              sx={{ textTransform: "capitalize", mr: 1 }}
            >
              Planned
            </Label>
          ) : status === itemStatus.PROCESSING ? (
            <Label
              variant="filled"
              color="success"
              sx={{ textTransform: "capitalize", mr: 1 }}
            >
              Processing
            </Label>
          ) : (
            <Label
              variant="filled"
              color="success"
              sx={{ textTransform: "capitalize", mr: 1 }}
            >
              Completed
            </Label>
          )}
        </TableCell>
      </TableRow>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <TableRow>
          <TableCell sx={{ py: 0 }} colSpan={8}>
            <Collapse in={open} unmountOnExit>
              {orderSuggestItem.length !== 0 ? (
                <>
                  <Typography variant="h6" sx={{ m: 2, mt: 0 }}>
                    {!isOrderItemEditable
                      ? "Selected Items"
                      : "Suggested Items"}
                  </Typography>
                  {isOrderItemEditable ? (
                    <>
                      <Table size="small" aria-label="purchases">
                        <TableHead>
                          <TableRow>
                            <TableCell>&nbsp;</TableCell>
                            <TableCell>Coil No</TableCell>
                            <TableCell>Weight (in KG)</TableCell>
                            <TableCell>Make</TableCell>
                            <TableCell>Item</TableCell>
                            <TableCell>Grade</TableCell>
                            <TableCell>Thick</TableCell>
                            <TableCell>Width</TableCell>
                            <TableCell>Quantity</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {orderSuggestItem.map((suggestItem) => (
                            <TableRow key={suggestItem.id}>
                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                <Checkbox
                                  checked={
                                    !!selectedItems.find(
                                      (item) => item.ID === suggestItem.id
                                    )
                                  }
                                  onChange={() => SelectedItem(suggestItem.id)}
                                  //   onClick={() => {
                                  //     SelectedItem(suggestItem.id);
                                  //   }}
                                />
                              </TableCell>

                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                <Typography variant="subtitle2" noWrap>
                                  {suggestItem.coilNumber}
                                </Typography>
                              </TableCell>
                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                {suggestItem.currentWeight}
                              </TableCell>
                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                {suggestItem.make}
                              </TableCell>
                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                {suggestItem.type}
                              </TableCell>
                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                {suggestItem.grade}
                              </TableCell>

                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                {suggestItem.thick}
                              </TableCell>

                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                {suggestItem.width}
                              </TableCell>
                              <TableCell
                                align="left"
                                sx={{ textTransform: "capitalize" }}
                              >
                                <Incrementer
                                  name="quantity"
                                  itemQty={itemQty}
                                  maxQty={item.qty}
                                  id={suggestItem.id}
                                  suggestQty={suggestItem.qty}
                                  onIncrementQuantity={() =>
                                    incrementQty(suggestItem.id)
                                  }
                                  onDecrementQuantity={() =>
                                    decrementQty(suggestItem.id)
                                  }
                                />
                              </TableCell>
                            </TableRow>
                          ))}

                          {/* <Divider sx={{ mt: 5, borderStyle: 'dashed' }} /> */}
                        </TableBody>
                      </Table>
                      {/* <LoadingButton color="primary" align="right" size="large" type="submit" variant="contained"  >
                                                        Submit
                                    </LoadingButton>  */}
                      <Stack direction="row" justifyContent="space-between">
                        {errorMsg !== "" ? (
                          <Typography variant="h6" sx={{ m: 2 }}>
                            <Label
                              color="error"
                              variant="filled"
                              sx={{
                                textTransform: "capitalize",
                                m: 1,
                                fontSize: 16,
                              }}
                            >
                              {errorMsg}
                            </Label>
                          </Typography>
                        ) : (
                          <Typography />
                        )}
                        <Button
                          color="primary"
                          variant="contained"
                          sx={{ m: 2, mr: 5 }}
                          onClick={submit}
                          disabled={!hasSelectedItemsChanged}
                        >
                          Submit
                        </Button>
                      </Stack>
                    </>
                  ) : (
                    <SelectedSuggestItems
                      selectedItems={item?.mappedProductList}
                      suggestedItems={item?.mappedProductList}
                    />
                  )}
                </>
              ) : (
                <Typography variant="h6" sx={{ m: 2, mt: 0 }}>
                  No stock in inventry
                </Typography>
              )}
              <Divider sx={{ borderStyle: "dashed" }} />
            </Collapse>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}

Incrementer.propTypes = {
  id: PropTypes.number,
  itemQty: PropTypes.array,
  onIncrementQuantity: PropTypes.func,
  onDecrementQuantity: PropTypes.func,
};

function Incrementer({
  id,
  itemQty,
  onIncrementQuantity,
  onDecrementQuantity,
  maxQty,
  suggestQty,
}) {
  const getQuantity = (id, itemQty) => {
    const currentItem = itemQty.find((item) => item.ID === id);

    if (currentItem) return currentItem.qty;

    return 1;
  };

  return (
    <Box
      sx={{
        py: 0.5,
        border: 1,
        lineHeight: 0,
        borderRadius: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderColor: "grey.50032",
        width: "max",
      }}
    >
      <IconButton
        size="small"
        color="inherit"
        disabled={getQuantity(id, itemQty) <= 1}
        onClick={onDecrementQuantity}
      >
        <Iconify icon={"eva:minus-fill"} width={14} height={14} />
      </IconButton>

      <Typography
        variant="body2"
        component="span"
        sx={{ width: 40, textAlign: "center" }}
      >
        {getQuantity(id, itemQty)}
      </Typography>

      <IconButton
        size="small"
        color="inherit"
        disabled={
          getQuantity(id, itemQty) >= suggestQty ||
          getQuantity(id, itemQty) >= maxQty
        }
        onClick={onIncrementQuantity}
      >
        <Iconify icon={"eva:plus-fill"} width={14} height={14} />
      </IconButton>
    </Box>
  );
}
