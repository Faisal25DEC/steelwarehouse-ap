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

export default function InvoiceNewEditDetails({ makeList, itemList, gradeList, setItemDetails, isSubmitted }) {
  const { control, setValue, watch, resetField } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const [subGradeList, setsubGradeList] = useState([]);

  const dispatch = useDispatch();
  const values = watch();

  const handleAdd = () => {
    append({
      item: '',
      makeID: '',
      gradeID: '',
      subGradeID: '',
      quantity: 1,
      length: '',
      width: '',
      thick: '',
      wt: ''
    });
  };
  const handleRemove = (index) => {
    remove(index);
  };

  const handleClearService = useCallback(
    (index) => {
      resetField(`typeIDs[${index}].quantity`);
    },
    [resetField]
  );

  const handleSelectGrade = (index, gradeID) => {
    const gradeData = gradeList.filter(grade => grade.id === gradeID);
    if (gradeData) {
      subGradeList[index] = gradeData[0].subGradeResponseList;
      setsubGradeList(subGradeList);
    }
  }

  const handleSelectService = useCallback(
    (index, id, type) => {
      setValue(`items[${index}].${type}`, id);
    },
    [setValue, values.items]
  );
  const calculateWT = (index) => {
    const itemDetails = values.items[index];
    if (itemDetails.length && itemDetails.quantity && itemDetails.thick && itemDetails.width) {
      handleSelectService(index,Math.round((((itemDetails.length /1000) * itemDetails.thick *(itemDetails.width / 1000) * 7.85)*(itemDetails.quantity/1000))*10000000)/10000000, 'wt');
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ color: 'text.disabled', mb: 1 }}>
        Item Details:
      </Typography>

      <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={3}>
        {fields.map((item, index) => (
          <Box key={index}>
            <Typography sx={{ color: 'text.disabled', mb:3 }} > Item No. {index + 1}</Typography>
            <Stack key={item.id} alignItems="flex-end" spacing={2.5}>

              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>

                <RHFSelect
                  required
                  error={isSubmitted && values.items[index].makeID === ""}
                  helperText={isSubmitted && values.items[index].makeID === "" ? "Select Make" : ""}
                  name={`items[${index}].makeID`}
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
                      onClick={() => handleSelectService(index, option.id, 'makeID')}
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
                  error={isSubmitted && values.items[index].typeID === ""}
                  helperText={isSubmitted && values.items[index].typeID === "" ? "Select Item" : ""}

                  name={`items[${index}].typeID`}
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
                      onClick={() => handleSelectService(index, option.id, 'typeID')}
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
                  error={isSubmitted && values.items[index].gradeID === ""}
                  helperText={isSubmitted && values.items[index].gradeID === "" ? "Select Grade" : ""}

                  name={`items[${index}].gradeID`}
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
                      onClick={() => handleSelectGrade(index, option.id, 'gradeID')}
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
                  name={`items[${index}].subGradeID`}
                  size="small"
                  label="subGrade"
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
                      onClick={() => handleSelectGrade(index, option.id, 'subGradeID')}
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
                  error={isSubmitted && !values.items[index].thick}
                  helperText={isSubmitted && !values.items[index].thick ? "Thickness is Required !" : ""}
                  type="number"
                  name={`items[${index}].thick`}
                  label="Thickness (mm)"
                  onChange={(e) => {
                    handleSelectService(index, e.target.value*1, 'thick')
                    calculateWT(index)
                  }}
                  InputLabelProps={{ shrink: true }}
                />
                <RHFTextField
                  required
                  onChange={(e) =>{ 
                    handleSelectService(index, e.target.value*1, 'length')
                    calculateWT(index)
                  }}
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
                  onChange={(e) =>{
                    handleSelectService(index, e.target.value*1, 'width')  
                     calculateWT(index)
                    
                  }}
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
                  onChange={(e) =>{
                    handleSelectService(index, e.target.value*1, 'quantity')  
                    calculateWT(index)
                    
                 }}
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
                  value={values.items[index].wt ? values.items[index].wt : "--"}
                />

                 {/* <RHFTextField
                disabled
                size="small"
                name={`items[${index}].total`}
                label="Total"
                placeholder="0"
                value={fNumber(totalOnRow[index])}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                sx={{ maxWidth: { md: 96 } }}
              /> */}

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
          </Box>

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
