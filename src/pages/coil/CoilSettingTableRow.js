import PropTypes from "prop-types";
import { useState } from "react";
// @mui
import { useTheme } from "@mui/material/styles";
import { Icon } from "@iconify/react";

import Switch from "@mui/material/Switch";
import {
  Avatar,
  Checkbox,
  TableRow,
  TableCell,
  Typography,
  MenuItem,
  Button,
  Stack,
} from "@mui/material";
// components
import Label from "../../components/Label";
import Iconify from "../../components/Iconify";
import { TableMoreMenu } from "../../components/table";
import MenuPopover from "../../components/MenuPopover";

// ----------------------------------------------------------------------

CoilSettingTableRow.propTypes = {
  row: PropTypes.object,
};

const MENU_OPTIONS = [
  {
    label: "Edit",
    icon: "eva:edit-fill",
    role: "edit",
  },
  {
    label: "Delete",
    icon: "fluent:delete-24-regular",
    color: "red",
  },
];

export default function CoilSettingTableRow({ row, handleStatusChange, setOpenEdit }) {
  const theme = useTheme();

  const { isActive, name, id, addedEmpName, lastUpdatedTime, modifiedEmpName } = row;
  const [active, setActive] = useState(isActive);
  const [showLoading, setShowLoading] = useState(false);
  const [open, setOpen] = useState(null);

  const handleOpen = (event) => {
    setOpen(event.currentTarget);
  };

  const handleClose = (event) => {
    setOpen(null);
    setOpenEdit(true);
  };

  return (
    <TableRow hover>
      <TableCell sx={{ display: "flex", alignItems: "left" }}>
        <Typography variant='subtitle2' noWrap>
          {name}
        </Typography>
      </TableCell>

      <TableCell align='left'>
        <Label
          variant={theme.palette.mode === "light" ? "ghost" : "filled"}
          color={active === false ? "error" : "success"}
          sx={{ textTransform: "capitalize", mr: 1 }}
        >
          {active ? "Active" : "Disabled"}
        </Label>
        {showLoading ? (
          <Icon
            icon='line-md:loading-twotone-loop'
            color={theme.palette.primary}
            width='25'
            inline
          />
        ) : (
          <Switch
            checked={active}
            onChange={async () => {
              setShowLoading(true);
              if (await handleStatusChange(id, !isActive)) {
                setActive(!active);
              }
              setShowLoading(false);
            }}
          />
        )}
      </TableCell>

      <TableCell align='left' sx={{ textTransform: "capitalize" }}>
        {id}
      </TableCell>

      <TableCell align='left'>{addedEmpName}</TableCell>

      <TableCell align='left'>
        {new Date(lastUpdatedTime).toDateString()} -{" "}
        {new Date(lastUpdatedTime).toLocaleTimeString()}
      </TableCell>

      <TableCell align='left'>{modifiedEmpName}</TableCell>
      <TableCell align='center'>
        <Button onClick={handleOpen}>
          <Iconify icon={"bi:three-dots-vertical"} />
        </Button>
        <MenuPopover
          open={Boolean(open)}
          anchorEl={open}
          arrow='right-top'
          onClose={handleClose}
          sx={{
            p: 0,
            mt: -5,
            ml: -5.5,
            "& .MuiMenuItem-root": {
              typography: "body2",
              borderRadius: 0.75,
            },
          }}
        >
          <Stack sx={{ p: 1 }}>
            {MENU_OPTIONS.map((option) => (
              <MenuItem key={option.label} onClick={handleClose} style={{ color: option?.color }}>
                <Iconify icon={option.icon} sx={{ mr: 3 }} />
                {option.label}
              </MenuItem>
            ))}
          </Stack>
        </MenuPopover>
      </TableCell>
    </TableRow>
  );
}
