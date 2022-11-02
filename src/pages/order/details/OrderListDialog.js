import PropTypes from 'prop-types';
// @mui
import { Card, Dialog, Stack, Typography } from '@mui/material';
import { useTheme } from "@mui/material/styles";
import Label from 'src/components/Label';
import Scrollbar from 'src/components/Scrollbar';
// components



// ----------------------------------------------------------------------

OrderListDialog.propTypes = {
  options: PropTypes.array,
  onClose: PropTypes.func,
  onSelect: PropTypes.func,
  open: PropTypes.bool,
  select: PropTypes.string,
  id: PropTypes.string,
};

export default function OrderListDialog({ open, id, select, onClose, onSelect, options }) {
  const handleSelect = (data) => {
    onSelect(data);
    onClose();
  };
  const theme = useTheme();

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ py: 2.5, px: 3 }}>
        <Typography variant="h6"> Select {select} </Typography>
      </Stack>
      <Scrollbar sx={{ p: 1.5, pt: 0, maxHeight: 80 * 8 }}>
        {options && options.length !== 0 &&
          <>
            {options.map((add) => (
              <Card key={add.id} sx={{ borderRadius: 1, mt: 2, p: 2, backgroundColor: "#f4f6f8" }} onClick={() => {
                console.log(add)
                handleSelect(add)
              }}>
                <Typography mt={1} fontSize={14} >  <Label
                    variant="filled"
                    sx={{ textTransform: "capitalize", mr: 1 }}
                  >
                    {id}
                  </Label>
                  {add.id} </Typography>
                  <Typography mt={1} fontSize={14} >  <Label
                    variant="filled"
                    sx={{ textTransform: "capitalize", mr: 1 }}
                  >
                    Name
                  </Label>  {add.name}</Typography>
              </Card>
            ))}</>
        }
        {!(options && options.length !== 0) &&
          <Typography variant="subtitle2" align='center'>No  Data !</Typography>
        }
      </Scrollbar>
    </Dialog>
  );
}
