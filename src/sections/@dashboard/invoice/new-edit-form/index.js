import PropTypes from 'prop-types';
import * as Yup from 'yup';
import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// form
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSnackbar } from "notistack";
// @mui
import { LoadingButton } from '@mui/lab';
import { Card, Stack, Divider } from '@mui/material';
// routes
import { PATH_DASHBOARD, PATH_SALE } from '../../../../routes/paths';

// components
import { FormProvider } from '../../../../components/hook-form';

import { dispatch, useDispatch, useSelector } from "../../../../redux/store";

import { getSaleCustomerAddressList } from "../../../../redux/slices/admin";
import { getCoilMakeList, getCoilItemList, getCoilGradeList } from "../../../../redux/slices/coil";

//
import InvoiceNewEditDetails from './InvoiceNewEditDetails';
import InvoiceNewEditAddress from './InvoiceNewEditAddress';
import InvoiceNewEditStatusDate from './InvoiceNewEditStatusDate';

import axios from "../../../../utils/axios";
// ----------------------------------------------------------------------

InvoiceNewEditForm.propTypes = {
  isEdit: PropTypes.bool,
  currentInvoice: PropTypes.object,
};

export default function InvoiceNewEditForm({ isEdit, customerList, currentInvoice }) {
  const {saleCustomerAddressList, isLoading} = useSelector((state) => state.admin);
  const {makeList, gradeList, itemList} = useSelector((state) => state.coil);
  const navigate = useNavigate();
  const [showAddress, setShowAddress] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [resetAddress, setResetAddress] = useState(1);
  const [customerID, setCustomerID] = useState(-1);
  const [purpose, setPurpose] = useState(-1);
  const [priority, setPriority] = useState(-1);
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingSend, setLoadingSend] = useState(false);
  const [itemData, setItemData] = useState([]);

  const { enqueueSnackbar } = useSnackbar();

  const NewOrderSchema = Yup.object().shape({
    createDate: Yup.string().nullable().required('Create date is required'),
    customer: Yup.string().required('Select Customer'),
    invoiceTo: Yup.mixed().nullable().required('Invoice to is required'),
    deliveryDate : Yup.date().required("Delivery Date is Required")
  });

  const defaultValues = useMemo(
    () => ({
      createDate: new Date(),
      deliveryDate: new Date(),
      billingAddress: currentInvoice?.invoiceFrom || {},
      deliveryAddress: currentInvoice?.invoiceTo || null,
      items: currentInvoice?.items || [{ typeID: '', makeID: '', gradeID: '', subGradeID: '', quantity: 1, wt: ''}]
    }),
    [currentInvoice]
  );

  const addOrders = async ()=>{
    const data = {};
    data.customerID = customerID;
    data.purpose = purpose;
    data.priority = priority;
    data.date = new Date(values.createDate).getTime();
    data.deliveryDate = new Date(values.deliveryDate).getTime();
    data.billingAddressID = values.billingAddress.id;
    data.deliveryAddress = values.deliveryAddress.id;
    data.orderItemRequest = values.items;
    console.log("values")
    console.log(values)
    console.log(data)
    try{
      const response = await axios.post("order", data);
      if (response.status === 201) {
        enqueueSnackbar("Order added successfully!");
        
      } else {
        enqueueSnackbar("Error while adding Order details..", {
          variant: "error",
        });
      }
    }catch(error){
      console.log(error)
    }
  
  }

  const methods = useForm({
    resolver: yupResolver(NewOrderSchema),
    defaultValues,
  });
  const {
    reset,
    setError,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const values = watch();

  useEffect(() => {
    dispatch(getCoilGradeList());
    dispatch(getCoilItemList());
    dispatch(getCoilMakeList());
  }, [dispatch]);

  useEffect(() => {
    if(customerID !== -1){
    dispatch(getSaleCustomerAddressList(customerID));
    setShowAddress(true)
    setResetAddress(resetAddress+1)
  }
  }, [dispatch,customerID]);

  const handleSaveAsDraft = async (data) => {
    setLoadingSave(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      setLoadingSave(true);
      navigate(PATH_DASHBOARD.invoice.list);
      console.log(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <FormProvider methods={methods}>
      <Card>
        <InvoiceNewEditStatusDate customerList={customerList} setPriority={setPriority} setCustomerID={setCustomerID} isSubmitted={isSubmitted} setPurpose={setPurpose} />
        {showAddress &&
         <>
        <Divider sx={{ my: 2, borderStyle: 'dashed' }} />
        <InvoiceNewEditAddress address={saleCustomerAddressList} resetAddress={resetAddress} isSubmitted={isSubmitted} />
        </>
}
        <Divider sx={{ my: 1, borderStyle: 'dashed' }} />
        <InvoiceNewEditDetails makeList={makeList} itemList={itemList} gradeList={gradeList} isSubmitted={isSubmitted} />
      </Card>

      <Stack justifyContent="flex-end" direction="row" spacing={2} sx={{ mt: 3 }}>
        <LoadingButton
          color="inherit"
          size="large"
          variant="contained"
          onClick={()=>{navigate(PATH_SALE.order.list)}}
        >
         Cancel
        </LoadingButton>

        <LoadingButton
          size="large"
          variant="contained"
          loading={loadingSend && isSubmitting}
          onClick={()=>{
            setIsSubmitted(true)
            addOrders();
          }}
        >
          {isEdit ? 'Update' : 'Add Order'}
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
