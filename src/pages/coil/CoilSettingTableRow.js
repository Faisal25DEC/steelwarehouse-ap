import PropTypes from 'prop-types';
import { useState } from 'react';
// @mui
import { useTheme } from '@mui/material/styles';
import { Icon } from '@iconify/react';

import Switch from '@mui/material/Switch';
import { Avatar, Checkbox, TableRow, TableCell, Typography, MenuItem } from '@mui/material';
// components
import Label from '../../components/Label';
import Iconify from '../../components/Iconify';
import { TableMoreMenu } from '../../components/table';

// ----------------------------------------------------------------------

CoilSettingTableRow.propTypes = {
  row: PropTypes.object
};

export default function CoilSettingTableRow({ row, handleStatusChange }) {
  const theme = useTheme();
  

  const { isActive, name, id, addedEmpName, lastUpdatedTime, modifiedEmpName } = row;
  const [active, setActive] = useState(isActive);
  const [showLoading, setShowLoading] = useState(false);
  return (
    <TableRow hover>


      <TableCell sx={{ display: 'flex', alignItems: 'left' }}>
        <Typography variant="subtitle2" noWrap>
          {name}
        </Typography>
      </TableCell>


      <TableCell align="left"><Label
        variant={theme.palette.mode === 'light' ? 'ghost' : 'filled'}
        color={active === false ? 'error' : 'success'}
        sx={{ textTransform: 'capitalize', mr:1 }}
      >
        {active ? "Active" : "Disabled"}
      </Label>
      {showLoading ?  <Icon icon="line-md:loading-twotone-loop" color={theme.palette.primary} width="25" inline/> :
        <Switch
          checked={active}
          onChange={ async()=>{
            setShowLoading(true);
           if(await handleStatusChange(id, !isActive)){
            setActive(!active);
           }
           setShowLoading(false);
          }}
        />
}

      </TableCell>

      <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
        {id}
      </TableCell>

      <TableCell align="left">
        {addedEmpName}
      </TableCell>

     

      <TableCell align="left">
        {new Date(lastUpdatedTime).toDateString()} - {new Date(lastUpdatedTime).toLocaleTimeString()}
      </TableCell>

      <TableCell align="left">
        {modifiedEmpName}
      </TableCell>
    </TableRow>
  );
}
