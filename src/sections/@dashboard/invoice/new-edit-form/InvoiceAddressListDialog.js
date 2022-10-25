import PropTypes from 'prop-types';
// @mui
import { useTheme } from "@mui/material/styles";
import { Dialog, ListItemButton, Stack, Typography, Button, Card } from '@mui/material';
// components
import Iconify from '../../../../components/Iconify';
import Scrollbar from '../../../../components/Scrollbar';
import Label from '../../../../components/Label';



// ----------------------------------------------------------------------

InvoiceAddressListDialog.propTypes = {
  addressOptions: PropTypes.array,
  onClose: PropTypes.func,
  onSelect: PropTypes.func,
  open: PropTypes.bool,
  selected: PropTypes.func,
};

export default function InvoiceAddressListDialog({ open, selected, onClose, onSelect, addressOptions }) {
  const handleSelect = (address) => {
    onSelect(address);
    onClose();
  };
  const theme = useTheme();

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ py: 2.5, px: 3 }}>
        <Typography variant="h6"> Select Address </Typography>

       
      </Stack>


      <Scrollbar sx={{ p: 1.5, pt: 0, maxHeight: 80 * 8 }}>
        {addressOptions && addressOptions.length !== 0 &&
          <>
            {addressOptions.map((add) => (
            
            <Card key={add} sx={{ borderRadius: 1, mt: 2, p: 2, backgroundColor: "#f4f6f8" }} onClick={()=>{handleSelect(add)}}>
            <Label
                variant={theme.palette.mode === "light" ? "ghost" : "filled"}
                color="success"
                sx={{ textTransform: "capitalize", mr: 1, fontSize: 14 }}
            >

                {add.type === 1 && "Office Address"}
                {add.type === 2 && "Billing Address"}
                {add.type === 3 && "Delivery / Shipping Address"}
            </Label>
           
                
                <Typography mt={1} fontSize={14} > {add.street1}</Typography>
                <Typography mt={1} fontSize={14} > {add.street2}</Typography>
           

            <Stack direction="row" spacing={3}>

                <Stack direction="row" >
                    <Typography mt={1} fontSize={16} fontWeight={600} > State -&nbsp; </Typography>
                    <Typography mt={1} fontSize={16} > {add.state}</Typography>
                </Stack>
                <Stack direction="row">
                    <Typography mt={1} fontSize={16} fontWeight={600} > City -&nbsp; </Typography>
                    <Typography mt={1} fontSize={16} > {add.city}</Typography>
                </Stack>
                <Stack direction="row">
                    <Typography mt={1} fontSize={16} fontWeight={600} >Pincode -&nbsp; </Typography>
                    <Typography mt={1} fontSize={16} > {add.pinCode}</Typography>
                </Stack>



            </Stack>
        </Card>

              // <ListItemButton
              //   key={address.id}
              //   selected={selected(address.id)}
              //   onClick={() => handleSelect(address)}
              //   sx={{
              //     p: 1.5,
              //     borderRadius: 1,
              //     flexDirection: 'column',
              //     alignItems: 'flex-start',
              //   }}
              // >
              //   <Typography variant="subtitle2">{address.street1}</Typography>

              //   <Typography variant="caption" sx={{ color: 'primary.main', my: 0.5, fontWeight: 'fontWeightMedium' }}>
              //     {address.street2}
              //   </Typography>

              //   <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              //     {address.address}
              //   </Typography>
              // </ListItemButton>
            ))}</>

        }
        {!(addressOptions && addressOptions.length !== 0) &&
          <Typography variant="subtitle2" align='center'>No Address Data !</Typography>
        }
      </Scrollbar>
    </Dialog>
  );
}
