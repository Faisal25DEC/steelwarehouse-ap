
import * as Yup from 'yup';
// form
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import { LoadingButton } from '@mui/lab';
import { Box, Card, Grid, Stack, Switch, Typography, FormControlLabel, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import Label from '../../../components/Label';
import { FormProvider, RHFSelect, RHFSwitch, RHFTextField, RHFUploadAvatar } from '../../../components/hook-form';


export default function AddEditAddress({handleClose, addAddress}){
    const NewAddressSchema = Yup.object().shape({
        addressType: Yup.string().required('Select Address Type'),
        address1: Yup.string().required('Address # 1 is required.'),
        state:  Yup.string().required('State is required.'),
        pincode:  Yup.string().required('Pincode is required.'),
        city:  Yup.string().required('City is required.'),
    });
   

    const addAddressMethods = useForm({
        resolver: yupResolver(NewAddressSchema)
    });
    const addressTypeList = [
        {
            value: 1,
            label: "Office Address"
        },
        {
            value: 2,
            label: "Billing Address"
        },
        {
            value: 3,
            label: "Delivery / Shipping Address"
        }
    ]

    const {
        reset,
        control,
        setValue,
        handleSubmit,
        formState: { isSubmitting },
    } = addAddressMethods;

    const onSubmit = async (data) =>{
       if(await addAddress(data)){
            handleClose();
            reset();
       }
    }

    return(
        <FormProvider methods={addAddressMethods} onSubmit={handleSubmit(onSubmit)} >
        <Stack spacing={3} sx={{ mt: 3 }}>
            <RHFSelect  name="addressType" label="Type Of Address *" placeholder="Type Of Address">
                <option value="" />
                {addressTypeList.map((option) => (
                    <option key={option.value} value={option.value*1}>
                        {option.label}
                    </option>
                ))}
            </RHFSelect>

            <RHFTextField name='address1'  label='Street 1 *'  placeholder="Street 1" multiline
                rows={2}
                />
            <RHFTextField name='address2'  label='Street 2 *'  placeholder="Street 2" multiline
                rows={2}
                 />

            <Box
                sx={{
                    display: 'grid',
                    columnGap: 3,
                    rowGap: 3,
                    gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(3, 3fr)' },
                }}
            >

                <RHFTextField name='state'  label='State *'  placeholder="State"
                    />
                <RHFTextField name='city'  label='City *'  placeholder="City"
                   />
                <RHFTextField InputProps={{  type: 'number' }} name='pincode'  label='Pincode *'  placeholder="Pincode"
                   />
            </Box>
        </Stack>
        <DialogActions>
            <Button onClick={handleClose} color='inherit'>
                Cancel
            </Button>
            <LoadingButton type='submit' variant='contained' loading={isSubmitting}>
                Save Address
            </LoadingButton>
        </DialogActions>
    </FormProvider>
    )

}