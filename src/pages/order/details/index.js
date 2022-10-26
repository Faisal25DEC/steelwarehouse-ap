import PropTypes from 'prop-types';
// @mui
import { styled, useTheme } from '@mui/material/styles';
import {
  Box,
  Card,
  Grid,
  Table,
  Divider,
  TableRow,
  TableBody,
  TableHead,
  TableCell,
  Typography,
  TableContainer,
} from '@mui/material';
// utils
// import { fDate } from '../../../../utils/formatTime';
// import { fCurrency } from '../../../../utils/formatNumber';
// // components
// import Label from '../../../../components/Label';
// import Image from '../../../../components/Image';
// import Scrollbar from '../../../../components/Scrollbar';
//
import OrderToolbar from './OrderToolbar';
import { fDate } from 'src/utils/formatTime';
import { fCurrency } from 'src/utils/formatNumber';
import Label from 'src/components/Label';
import Image from 'src/components/Image';
import Scrollbar from 'src/components/Scrollbar';
import OrderSettingTableRow from 'src/pages/sale/OrderSettingTableRow';
import { orderPriority, orderStatus } from 'src/pages/sale/SaleConstants';

// ----------------------------------------------------------------------

const RowResultStyle = styled(TableRow)(({ theme }) => ({
  '& td': {
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
  },
}));

// ----------------------------------------------------------------------

OrderDetails.propTypes = {
  order: PropTypes.object.isRequired,
};

export default function   OrderDetails({ order }) {
  const theme = useTheme();

  if (!order) {
    return null;
  }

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
    addedEmpName,
    lastUpdate,
    modifiedEmpName,

  } = order;
  const calculateWT = (itemDetails) => {
    if (itemDetails.length && itemDetails.qty && itemDetails.thick && itemDetails.width) {
     return Math.round((((itemDetails.length /1000) * itemDetails.thick *(itemDetails.width / 1000) * 7.85)*(itemDetails.qty/1000))*10000000)/10000000 ;
    //  Math.round((((itemDetails.length /1000) * itemDetails.thick (itemDetails.width / 1000) * 7.85)(itemDetails.quantity/1000))*10000000)/10000000, 'wt')
    }
  }
