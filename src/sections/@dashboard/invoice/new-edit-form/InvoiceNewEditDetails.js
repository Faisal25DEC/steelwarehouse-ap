import sum from 'lodash/sum';
import { useCallback, useEffect, useState } from 'react';
// form
import { useFormContext, useFieldArray } from 'react-hook-form';
// @mui
import { Box, Stack, Button, Divider, Typography, InputAdornment, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
// utils
import { fNumber, fCurrency } from '../../../../utils/formatNumber';
// components
import Iconify from '../../../../components/Iconify';
import { RHFSelect, RHFTextField } from '../../../../components/hook-form';

export default function InvoiceNewEditDetails({ makeList, itemList, gradeList, setItemDetails, itemDataFlag, isSubmitted }) {
  const { control, setValue, watch, resetField } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const [subGradeList, setSubGradeList] = useState([]);

  const dispatch = useDispatch();
  const values = watch();

  const totalOnRow = values.items.map((item) => item.quantity * item.price);

  const totalPrice = sum(totalOnRow) - values.discount + values.taxes;

  useEffect(() => {
    console.log(values.items)
    setItemDetails(values.items);
  }, [itemDataFlag]);

  useEffect(() => {
    setValue('totalPrice', totalPrice);
  }, [setValue, totalPrice]);

  const handleAdd = () => {
    append({
      item: '',
      make: '',
      grade: '',
      subgrade: '',
      quantity: 1,
      length: '',
      width: '',
      thickness: '',
      wt: ''
    });
  };
  const handleRemove = (index) => {
    remove(index);
  };

  const handleClearService = useCallback(
    (index) => {
      resetField(`items[${index}].quantity`);
      resetField(`items[${index}].price`);
      resetField(`items[${index}].total`);
    },
    [resetField]
  );

  const handleSelectGrade = (index, gradeID) => {
    const gradeData = gradeList.filter(grade => grade.id === gradeID);
    if (gradeData) {

      subGradeList[index] = gradeData[0].subGradeResponseList;
      setSubGradeList(subGradeList);
    }
    console.log(subGradeList)
  }

  const handleSelectService = useCallback(
    (index, id, type) => {
      setValue(`items[${index}].${type}`, id);
    },
    [setValue, values.items]
  );

  const handleChangeQuantity = useCallback(
    (event, index) => {
      setValue(`items[${index}].quantity`, Number(event.target.value));
      setValue(`items[${index}].total`, values.items.map((item) => item.quantity * item.price)[index]);
    },
    [setValue, values.items]
  );

  const handleChangePrice = useCallback(
    (event, index) => {
      setValue(`items[${index}].price`, Number(event.target.value));
      setValue(`items[${index}].total`, values.items.map((item) => item.quantity * item.price)[index]);
    },
    [setValue, values.items]
  );

  const calculateWT = (index) => {
    const itemDetails = values.items[index];
    console.log(itemDetails)
    if (itemDetails.length && itemDetails.quantity && itemDetails.thickness && itemDetails.width) {
      console.log((itemDetails.length /1000) * itemDetails.thickness *(itemDetails.width / 1000) * 7.85)
        values.items[index].wt = (itemDetails.length /1000) * itemDetails.thickness *(itemDetails.width / 1000) * 7.85;
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ color: 'text.disabled', mb: 3 }}>
        Item Details:
      </Typography>

      <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={3}>
        {fields.map((item, index) => (
          <>
            <Typography sx={{ color: 'text.disabled' }} bold> Item No. {index + 1}</Typography>
            <Stack key={item.id} alignItems="flex-end" spacing={2.5}>

              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>

                <RHFSelect
                  required
                  error={isSubmitted && values.items[index].make === ""}
                  helperText={isSubmitted && values.items[index].make === "" ? "Select Make" : ""}
                  name={`items[${index}].make`}
                  size="small"
                  label="Make"
                  InputLabelProps={{ shrink: true }}
                  SelectProps={{ native: false, sx: { textTransform: 'capitalize' } }}>
                  <MenuItem
                    value=""
                    onClick={() => handleClearService(index)}
                    sx={{
                      mx: 1,
                      borderRadius: 0.75,
                      typography: 'body2',
                      fontStyle: 'italic',
                      color: 'text.secondary',
                    }}
                  >
                    None
                  </MenuItem>
                  <Divider />
                  {makeList.map((option) => (
                    <MenuItem
                      key={option.id}
                      value={option.id}
                      onClick={() => handleSelectService(index, option.id, 'make')}
                      sx={{
                        mx: 1,
                        my: 0.5,
                        borderRadius: 0.75,
                        typography: 'body2',
                        textTransform: 'capitalize',
                      }}
                    >
                      {option.name}
                    </MenuItem>
                  ))}
                </RHFSelect>

                <RHFSelect
                  required
                  error={isSubmitted && values.items[index].item === ""}
                  helperText={isSubmitted && values.items[index].item === "" ? "Select Item" : ""}

                  name={`items[${index}].item`}
                  size="small"
                  label="Item"
                  InputLabelProps={{ shrink: true }}
                  SelectProps={{ native: false, sx: { textTransform: 'capitalize' } }}

                >
                  <MenuItem
                    value=""
                    onClick={() => handleClearService(index)}
                    sx={{
                      mx: 1,
                      borderRadius: 0.75,
                      typography: 'body2',
                      fontStyle: 'italic',
                      color: 'text.secondary',
                    }}
                  >
                    None
                  </MenuItem>

                  <Divider />

                  {itemList?.map((option) => (
                    <MenuItem
                      key={option.id}
                      value={option.id}
                      onClick={() => handleSelectService(index, option.id, 'item')}
                      sx={{
                        mx: 1,
                        my: 0.5,
                        borderRadius: 0.75,
                        typography: 'body2',
                        textTransform: 'capitalize',
                      }}
                    >
                      {option.name}
                    </MenuItem>
                  ))}
                </RHFSelect>

                <RHFSelect
                  required
                  error={isSubmitted && values.items[index].grade === ""}
                  helperText={isSubmitted && values.items[index].grade === "" ? "Select Grade" : ""}

                  name={`items[${index}].grade`}
                  size="small"
                  label="Grade"
                  InputLabelProps={{ shrink: true }}
                  SelectProps={{ native: false, sx: { textTransform: 'capitalize' } }}

                >
                  <MenuItem
                    value=""
                    onClick={() => handleClearService(index)}
                    sx={{
                      mx: 1,
                      borderRadius: 0.75,
                      typography: 'body2',
                      fontStyle: 'italic',
                      color: 'text.secondary',
                    }}
                  >
                    None
                  </MenuItem>

                  <Divider />

                  {gradeList.length !== 0 && gradeList.map((option) => (
                    <MenuItem
                      key={option.id}
                      value={option.id}
                      onClick={() => handleSelectGrade(index, option.id, 'grade')}
                      // onClick={() => setGrade(index, option.name)}
                      sx={{
                        mx: 1,
                        my: 0.5,
                        borderRadius: 0.75,
                        typography: 'body2',
                        textTransform: 'capitalize',
                      }}
                    >
                      {option.name}
                    </MenuItem>
                  ))}
                </RHFSelect>
                <RHFSelect
                  name={`items[${index}].subGrade`}
                  size="small"
                  label="SubGrade"
                  InputLabelProps={{ shrink: true }}
                  SelectProps={{ native: false, sx: { textTransform: 'capitalize' } }}

                >
                  <MenuItem
                    value=""
                    onClick={() => handleClearService(index)}
                    sx={{
                      mx: 1,
                      borderRadius: 0.75,
                      typography: 'body2',
                      fontStyle: 'italic',
                      color: 'text.secondary',
                    }}
                  >
                    None
                  </MenuItem>

                  <Divider />

                  {subGradeList[index]?.map((option) => (
                    <MenuItem
                      key={option.id}
                      value={option.id}
                      onClick={() => handleSelectService(index, option.name)}
                      sx={{
                        mx: 1,
                        my: 0.5,
                        borderRadius: 0.75,
                        typography: 'body2',
                        textTransform: 'capitalize',
                      }}
                    >
                      {option.name}
                    </MenuItem>
                  ))}
                </RHFSelect>


              </Stack>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
                <RHFTextField
                  size="small"
                  required
                  error={isSubmitted && !values.items[index].thickness}
                  helperText={isSubmitted && !values.items[index].thickness ? "Thickness is Required !" : ""}
                  type="number"
                  name={`items[${index}].thickness`}
                  label="Thickness (mm)"
                  onChange={() => {
                    calculateWT(index)
                  }}
                  InputLabelProps={{ shrink: true }}
                />
                <RHFTextField
                  required
                  onChange={() => calculateWT(index)}
                  error={isSubmitted && !values.items[index].length}
                  helperText={isSubmitted && !values.items[index].length ? "Length is Required !" : ""}
                  size="small"
                  type="number"
                  name={`items[${index}].length`}
                  label="Length (mm)"
                  // onChange={(e) => setLength(e.target.value)}

                  InputLabelProps={{ shrink: true }}
                />
                <RHFTextField
                  required
                  onChange={() => calculateWT(index)}
                  error={isSubmitted && !values.items[index].width}
                  helperText={isSubmitted && !values.items[index].width ? "Width is Required !" : ""}
                  size="small"
                  type="number"
                  name={`items[${index}].width`}
                  label="Width (mm)"
                  // onChange={(e) => setWidth(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />

                <RHFTextField
                  required
                  onChange={() => calculateWT(index)}
                  error={isSubmitted && !values.items[index].quantity}
                  helperText={isSubmitted && !values.items[index].quantity ? "Quantity is Required!" : ""}
                  size="small"
                  type="number"
                  name={`items[${index}].quantity`}
                  label="Quantity"

                  InputLabelProps={{ shrink: true }}

                />

                <RHFTextField
                  disabled
                  size="small"
                  name={`items[${index}].wt`}
                  label="Net Wt in MT"

                  value={values.items[index].wt}

                />

                <Button
                  size="small"
                  color="error"
                  startIcon={<Iconify icon="eva:trash-2-outline" />}
                  onClick={() => handleRemove(index)}
                >
                  Remove
                </Button>
              </Stack>
            </Stack>
          </>

        ))}
      </Stack>
      <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

      <Stack
        spacing={2}
        direction={{ xs: 'column-reverse', md: 'row' }}
        alignItems={{ xs: 'flex-start', md: 'center' }}
      >
        <Button size="small" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleAdd} sx={{ flexShrink: 0 }}>
          Add new detail
        </Button>
      </Stack>


    </Box>
  );
}
