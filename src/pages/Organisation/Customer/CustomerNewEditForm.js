import PropTypes from 'prop-types';
import * as Yup from 'yup';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';


// form
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import { useTheme } from "@mui/material/styles";
import { LoadingButton } from '@mui/lab';
import { Box, Card, Grid, Stack, Switch, Typography, FormControlLabel, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import axios from "../../../utils/axios";

// routes
import { PATH_ADMIN_ORG, PATH_DASHBOARD } from '../../../routes/paths';
import Iconify from "../../../components/Iconify";

// components
import Label from '../../../components/Label';
import { FormProvider, RHFSelect, RHFSwitch, RHFTextField, RHFUploadAvatar } from '../../../components/hook-form';
import AddEditAddress from './AddEditAddress';

// ----------------------------------------------------------------------

CustomerNewEditForm.propTypes = {
    isEdit: PropTypes.bool,
    currentUser: PropTypes.object,
};

export default function CustomerNewEditForm({ isEdit, currentUser }) {
    // const { push } = useRouter();
    const navigate = useNavigate();
    const theme = useTheme();
    const [open, setOpen] = useState(false);
    const [addressList, setAddressList] = useState([]);

    const handleOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };

    const { enqueueSnackbar } = useSnackbar();

    const NewUserSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        email: Yup.string().required('Email is required').email('Invalid email address.'),
        mobileNo: Yup.string().required('Phone number is required')
    });



    const defaultValues = useMemo(
        () => ({
            name: currentUser?.name || '',
            email: currentUser?.email || '',
            mobileNo: currentUser?.mobileNo || ''
        }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [currentUser]
    );

    const methods = useForm({
        resolver: yupResolver(NewUserSchema),
        defaultValues,
    });
    const {
        reset,
        control,
        setValue,
        handleSubmit,
        setError,
        formState: { isSubmitting },
    } = methods;
    const addAddress = async (data) => {
        addressList.push(data)
        setAddressList(addressList);
        return true;
    }
    useEffect(() => {
        if (isEdit && currentUser) {
            reset(defaultValues);
        }
        if (!isEdit) {
            reset(defaultValues);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isEdit, currentUser]);

    const onSubmit = async (data) => {
        try {
            if(addressList.length === 0){
                enqueueSnackbar("Atleast one address needs to be added...", {
                    variant: "error"
                });
                return;
            }
            data.addressRequestList = addressList;
            const response = await axios.post("customer", data);
            if (response.status === 201) {
                enqueueSnackbar("Customer details added successfully!");
                handleClose();
                reset();
                // push(PATH_ADMIN_ORG.customer.list);
            } else {
                enqueueSnackbar("Error while adding Customer details..", {
                    variant: "error",
                });
            }
        } catch (error) {
            if(error.isInValidParameter){
                if(error.gst){
                    enqueueSnackbar(error.gst, {
                        variant: "error",
                    });
                }
                if(error.mobileNo){
                    enqueueSnackbar(error.mobileNo, {
                        variant: "error",
                    });
                }

            }
        }
    };
    const handleDrop = useCallback(
        (acceptedFiles) => {
            const file = acceptedFiles[0];

            if (file) {
                setValue(
                    'avatarUrl',
                    Object.assign(file, {
                        preview: URL.createObjectURL(file),
                    })
                );
            }
        },
        [setValue]
    );

    return (
        <>
            <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
                <Card sx={{ p: 3 }}>
                    <Box
                        sx={{
                            display: 'grid',
                            columnGap: 3,
                            rowGap: 3,
                            gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(3, 3fr)' },
                        }}
                    >
                        <RHFTextField name="name" label="Full Name" />
                        <RHFTextField name="email" label="Email Address" />
                        <RHFTextField name="mobileNo" label="Phone Number" />
                        <RHFTextField name="cin" label="CIN" />
                        <RHFTextField name="gst" label="GST" />
                        <Button
                            variant='contained'
                            onClick={handleOpen}
                            sx={{ width: "55%", margin: "auto" }}
                            startIcon={<Iconify icon={"eva:plus-fill"} />}
                        >
                            Add Address
                        </Button>

                    </Box>
                    {addressList.length !== 0 &&
                        addressList.map(add =>
                            <Card sx={{ borderRadius: 1, mt: 3, width: "65%", p: 2, backgroundColor: "#f4f6f8" }}>
                                <Label
                                    variant={theme.palette.mode === "light" ? "ghost" : "filled"}
                                    color="success"
                                    sx={{ textTransform: "capitalize", mr: 1, fontSize: 14 }}
                                >

                                    {add.addressType === "1" && "Office Address"}
                                    {add.addressType === "2" && "Billing Address"}
                                    {add.addressType === "3" && "Delivery / Shipping Address"}
                                </Label>
                                <Stack direction="row">
                                    <Typography mt={1} fontSize={16} fontWeight={600} > Street 1 -&nbsp; </Typography>
                                    <Typography mt={1} fontSize={14} > {add.address1}</Typography>
                                </Stack>
                                <Stack direction="row">
                                    <Typography mt={1} fontSize={16} fontWeight={600} > Street 2 -&nbsp; </Typography>
                                    <Typography mt={1} fontSize={14} > {add.address2}</Typography>
                                </Stack>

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
                                        <Typography mt={1} fontSize={16} > {add.pincode}</Typography>
                                    </Stack>



                                </Stack>
                            </Card>
                        )

                    }

                    <Stack alignItems="flex-start" sx={{ mt: 3 }}>
                        <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                            {!isEdit ? 'Create Party / Customer' : 'Save Changes'}
                        </LoadingButton>
                    </Stack>
                </Card>

            </FormProvider>
            <Dialog open={open} onClose={handleClose}>
                <>
                    <DialogTitle>Add Address</DialogTitle>

                    <DialogContent>
                        <AddEditAddress handleClose={handleClose} addAddress={addAddress} />
                    </DialogContent>
                </>
            </Dialog>
        </>
    );
}
