import { useEffect } from "react";
import PropTypes from "prop-types";
// form
import { useFormContext } from "react-hook-form";
// @mui
import { Stack, Divider, Typography, Button, Card } from "@mui/material";
// hooks
import useResponsive from "../../../../hooks/useResponsive";
import useToggle from "../../../../hooks/useToggle";
// components
import Iconify from "../../../../components/Iconify";
//
import InvoiceAddressListDialog from "./InvoiceAddressListDialog";

export default function InvoiceNewEditAddress({ address, resetAddress, isSubmitted }) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();
  const upMd = useResponsive("up", "md");
  const values = watch();
  const { toggle: openFrom, onOpen: onOpenFrom, onClose: onCloseFrom } = useToggle();
  const { toggle: openTo, onOpen: onOpenTo, onClose: onCloseTo } = useToggle();
  const { billingAddress, deliveryAddress } = values;

  // useEffect(() => {

  //   setValue('billingAddress', undefined);
  //   setValue('deliveryAddress', undefined);

  // }, [resetAddress])

  return (
    <Stack spacing={{ xs: 2, md: 5 }} direction={{ xs: "column", md: "row" }} divider={<Divider flexItem orientation={upMd ? "vertical" : "horizontal"} sx={{ borderStyle: "dashed" }} />} sx={{ p: 3 }}>
      <Stack sx={{ width: 1 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="h6" sx={{ color: "text.disabled" }}>
            Billing Address *
          </Typography>
          <Button size="small" startIcon={<Iconify icon="eva:edit-fill" />} onClick={onOpenFrom}>
            Select Billing Address
          </Button>
          <InvoiceAddressListDialog open={openFrom} onClose={onCloseFrom} selected={(selectedId) => billingAddress?.id === selectedId} onSelect={(address) => setValue("billingAddress", address)} addressOptions={address} />
        </Stack>
        {isSubmitted && !billingAddress && (
          <Typography variant="h7" sx={{ color: "red" }}>
            Billing Address is Required!
          </Typography>
        )}
        {billingAddress ? (
          <Card sx={{ borderRadius: 1, mt: 2, p: 2, backgroundColor: "#f4f6f8" }}>
            <Typography mt={1} fontSize={14}>
              {" "}
              {billingAddress.street1}
            </Typography>
            <Typography mt={1} fontSize={14}>
              {" "}
              {billingAddress.street2}
            </Typography>

            <Stack direction="row" spacing={3}>
              <Stack direction="row">
                <Typography mt={1} fontSize={16} fontWeight={600}>
                  {" "}
                  State -&nbsp;{" "}
                </Typography>
                <Typography mt={1} fontSize={16}>
                  {" "}
                  {billingAddress.state}
                </Typography>
              </Stack>
              <Stack direction="row">
                <Typography mt={1} fontSize={16} fontWeight={600}>
                  {" "}
                  City -&nbsp;{" "}
                </Typography>
                <Typography mt={1} fontSize={16}>
                  {" "}
                  {billingAddress.city}
                </Typography>
              </Stack>
              <Stack direction="row">
                <Typography mt={1} fontSize={16} fontWeight={600}>
                  Pincode -&nbsp;{" "}
                </Typography>
                <Typography mt={1} fontSize={16}>
                  {" "}
                  {billingAddress.pinCode}
                </Typography>
              </Stack>
            </Stack>
          </Card>
        ) : (
          <Typography typography="caption" sx={{ color: "error.main" }}>
            {errors.billingAddress ? errors.billingAddress.message : null}
          </Typography>
        )}
      </Stack>

      <Stack sx={{ width: 1 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="h6" sx={{ color: "text.disabled" }}>
            Delivery Address *
          </Typography>
          <Button size="small" startIcon={<Iconify icon="eva:edit-fill" />} onClick={onOpenTo}>
            Select Delivery Address
          </Button>

          <InvoiceAddressListDialog open={openTo} onClose={onCloseTo} selected={(selectedId) => deliveryAddress?.id === selectedId} onSelect={(address) => setValue("deliveryAddress", address)} addressOptions={address} />
        </Stack>
        {isSubmitted && !deliveryAddress && (
          <Typography variant="h7" sx={{ color: "red" }}>
            Delivery Address is Required!
          </Typography>
        )}

        {deliveryAddress ? (
          <Card sx={{ borderRadius: 1, mt: 2, p: 2, backgroundColor: "#f4f6f8" }}>
            <Typography mt={1} fontSize={14}>
              {" "}
              {deliveryAddress.street1}
            </Typography>
            <Typography mt={1} fontSize={14}>
              {" "}
              {deliveryAddress.street2}
            </Typography>

            <Stack direction="row" spacing={3}>
              <Stack direction="row">
                <Typography mt={1} fontSize={16} fontWeight={600}>
                  {" "}
                  State -&nbsp;{" "}
                </Typography>
                <Typography mt={1} fontSize={16}>
                  {" "}
                  {deliveryAddress.state}
                </Typography>
              </Stack>
              <Stack direction="row">
                <Typography mt={1} fontSize={16} fontWeight={600}>
                  {" "}
                  City -&nbsp;{" "}
                </Typography>
                <Typography mt={1} fontSize={16}>
                  {" "}
                  {deliveryAddress.city}
                </Typography>
              </Stack>
              <Stack direction="row">
                <Typography mt={1} fontSize={16} fontWeight={600}>
                  Pincode -&nbsp;{" "}
                </Typography>
                <Typography mt={1} fontSize={16}>
                  {" "}
                  {deliveryAddress.pinCode}
                </Typography>
              </Stack>
            </Stack>
          </Card>
        ) : (
          <Typography typography="caption" sx={{ color: "error.main" }}>
            {errors.deliveryAddress ? errors.deliveryAddress.message : null}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

// ----------------------------------------------------------------------

AddressInfo.propTypes = {
  address: PropTypes.string,
  name: PropTypes.string,
  phone: PropTypes.string,
};

function AddressInfo({ name, address, phone }) {
  return (
    <>
      <Typography variant="subtitle2">{name}</Typography>
      <Typography variant="body2" sx={{ mt: 1, mb: 0.5 }}>
        {address}
      </Typography>
      {phone && <Typography variant="body2">Phone: {phone}</Typography>}
    </>
  );
}
