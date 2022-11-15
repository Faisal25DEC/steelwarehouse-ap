import PropTypes from "prop-types";
import { useEffect, useState } from "react";
// @mui
import {
    Checkbox, Collapse, IconButton, Table, TableBody,
    TableCell, TableHead, TableRow, Typography
} from "@mui/material";
// components
import { useSelector } from "react-redux";
import Iconify from "../../../components/Iconify";
import { getOrdersSuggestItem } from "src/redux/slices/saleOrder";
import { useDispatch } from "react-redux";
// ----------------------------------------------------------------------

CollapsableItem.propTypes = {
    orderId:PropTypes.number,
     index:PropTypes.number,
      item:PropTypes.object 
};

export default function CollapsableItem(props) {
    const { orderId, index, item } = props;
    // const theme = useTheme();
    const dispatch = useDispatch();

    const { orderSuggestItem, isLoading } = useSelector((state) => state.saleOrder);

    const [open, setOpen] = useState(false);
    const [selectedItems, setSelectedItems] = useState([]);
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
            //  Math.round((((itemDetails.length /1000) * itemDetails.thick (itemDetails.width / 1000) * 7.85)(itemDetails.quantity/1000))*10000000)/10000000, 'wt')
            return wt.toString().concat("  MT");
        }
    }
    console.log(orderSuggestItem)
    const CollapsibleTableRow = () => {
        dispatch(getOrdersSuggestItem(item.id))
        setOpen(!open)
    }
    const SelectedItem= (id) =>{
        
        setSelectedItems(oldArray => [...oldArray, id]);

    }
    return (
        <>
            <TableRow >
                <TableCell>
                 {/*  {orderSuggestItem.length !== 0 ? (  */}
                    <IconButton
                        size='small'
                        color={open ? "primary" : "default"}
                        onClick={CollapsibleTableRow}            >
                        <Iconify icon={open ? "eva:arrow-ios-upward-fill" : "eva:arrow-ios-downward-fill"} />
                    </IconButton>
                 {/*  ) : (
            ""
         )}  */}
                </TableCell>


                <TableCell>{index + 1}</TableCell>
                <TableCell align="left"> {item.make.concat(" / ", item.grade, (item.subGrade == null ? "" : " / " + item.subGrade), "  ( ", item.thick, " mm x ", item.length, " mm x ", item.width, " mm )  ", item.type)}</TableCell>
                <TableCell>{item.qty}</TableCell>
                <TableCell align="left">{calculateWT(item)}</TableCell>

            </TableRow>

            <TableRow>
                <TableCell sx={{ py: 0 }} colSpan={8}>
                    <Collapse in={open} unmountOnExit>
                        {/* <Paper
sx={{
px: 1,
py: 2,
mb: 3,
borderRadius: 1.5,
boxShadow: (theme) => theme.customShadows.z8,
}}
> */}
                        <Typography variant='h6' sx={{ m: 2, mt: 0 }}>
                           Suggested Items
                        </Typography>
                                           {orderSuggestItem.length !== 0 ? (  

                        <Table size='small' aria-label='purchases'>
                            <TableHead>
                                <TableRow>
                                    <TableCell></TableCell>
                                    <TableCell>Coil No</TableCell>
                                    <TableCell>Current WT (in KG)</TableCell>
                                    <TableCell>Make</TableCell>
                                    <TableCell>Item</TableCell>
                                    <TableCell>Grade</TableCell>
                                    <TableCell>Thick</TableCell>
                                    <TableCell>Width</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                 {orderSuggestItem.map((suggestItem) => (
                                <TableRow key={1}>
                                    <Checkbox  onClick={()=>{SelectedItem(suggestItem.id)}} />

                                    <TableRow>
                                        <TableCell sx={{ display: 'flex', alignItems: 'center' }}>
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
                                    </TableRow>

                                </TableRow>
                             ))} 
                            </TableBody>
                        </Table>
                          ) : (
             <Typography variant='h6' sx={{ m: 2, mt: 0 }}>
                          No Items to Display
                        </Typography>
         )} 
                        {/*   </Paper>*/}
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );

}
