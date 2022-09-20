import PropTypes from "prop-types";
import { Stack, InputAdornment, TextField, MenuItem, Box } from "@mui/material";
import { Icon } from "@iconify/react";
import { useTheme } from "@mui/material/styles";
// components
import { CSVLink } from "react-csv";
import Iconify from "../../components/Iconify";

// ----------------------------------------------------------------------

CoilTableToolbar.propTypes = {
  filterName: PropTypes.string,
  filterMake: PropTypes.string,
  onFilterName: PropTypes.func,
  onFilterMake: PropTypes.func,
  optionsMake: PropTypes.arrayOf(PropTypes.string),
};

export default function CoilTableToolbar({
  filterName,
  filterMake,
  filterItem,
  filterGrade,
  onFilterName,
  onFilterMake,
  onFilterGrade,
  onFilterItem,
  optionsMake,
  optionsItem,
  optionsGrade,
  csvReport,
}) {
  const theme = useTheme();
  return (
    <Stack spacing={2} direction={{ xs: "column", sm: "row" }} sx={{ py: 2.5, px: 3 }}>
      <Box sx={{ p: 3 }}>
        <CSVLink {...csvReport}>
          <Icon icon='fa6-solid:file-csv' fontSize={40} color={theme.palette.primary.main} />
        </CSVLink>
      </Box>
      <TextField
        fullWidth
        select
        label='Make'
        value={filterMake}
        onChange={onFilterMake}
        SelectProps={{
          MenuProps: {
            sx: { "& .MuiPaper-root": { maxHeight: 260 } },
          },
        }}
        sx={{
          maxWidth: { sm: 240 },
          textTransform: "capitalize",
        }}
      >
        {optionsMake.map((option) => (
          <MenuItem
            key={option}
            value={option}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 0.75,
              typography: "body2",
              textTransform: "capitalize",
            }}
          >
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        fullWidth
        select
        label='Item'
        value={filterItem}
        onChange={onFilterItem}
        SelectProps={{
          MenuProps: {
            sx: { "& .MuiPaper-root": { maxHeight: 260 } },
          },
        }}
        sx={{
          maxWidth: { sm: 240 },
          textTransform: "capitalize",
        }}
      >
        {optionsItem.map((option) => (
          <MenuItem
            key={option}
            value={option}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 0.75,
              typography: "body2",
              textTransform: "capitalize",
            }}
          >
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        fullWidth
        select
        label='Grade'
        value={filterGrade}
        onChange={onFilterGrade}
        SelectProps={{
          MenuProps: {
            sx: { "& .MuiPaper-root": { maxHeight: 260 } },
          },
        }}
        sx={{
          maxWidth: { sm: 240 },
          textTransform: "capitalize",
        }}
      >
        {optionsGrade.map((option) => (
          <MenuItem
            key={option}
            value={option}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 0.75,
              typography: "body2",
              textTransform: "capitalize",
            }}
          >
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        fullWidth
        value={filterName}
        onChange={(event) => onFilterName(event.target.value)}
        placeholder='Search Coil Number...'
        InputProps={{
          startAdornment: (
            <InputAdornment position='start'>
              <Iconify
                icon={"eva:search-fill"}
                sx={{ color: "text.disabled", width: 20, height: 20 }}
              />
            </InputAdornment>
          ),
        }}
      />
    </Stack>
  );
}
