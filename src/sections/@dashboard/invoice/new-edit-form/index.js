import PropTypes from "prop-types";
import * as Yup from "yup";
import { useMemo, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
// form
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
// @mui
import { LoadingButton } from "@mui/lab";
import { Card, Stack, Divider } from "@mui/material";
// routes
import { PATH_DASHBOARD, PATH_SALE } from "../../../../routes/paths";

// components
import { FormProvider } from "../../../../components/hook-form";

import { dispatch, useDispatch, useSelector } from "../../../../redux/store";

import { getSaleCustomerAddressList } from "../../../../redux/slices/admin";
import { getCoilMakeList, getCoilItemList, getCoilGradeList } from "../../../../redux/slices/coil";

//
import InvoiceNewEditDetails from "./InvoiceNewEditDetails";
import InvoiceNewEditAddress from "./InvoiceNewEditAddress";
import InvoiceNewEditStatusDate from "./InvoiceNewEditStatusDate";

import axios from "../../../../utils/axios";
import { off } from "process";
// ----------------------------------------------------------------------

InvoiceNewEditForm.propTypes = {
  isEdit: PropTypes.bool,
  currentInvoice: PropTypes.object,
};

export default function InvoiceNewEditForm({ isEdit, customerList, currentInvoice }) {
  const { saleCustomerAddressList, isLoading } = useSelector((state) => state.admin);
  const { makeList, gradeList, itemList } = useSelector((state) => state.coil);
  const navigate = useNavigate();
  const [showAddress, setShowAddress] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [resetAddress, setResetAddress] = useState(1);
  const [customerID, setCustomerID] = useState(-1);
  const [purpose, setPurpose] = useState((currentInvoice && currentInvoice.purpose) || -1);
  const [priority, setPriority] = useState((currentInvoice && currentInvoice.priority) || -1);
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingSend, setLoadingSend] = useState(false);
  const [itemData, setItemData] = useState([]);

  const { enqueueSnackbar } = useSnackbar();

  const NewOrderSchema = Yup.object().shape({
    createDate: Yup.string().nullable().required("Create date is required"),
    customer: Yup.string().required("Select Customer"),
    invoiceTo: Yup.mixed().nullable().required("Invoice to is required"),
    deliveryDate: Yup.date().required("Delivery Date is Required"),
  });

  const defaultValues = useMemo(
    () => ({
      createDate: currentInvoice?.date || new Date(),
      deliveryDate: currentInvoice?.deliveryDate || new Date(),
      billingAddress: currentInvoice?.billingAddress || null,
      deliveryAddress: currentInvoice?.deliveryAddress || null,
      items: currentInvoice?.orderItemResponseList || [{ typeID: "", makeID: "", gradeID: "", subGradeID: "", qty: 1, wt: "" }],
    }),
    [currentInvoice]
  );

  useEffect(() => {
    if (currentInvoice && customerList.length > 0) {
      const customer = customerList.find((c) => c.name === currentInvoice.customerName);

      if (customer) {
        setCustomerID(customer.id);
      }
    }
  }, [currentInvoice, customerList]);

  useEffect(() => {
    if (currentInvoice && makeList.length > 0 && gradeList.length > 0 && itemList.length > 0) {
      const items = currentInvoice.orderItemResponseList
        ? currentInvoice.orderItemResponseList.map((item) => ({
            ...item,
            makeID: makeList.find((m) => m.name === item.make).id,
            gradeID: gradeList.find((g) => g.name === item.grade).id,
            typeID: itemList.find((i) => i.name === item.type).id,
          }))
        : [];

      if (items.length > 0) {
        setValue("items", items);
      }
    }
  }, [currentInvoice, makeList, gradeList, itemList]);

  const addOrders = async () => {
    const data = {};
    data.customerID = customerID;
    data.purpose = purpose;
    data.priority = priority;
    data.date = new Date(values.createDate).getTime();
    data.deliveryDate = new Date(values.deliveryDate).getTime();
    data.billingAddressID = values.billingAddress.id;
    data.deliveryAddressID = values.deliveryAddress.id;
    data.orderItemRequest = values.items;
    try {
      const response = await axios.post("order", data);
      if (response.status === 201) {
        enqueueSnackbar("Order added successfully!");
        navigate(PATH_SALE.order.list);
      } else {
        enqueueSnackbar("Error while adding Order details..", {
          variant: "error",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const methods = useForm({
    resolver: yupResolver(NewOrderSchema),
    defaultValues,
  });
  const {
    reset,
    setError,
    watch,
    setValue,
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
    if (customerID !== -1) {
      dispatch(getSaleCustomerAddressList(customerID));
      setShowAddress(true);
      setResetAddress(resetAddress + 1);
    }
  }, [dispatch, customerID]);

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
        <InvoiceNewEditStatusDate purpose={purpose} priority={priority} customerID={customerID} customerList={customerList} setPriority={setPriority} setCustomerID={setCustomerID} isSubmitted={isSubmitted} setPurpose={setPurpose} />
        {showAddress && (
          <>
            <Divider sx={{ my: 2, borderStyle: "dashed" }} />
            <InvoiceNewEditAddress address={saleCustomerAddressList} resetAddress={resetAddress} isSubmitted={isSubmitted} />
          </>
        )}
        <Divider sx={{ my: 1, borderStyle: "dashed" }} />
        <InvoiceNewEditDetails makeList={makeList} itemList={itemList} gradeList={gradeList} isSubmitted={isSubmitted} />
      </Card>

      <Stack justifyContent="flex-end" direction="row" spacing={2} sx={{ mt: 3 }}>
        <LoadingButton
          color="inherit"
          size="large"
          variant="contained"
          onClick={() => {
            navigate(PATH_SALE.order.list);
          }}
        >
          Cancel
        </LoadingButton>

        <LoadingButton
          size="large"
          variant="contained"
          loading={loadingSend && isSubmitting}
          onClick={() => {
            setIsSubmitted(true);
            addOrders();
          }}
        >
          {isEdit ? "Update" : "Add Order"}
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
