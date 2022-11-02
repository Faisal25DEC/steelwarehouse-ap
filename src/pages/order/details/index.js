import PropTypes from 'prop-types';
// @mui
import { styled, useTheme } from '@mui/material/styles';
import {
  Box, Button,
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
  Stack
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
// utils
// import { fDate } from '../../../../utils/formatTime';
// import { fCurrency } from '../../../../utils/formatNumber';
// // components
// import Label from '../../../../components/Label';
// import Image from '../../../../components/Image';
// import Scrollbar from '../../../../components/Scrollbar';

import { fDate } from '../../../utils/formatTime';
import { fCurrency } from '../../../utils/formatNumber';
import Label from '../../../components/Label';
import Image from '../../../components/Image';
import Iconify from '../../../components/Iconify';
import Scrollbar from '../../../components/Scrollbar';
import OrderSettingTableRow from '../../sale/OrderSettingTableRow';
import { orderPriority, orderStatus, orderPurpose } from '../../sale/SaleConstants';
import useResponsive from '../../../hooks/useResponsive';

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


export default function OrderDetails({ order }) {
  const theme = useTheme();
  const upMd = useResponsive('up', 'md');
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
    purpose,
    addedEmpName,
    lastUpdate,
    modifiedEmpName,

  } = order;

  const calculateWT = (itemDetails) => {
    if (itemDetails.length && itemDetails.qty && itemDetails.thick && itemDetails.width) {
      const wt = Math.round((((itemDetails.length / 1000) * itemDetails.thick * (itemDetails.width / 1000) * 7.85) * (itemDetails.qty / 1000)) * 10000000) / 10000000;
      //  Math.round((((itemDetails.length /1000) * itemDetails.thick (itemDetails.width / 1000) * 7.85)(itemDetails.quantity/1000))*10000000)/10000000, 'wt')
      return wt.toString().concat("  MT");
    }

  }
  let totalQty = 0
  const getTotalQty = () => {
    orderItemResponseList.forEach(element => {
      totalQty += element.qty
    });
    return totalQty
  }
  let totalWt = 0
  const getTotalWt = () => {
    orderItemResponseList.forEach(itemDetails => {
      totalWt += Math.round((((itemDetails.length / 1000) * itemDetails.thick * (itemDetails.width / 1000) * 7.85) * (itemDetails.qty / 1000)) * 10000000) / 10000000
    });
    return totalWt
  }
  return (
    <>
      <Card sx={{ pt: 5, px: 5 }}>
        <Grid container>
          <Grid item xs={12} sm={4} sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ color: 'text.disabled' }}>
              Customer Name
            </Typography>
            <Box sx={{ wordWrap: "break-word" }}>
              <Typography variant="h6"  >
                {customerName}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={4} sm={2} sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ color: 'text.disabled' }}>
              Status
            </Typography>
            <Label
              variant={theme.palette.mode === 'light' ? 'ghost' : 'filled'}
              color={
                (status === orderStatus.PROCESSED && 'success') ||
                (status === orderStatus.VERIFIED && 'warning') ||
                (status === orderStatus.DRAFT && 'error') ||
                (status === orderStatus.PLANNED && 'primary') ||
                (status === orderStatus.PROCESSING && 'info') ||
                'default'
              }
              sx={{ textTransform: 'uppercase' }}
            >
              {(status === orderStatus.PROCESSED && 'Processes') ||
                (status === orderStatus.VERIFIED && 'Verified') ||
                (status === orderStatus.DRAFT && 'Draft') ||
                (status === orderStatus.PLANNED && 'Planned') ||
                (status === orderStatus.PROCESSING && 'Processing')}
            </Label>

          </Grid>
          <Grid item xs={4} sm={2} sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ color: 'text.disabled' }}>
              Priority
            </Typography>
            <Label
              variant={theme.palette.mode === 'light' ? 'ghost' : 'filled'}
              color={
                (priority === orderPriority.LOW && 'success') ||
                (priority === orderPriority.MEDIUM && 'primary') ||
                (priority === orderPriority.HIGH && 'warning') ||
                (priority === orderPriority.URGENT && 'error') ||
                'default'
              }
              sx={{ textTransform: 'uppercase' }}
            >
              {(priority === orderPriority.LOW && 'Low') ||
                (priority === orderPriority.MEDIUM && 'Medium') ||
                (priority === orderPriority.HIGH && 'High') ||
                (priority === orderPriority.URGENT && 'Urgent')}

            </Label>

          </Grid>
          <Grid item xs={4} sm={2} sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ color: 'text.disabled' }}>
              Purpose
            </Typography>
            <Box sx={{ wordWrap: "break-word" }}>
              <Typography variant="h6"  >

                {(purpose === orderPurpose.DISTRIBUTION && "Distribution") || (purpose === orderPurpose.JOB_WORK && "Job Work")}
              </Typography>
            </Box>
          </Grid>

          {status === orderStatus.DRAFT &&
            <Grid item xs={12} sm={2} sx={{ mb: 2 }}>
              <LoadingButton
                size="medium"
                variant="contained"
                // loading={loadingSend && isSubmitting}
                onClick={() => {
                  // setIsSubmitted(true)
                  // addOrders();
                }}
              >
                Mark as verified
              </LoadingButton>
            </Grid>
          }

        </Grid>


        <Divider sx={{ mb: 2, borderStyle: 'ridge' }} />
        <Stack
          spacing={{ xs: 2, md: 5 }}
          direction={{ xs: 'column', md: 'row' }}
          divider={<Divider flexItem orientation={upMd ? 'vertical' : 'horizontal'} sx={{ borderStyle: 'dashed' }} />}
          sx={{ p: 3 }}
        >
          
            
          <Stack sx={{ width: 1 }}>
            <Stack direction="column" alignItems="left" sx={{ mb: 1 }}>

              <Button
                size="small"
                endIcon={<Iconify icon='eva:edit-fill' />}
              // onClick={}
              >Assigned Employee :
              </Button>

              <Typography variant="body2">ID : 12  | Name : Nawaz</Typography>
             
            </Stack>
          </Stack>
          <Stack sx={{ width: 1 }}>
            <Stack direction="column" alignItems="left" sx={{ mb: 1 }}>

              <Button
                size="small"
                endIcon={<Iconify icon='eva:edit-fill' />}
              // onClick={}
              >Assigned Machine :
              </Button>

              <Typography variant="body2">ID : 12  | Name : Nawaz</Typography>
             
            </Stack>
          </Stack>

          <Stack sx={{ width: 1 }}>
            <Stack direction="column" alignItems="left" sx={{ mb: 1 }}>
              <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
                Create Date
              </Typography>
              <Typography variant="body2">{fDate(date)}</Typography>
            </Stack>
          </Stack>
          <Stack sx={{ width: 1 }}>
            <Stack direction="column" alignItems="left" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
                Delivery Date
              </Typography>
              <Typography variant="body2">{fDate(deliveryDate)}</Typography>
            </Stack>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 2, borderStyle: 'riged' }} />

        <Stack
          spacing={{ xs: 2, md: 5 }}
          direction={{ xs: 'column', md: 'row' }}
          divider={<Divider flexItem orientation={upMd ? 'vertical' : 'horizontal'} sx={{ borderStyle: 'dashed' }} />}
          sx={{ p: 3 }}
        >
          <Stack sx={{ width: 1 }}>
            <Stack direction="column" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
                Billing Address
              </Typography>
              <Typography variant="body2"> {billingAddress.street1} ,{billingAddress.street2}</Typography>
              <Typography variant="body2"> {billingAddress.city} , {billingAddress.state} - {billingAddress.pinCode}</Typography>

            </Stack>
          </Stack>

          <Stack sx={{ width: 1 }}>
            <Stack direction="column" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography paragraph variant="overline" sx={{ color: 'text.disabled' }}>
                Delivery Address
              </Typography>
              <Typography variant="body2">{deliveryAddress.street1} ,{deliveryAddress.street2}</Typography>
              <Typography variant="body2"> {deliveryAddress.city} , {deliveryAddress.state} - {deliveryAddress.pinCode}</Typography>
            </Stack>
          </Stack>

        </Stack>
        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />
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
                  <TableCell align="left">#</TableCell>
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
                    {/* eslint-disable-next-line react-hooks/exhaustive-deps */}
                    <TableCell align="left">{item.make} |  {item.grade} | {item.subGrade == null ? "" : item.subGrade.toString().concat(' | ')} {item.thick}  mm x {item.length}  mm x {item.width} mm  {item.type}</TableCell>
                    <TableCell>{item.qty}</TableCell>
                    <TableCell align="left">{calculateWT(item)}</TableCell>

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
                  <TableCell>&nbsp;</TableCell>
                  <TableCell  >
                    <Typography variant="h6">Total</Typography>
                  </TableCell>
                  <TableCell variant="h6">
                    <Typography variant="h6"> {getTotalQty()}</Typography>
                  </TableCell>
                  <TableCell align="left" width={300}>
                    <Typography variant="h6">{getTotalWt()} MT</Typography>
                  </TableCell>
                </RowResultStyle>
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <Divider sx={{ mt: 5, borderStyle: 'dashed' }} />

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
