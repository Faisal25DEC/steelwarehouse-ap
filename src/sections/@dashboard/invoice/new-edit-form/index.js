import PropTypes from 'prop-types';
import * as Yup from 'yup';
import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// form
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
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
  const [itemDataFlag, setItemDataFlag] = useState(1);
  const [customerID, setCustomerID] = useState(-1);
  const [purpose, setPurpose] = useState(-1);
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingSend, setLoadingSend] = useState(false);

  const NewUserSchema = Yup.object().shape({
    createDate: Yup.string().nullable().required('Create date is required'),
    dueDate: Yup.string().nullable().required('Due date is required'),
    invoiceTo: Yup.mixed().nullable().required('Invoice to is required'),
  });

  const defaultValues = useMemo(
    () => ({
      invoiceNumber: currentInvoice?.invoiceNumber || '1',
      createDate: currentInvoice?.createDate || new Date(),
      dueDate: currentInvoice?.dueDate || null,
      taxes: currentInvoice?.taxes || 0,
      status: currentInvoice?.status || 'draft',
      discount: currentInvoice?.discount || 0,
      invoiceFrom: currentInvoice?.invoiceFrom || {},
      invoiceTo: currentInvoice?.invoiceTo || null,
      items: currentInvoice?.items || [{ item: '', make: '', grade: '', subgrade: '', quantity: 1, price: 0, total: 0 }],
      totalPrice: currentInvoice?.totalPrice || 0,
    }),
    [currentInvoice]
  );

  const methods = useForm({
    resolver: yupResolver(NewUserSchema),
    defaultValues,
  });

  const { reset, watch, handleSubmit, formState: { isSubmitting }, } = methods;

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

  const handleCreateAndSend = async (data) => {
    setLoadingSend(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      setLoadingSend(false);
      navigate(PATH_DASHBOARD.invoice.list);
      console.log(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
    }
  };

 const setItemDetails = (itemData)=>{
    console.log("itemData")
    console.log(itemData)
    console.log("itemData")
 }

  return (
    <FormProvider methods={methods}>
      <Card>
        <InvoiceNewEditStatusDate customerList={customerList} setCustomerID={setCustomerID} isSubmitted={isSubmitted} setPurpose={setPurpose} />
        {showAddress &&
         <>
        <Divider sx={{ my: 2, borderStyle: 'dashed' }} />
        <InvoiceNewEditAddress address={saleCustomerAddressList} resetAddress={resetAddress} isSubmitted={isSubmitted} />
        </>
}
        <Divider sx={{ my: 1, borderStyle: 'dashed' }} />
        <InvoiceNewEditDetails makeList={makeList} itemList={itemList} gradeList={gradeList} setItemDetails={setItemDetails} itemDataFlag={itemDataFlag} isSubmitted={isSubmitted} />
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
          // onClick={handleSubmit(handleCreateAndSend)}
          onClick={()=>{
            console.log(itemDataFlag)
            setIsSubmitted(true)
            setItemDataFlag(itemDataFlag+1)
          }}
        >
          {isEdit ? 'Update' : 'Create'} & Send
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
