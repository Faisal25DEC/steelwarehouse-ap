import { useMemo, useState, useEffect } from "react";
// form
import { useFormContext, Controller } from "react-hook-form";

// @mui
import { DatePicker } from "@mui/x-date-pickers";
import { Stack, TextField, MenuItem } from "@mui/material";
// components
import { RHFSelect, RHFTextField } from "../../../../components/hook-form";
import { orderPurpose } from "src/pages/sale/SaleConstants";

// ----------------------------------------------------------------------

const ORDER_PURPOSE = [
  { id: 2, name: "Job Work" },
  { id: 1, name: "Distribution" },
];
const ORDER_RIORITY = [
  { id: 1, name: "Urgent" },
  { id: 2, name: "High" },
  { id: 3, name: "Medium" },
  { id: 4, name: "Low" },
];

export default function InvoiceNewEditStatusDate({ customerList, priority, purpose, customerID, setCustomerID, isSubmitted, setPurpose, setPriority }) {
  const { control, watch } = useFormContext();
  const values = watch();
  const [ordePurpose, setOrderPurpose] = useState(purpose || -1);
  const [orderPriority, setOrderPriority] = useState(priority || -1);

  return (
    <Stack spacing={2} direction={{ xs: "column", sm: "row" }} sx={{ p: 3, bgcolor: "background.neutral" }}>
      <RHFSelect
        fullWidth
        name="customer"
        error={isSubmitted && customerID === -1}
        helperText={isSubmitted && customerID === -1 ? "Select Customer" : ""}
        label="Select Customer *"
        value={customerID}
        onChange={(e) => {
          setCustomerID(e.target.value);
        }}
        InputLabelProps={{ shrink: true }}
        SelectProps={{ native: false, sx: { textTransform: "capitalize" } }}
      >
        {customerList.map((option) => (
          <MenuItem
            key={option.id}
            value={option.id}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 0.75,
              typography: "body2",
              textTransform: "capitalize",
            }}
          >
            {option.name}
          </MenuItem>
        ))}
      </RHFSelect>

      <RHFSelect
        sx={{ maxWidth: 160 }}
        error={isSubmitted && ordePurpose === -1}
        name="ordePurpose"
        label="Order Purpose *"
        helperText={isSubmitted && ordePurpose === -1 ? "Select Order Purpose" : ""}
        InputLabelProps={{ shrink: true }}
        SelectProps={{ native: false, sx: { textTransform: "capitalize" } }}
        onChange={(e) => {
          setOrderPurpose(e.target.value);
          setPurpose(e.target.value);
        }}
        value={ordePurpose}
      >
        {ORDER_PURPOSE.map((option) => (
          <MenuItem
            key={option.id}
            value={option.id}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 0.75,
              typography: "body2",
              textTransform: "capitalize",
            }}
          >
            {option.name}
          </MenuItem>
        ))}
      </RHFSelect>

      <RHFSelect
        error={isSubmitted && orderPriority === -1}
        name="ordePriority"
        label="Order Priority *"
        helperText={isSubmitted && orderPriority === -1 ? "Select Order Priority" : ""}
        InputLabelProps={{ shrink: true }}
        SelectProps={{ native: false, sx: { textTransform: "capitalize" } }}
        sx={{ maxWidth: 160 }}
        value={orderPriority}
        onChange={(e) => {
          setOrderPriority(e.target.value);
          setPriority(e.target.value);
        }}
      >
        {ORDER_RIORITY.map((option) => (
          <MenuItem
            key={option.id}
            value={option.id}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 0.75,
              typography: "body2",
              textTransform: "capitalize",
            }}
          >
            {option.name}
          </MenuItem>
        ))}
      </RHFSelect>

      <Controller
        name="createDate"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Create Date"
            value={field.value}
            onChange={(newValue) => {
              field.onChange(newValue);
            }}
            renderInput={(params) => <TextField sx={{ maxWidth: 160 }} {...params} fullWidth error={!!error} helperText={error?.message} />}
          />
        )}
      />

      <Controller
        name="deliveryDate"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Delivery Date"
            value={field.value}
            onChange={(newValue) => {
              field.onChange(newValue);
            }}
            renderInput={(params) => <TextField sx={{ maxWidth: 160 }} {...params} fullWidth error={!!error} helperText={error?.message} />}
          />
        )}
      />
    </Stack>
  );
}
