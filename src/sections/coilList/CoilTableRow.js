import PropTypes from 'prop-types';
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
// @mui
import { useTheme } from '@mui/material/styles';
import { Avatar, Checkbox, TableRow, TableCell, Typography, MenuItem, Link } from '@mui/material';
// components
import Label from '../../components/Label';
import Iconify from '../../components/Iconify';
import { TableMoreMenu } from '../../components/table';

// routes
import { PATH_COIL } from '../../routes/paths';

// ----------------------------------------------------------------------

CoilTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onDeleteRow: PropTypes.func,
};

export default function CoilTableRow({ row, selected, onEditRow, onSelectRow, onDeleteRow }) {
  const theme = useTheme();

  const { coilNumber, currentWeight, thick, width, type, make, grade, id } = row;
  const linkTo = PATH_COIL.view(id*1);
  return (
    <TableRow>
      <TableCell sx={{ display: 'flex', alignItems: 'center' }}>
      <Link to={linkTo}  component={RouterLink}>
          <Typography variant="subtitle2" noWrap>
            {coilNumber}
          </Typography>
        </Link>
      </TableCell>
      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {currentWeight}
      </TableCell>
      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {make}
      </TableCell>
      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {type}
      </TableCell>
      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {grade}
      </TableCell>

      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {thick}
      </TableCell>

      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {width}
      </TableCell>
    </TableRow>
  );
}