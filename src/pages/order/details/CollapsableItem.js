import PropTypes from "prop-types";
import { useEffect, useState } from "react";
// @mui
import {
    Checkbox, Collapse, IconButton, Table, TableBody,
    TableCell, TableHead, TableRow, Typography
} from "@mui/material";
// components


import { useDispatch } from "react-redux";

import { Box } from "@mui/system";
import LoadingScreen from "../../../components/LoadingScreen";
import Iconify from "../../../components/Iconify";
import axios from "../../../utils/axios";
// ----------------------------------------------------------------------

CollapsableItem.propTypes = {
    orderId: PropTypes.number,
    index: PropTypes.number,
    item: PropTypes.object,
    getDataOfItems: PropTypes.func
};

export default function CollapsableItem(props) {
    const { orderId, index, item, getDataOfItems } = props;
    // const theme = useTheme();
    const dispatch = useDispatch();

    // const { orderSuggestItem, isLoading } = useSelector((state) => state.saleOrder);

    const [open, setOpen] = useState(false);
    const [selectedItems, setSelectedItems] = useState([]);
    const [orderSuggestItem, setOrderSuggestItem] = useState([]);
    const [isLoading, setLoading] = useState(false);
    const [itemQty, setItemQty] = useState([]);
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
        if (itemDetails.length && itemDetails.qty && itemDetails.thick && itemDetails.width) {
            const wt = Math.round((((itemDetails.length / 1000) * itemDetails.thick * (itemDetails.width / 1000) * 7.85) * (itemDetails.qty / 1000)) * 10000000) / 10000000;
            //  Math.round((((itemDetails.length /1000) * itemDetails.thick (itemDetails.width / 1000) * 7.85)(itemDetails.87/1000))*10000000)/10000000, 'wt')
            return wt.toString().concat("  MT");
        }
    }
    const setData = (data) => {
        data.forEach((item) => {
            setItemQty(oldArray => [...oldArray, { ID: item.id, qty: 1 }]);
        })

    }

    const CollapsibleTableRow = async () => {
        if (!open) {
            try {
                setLoading(true)
                const response = await axios.get(`order/orderitem/${item.id}/suggest`);
                if (response.status === 200) {
                    //   enqueueSnackbar("Department added successfully!");

                    setOrderSuggestItem(response.data)

                    setData(response.data);
                }
            } catch (error) {
                console.log(error)
            }
            console.log(orderSuggestItem)

            setLoading(false)
        }
        setOpen(!open)

    }

    const SelectedItem = (id) => {
        if (!selectedItems.find((item) => item.ID === id)) {
            const currentItem = itemQty.find((item) => item.ID === id)
            setSelectedItems(oldArray => [...oldArray, currentItem]);
        }
        else {
            const currentItems = selectedItems.filter((item) => item.ID !== id)
            setSelectedItems(currentItems);
        }
    }
    /* const getqty = (id) => {
       const currentItem= itemQty.find((item)=>{item.id==id})
       return currentItem.qty
    } */
    const decrementQty = (id) => {
        const newState = itemQty.map(obj => {
            // 👇️ if id equals 2, update country property
            if (obj.ID === id) {
                return { ...obj, qty: obj.qty - 1 };
            }

            // 👇️ otherwise return object as is
            return obj;
        });
        const newState1 = selectedItems.map(obj => {
            // 👇️ if id equals 2, update country property
            if (obj.ID === id) {
                return { ...obj, qty: obj.qty - 1 };
            }

            // 👇️ otherwise return object as is
            return obj;
        });
        setSelectedItems(newState1)
        setItemQty(newState);
    };
    const incrementQty = (id) => {
        const newState = itemQty.map(obj => {
            // 👇️ if id equals 2, update country property
            if (obj.ID === id) {
                return { ...obj, qty: obj.qty + 1 };
            }

            // 👇️ otherwise return object as is
            return obj;
        });
        const newState1 = selectedItems.map(obj => {
            // 👇️ if id equals 2, update country property
            if (obj.ID === id) {
                return { ...obj, qty: obj.qty + 1 };
            }

            // 👇️ otherwise return object as is
            return obj;
        });
        setSelectedItems(newState1)
        setItemQty(newState);
    };

    useEffect(() => {
        getDataOfItems(selectedItems)
    }, [selectedItems, itemQty])

    return (
        <>
            <TableRow >
                <TableCell>
                    {/*  {orderSuggestItem.length !== 0 ? (  */}
                    <IconButton
                        size='small'
                        color={open ? "primary" : "default"}
                        onClick={() => CollapsibleTableRow()}            >
                        <Iconify icon={open ? "eva:arrow-ios-upward-fill" : "eva:arrow-ios-downward-fill"} />
                    </IconButton>
                    {/*  ) : (
            ""
         )}  */}
                </TableCell>


                <TableCell>{index + 1}</TableCell>
                {item.subGrade == null ?
                    <TableCell align="left"> {item.make} /  {item.grade}  ( {item.thick} mm X {item.length} mm X  {item.width} mm ) {item.type}</TableCell>
                    :
                    <TableCell align="left"> {item.make} /  {item.grade} / {item.subGrade} ( {item.thick} mm X {item.length} mm X  {item.width} mm ) {item.type}</TableCell>
                }
                <TableCell>{item.qty}</TableCell>
                <TableCell align="left">{calculateWT(item)}</TableCell>

            </TableRow>
            {isLoading ? (
                <LoadingScreen />
            ) : (
                <TableRow>

                    <TableCell sx={{ py: 0 }} colSpan={8}>

                        <Collapse in={open} unmountOnExit>
                            {orderSuggestItem.length !== 0 ? (

                                <>
                                    <Typography variant='h6' sx={{ m: 2, mt: 0 }}>
                                        Suggested Items
                                    </Typography>

                                    <Table size='small' aria-label='purchases'>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>&nbsp;</TableCell>
                                                <TableCell>Coil No</TableCell>
                                                <TableCell>Current WT (in KG)</TableCell>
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
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        <Checkbox onClick={() => { SelectedItem(suggestItem.id) }} />
                                                    </TableCell>
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        <Typography variant="subtitle2" noWrap>
                                                            {suggestItem.coilNumber}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        {suggestItem.currentWeight}
                                                    </TableCell>
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        {suggestItem.make}
                                                    </TableCell>
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        {suggestItem.type}
                                                    </TableCell>
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        {suggestItem.grade}
                                                    </TableCell>

                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        {suggestItem.thick}
                                                    </TableCell>

                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        {suggestItem.width}
                                                    </TableCell>
                                                    <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                                                        <Incrementer
                                                            name="qty"
                                                            itemQty={itemQty}
                                                            id={suggestItem.id}
                                                            onIncrementQuantity={() => incrementQty(suggestItem.id)}
                                                            onDecrementQuantity={() => decrementQty(suggestItem.id)}
                                                        />
                                                    </TableCell>

                                                </TableRow>

                                            ))}
                                        </TableBody>
                                    </Table>
                                </>
                            ) : (
                                <Typography variant='h6' sx={{ m: 2, mt: 0 }}>
                                    No Items to Display
                                </Typography>
                            )}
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

function Incrementer({ id, itemQty, onIncrementQuantity, onDecrementQuantity }) {
    const getQuantity = (id, itemQty) => {
        const currentItem = itemQty.find((item) => item.ID === id)
        return currentItem.qty
    }
    return (
        <Box
            sx={{
                py: 0.5,
                px: 0.75,
                border: 1,
                lineHeight: 0,
                borderRadius: 1,
                display: 'flex',
                alignItems: 'center',
                borderColor: 'grey.50032',
            }}
        >
            <IconButton size="small" color="inherit" onClick={onDecrementQuantity}>
                <Iconify icon={'eva:minus-fill'} width={14} height={14} />
            </IconButton>

            <Typography variant="body2" component="span" sx={{ width: 40, textAlign: 'center' }}>
                {getQuantity(id, itemQty)}
            </Typography>

            <IconButton size="small" color="inherit" onClick={onIncrementQuantity}>
                <Iconify icon={'eva:plus-fill'} width={14} height={14} />
            </IconButton>
        </Box>
    );
}