let totalQty = 0
  const getTotalQty =() =>{
    orderItemResponseList.forEach(element => {
      totalQty+=element.qty 
    });
    return totalQty
  }
  let totalWt = 0
  const getTotalWt =() =>{
    orderItemResponseList.forEach(itemDetails => {
      totalWt+=Math.round((((itemDetails.length /1000) * itemDetails.thick *(itemDetails.width / 1000) * 7.85)*(itemDetails.qty/1000))*10000000)/10000000
    });
    return totalWt
  }
  return (
    <>
{/*       <OrderToolbar order={order} />
 */}
      <Card sx={{ pt: 5, px: 5 }}>
        <Grid container>
        {/*   <Grid item xs={12} sm={6} sx={{ mb: 5 }}>
          {customerName}
          </Grid> */}
    {/*    
            <Grid item xs={12} sm={6} sx={{ mb: 5 }}>
              <Box sx={{ textAlign: { sm: 'right' } }}>
                <Label
                  variant={theme.palette.mode === 'light' ? 'ghost' : 'filled'}
                  color={
                    (status === 'paid' && 'success') ||
                    (status === 'unpaid' && 'warning') ||
                    (status === 'overdue' && 'error') ||
                    'default'
                  }
                  sx={{ textTransform: 'uppercase', mb: 1 }}
                >
                  {status}
                </Label>

                <Typography variant="h6">{`INV-${id}`}</Typography>
              </Box>
            </Grid> */}
          <TableRow hover >

            <TableCell align='left' >
                {status === orderStatus.DRAFT &&
                    <Label
                        variant="filled"
                        color="warning"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Draft
                    </Label>
                }
                {status === orderStatus.PLANNED &&
                    <Label
                        variant="filled"
                        color="primary"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Planned
                    </Label>
                }
                {status === orderStatus.PROCESSED &&
                    <Label
                        variant="filled"
                        color="success"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Processed
                    </Label>
                }
                {status === orderStatus.VERIFIED &&
                    <Label
                        variant="filled"
                        color="info"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Verified
                    </Label>
                }
            </TableCell>

            <TableCell align='left' sx={{ textTransform: "capitalize" }}>
                {customerName}
            </TableCell>

            <TableCell align='left'>
                {priority === orderPriority.HIGH &&
                    <Label
                        variant="filled"
                        color="warning"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      High
                    </Label>
                }
                {priority === orderPriority.URGENT &&
                    <Label
                        variant="filled"
                       color="error"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Urgent
                    </Label>
                }
                {priority === orderPriority.LOW &&
                    <Label
                        variant="filled"
                       
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Low
                    </Label>
                }
                {priority === orderPriority.MEDIUM &&
                    <Label
                        variant="filled"
                        color="primary"
                        sx={{ textTransform: "capitalize", mr: 3 }}
                    >
                      Medium
                    </Label>
                }
            </TableCell>

            <TableCell align='left' sx={{ textTransform: "capitalize", mr: 3 }}>
                {addedEmpName}
            </TableCell>

            <TableCell align='left' sx={{ textTransform: "capitalize", mr: 3 }}>
            {new Date(lastUpdate).toDateString()} 
            </TableCell>


            <TableCell align='left' sx={{ textTransform: "capitalize", mr: 3 }}>
                {modifiedEmpName}
            </TableCell>
           
        </TableRow>
          <Grid item xs={12} sm={6} sx={{ mb: 5 }}>
            <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
              Billing Address
            </Typography>
            <Typography variant="body2"> {billingAddress.type}, {billingAddress.street1} ,{billingAddress.street2}</Typography>
            <Typography variant="body2"> {billingAddress.city} , {billingAddress.state}</Typography>
            <Typography variant="body2"> {billingAddress.pinCode}</Typography>
          </Grid>

          <Grid item xs={12} sm={6} sx={{ mb: 5 }}>
            <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
              Delivery Address
            </Typography>
            <Typography variant="body2"> {deliveryAddress.type}, {deliveryAddress.street1} ,{deliveryAddress.street2}</Typography>
            <Typography variant="body2"> {deliveryAddress.city} , {deliveryAddress.state}</Typography>
            <Typography variant="body2"> {deliveryAddress.pinCode}</Typography>
            {/* <Typography variant="body2">Phone: {deliveryAddress.phone}</Typography> */}
          </Grid>

          <Grid item xs={12} sm={6} sx={{ mb: 5 }}>
            <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
              date create
            </Typography>
            <Typography variant="body2">{fDate(date)}</Typography>
          </Grid>

          <Grid item xs={12} sm={6} sx={{ mb: 5 }}>
            <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
              Delivery date
            </Typography>
            <Typography variant="body2">{fDate(deliveryDate)}</Typography>
          </Grid>
        </Grid>

        <Scrollbar>
          <TableContainer sx={{ minWidth: 960 }}>
            <Table>
              <TableHead
                sx={{
                  borderBottom: (theme) => `solid 1px ${theme.palette.divider}`,
                  '& th': { backgroundColor: 'transparent' },
                }}
              >
                <TableRow>
                  <TableCell width={40}>#</TableCell>
                  <TableCell align="left">Item</TableCell>
                  <TableCell align="left">Quantity</TableCell>
                  <TableCell align="left">Approx Net Wt</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {orderItemResponseList.map((item, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      borderBottom: (theme) => `solid 1px ${theme.palette.divider}`,
                    }}
                  >
                  {/*   <TableCell align="left">
                      <Box sx={{ maxWidth: 560 }}>
                        <Typography variant="subtitle2">{row.title}</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
                          {row.description}
                        </Typography>
                      </Box>
                    </TableCell> */}
                     <TableCell>{index + 1}</TableCell>
                     <TableCell align="left"> {item.make.concat(" ",item.grade, "(",item.qty,")   ", item.subGrade ," ",item.thick,"mm x", item.length ,"mm x",item.width,"mm ", item.type) }</TableCell>
                     <TableCell>{item.qty}</TableCell>
                    <TableCell align="left">{calculateWT(item)} MT</TableCell>

                  </TableRow>
                ))}

              {/*   <RowResultStyle>
                  <TableCell colSpan={3} />
                  <TableCell align="right">
                    <Box sx={{ mt: 2 }} />
                    <Typography>Subtotal</Typography>
                  </TableCell>
                  <TableCell align="right" width={120}>
                    <Box sx={{ mt: 2 }} />
                    <Typography>{fCurrency(subTotalPrice)}</Typography>
                  </TableCell>
                </RowResultStyle> */}

         {/*        <RowResultStyle>
                  <TableCell colSpan={3} />
                  <TableCell align="right">
                    <Typography>Discount</Typography>
                  </TableCell>
                  <TableCell align="right" width={120}>
                    <Typography sx={{ color: 'error.main' }}>{discount && fCurrency(-discount)}</Typography>
                  </TableCell>
                </RowResultStyle>
 */}
               {/*  <RowResultStyle>
                  <TableCell colSpan={3} />
                  <TableCell align="right">
                    <Typography>Taxes</Typography>
                  </TableCell>
                  <TableCell align="right" width={120}>
                    <Typography>{taxes && fCurrency(taxes)}</Typography>
                  </TableCell>
                </RowResultStyle>
 */}
                <RowResultStyle>
                  <TableCell></TableCell>
                  <TableCell  >
                    <Typography variant="h6">Total</Typography>
                  </TableCell>
                  <TableCell variant="h6">
                  <Typography variant="h6"> {getTotalQty()}</Typography>
                   </TableCell>
                  <TableCell align="left" width={140}>
                    <Typography variant="h6">{getTotalWt()} MT</Typography>
                  </TableCell>
                </RowResultStyle>
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <Divider sx={{ mt: 5 }} />

        {/* <Grid container>
          <Grid item xs={12} md={9} sx={{ py: 3 }}>
            <Typography variant="subtitle2">NOTES</Typography>
            <Typography variant="body2">
              We appreciate your business. Should you need us to add VAT or extra notes let us know!
            </Typography>
          </Grid>
          <Grid item xs={12} md={3} sx={{ py: 3, textAlign: 'right' }}>
            <Typography variant="subtitle2">Have a Question?</Typography>
            <Typography variant="body2">support@minimals.cc</Typography>
          </Grid>
        </Grid> */}
      </Card>
    </>
  );
}
