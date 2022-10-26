import PropTypes from "prop-types";
import { useState } from "react";
import { Link as RouterLink } from 'react-router-dom';
// @mui

import { useTheme } from "@mui/material/styles";
import { Icon } from "@iconify/react";

import Switch from "@mui/material/Switch";
import {
    Avatar, Checkbox, TableRow, TableCell, Typography,
    MenuItem, Button, Stack, Link
} from "@mui/material";
// components
import Label from "../../components/Label";
import Iconify from "../../components/Iconify";
import { TableMoreMenu } from "../../components/table";
import MenuPopover from "../../components/MenuPopover";
import { deleteCoilItemList } from "../../redux/slices/coil";
import { PATH_ADMIN_ORG, PATH_SALE } from "../../routes/paths";
import { orderStatus, orderPriority } from './SaleConstants'
// ----------------------------------------------------------------------

OrderSettingTableRow.propTypes = {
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

export default function OrderSettingTableRow({
    row,
    handleStatusChange,
    setOpenEdit,
    setItemName,
    setId
}) {



    const theme = useTheme();
    const { date, priority, status, id, addedEmpName, lastUpdate, modifiedEmpName, customerName } = row;
    const [showLoading, setShowLoading] = useState(false);
    const [open, setOpen] = useState(null);
    const [statusColor, setStatusColor] = useState(undefined);
    const [statusMsg, setStatusMsg] = useState(undefined);

    const handleOpen = (event) => {
        setOpen(event.currentTarget);
    };

    const handleClose = (event) => {
        setOpen(null);
        setOpenEdit(true);
        setId(id);
    };

    const handleDelete = () => {
        deleteCoilItemList(id);
    };
    const linkToCustomer = PATH_SALE.order.view(id * 1);


    return (
        <TableRow hover>
            <TableCell sx={{ display: "flex", alignItems: "left" }}>
                <Link to={linkToCustomer} component={RouterLink}>
                    <Typography variant="subtitle2" noWrap>
                        # {id}
                    </Typography>
                </Link>
            </TableCell>

            <TableCell align='left'>
                {status === orderStatus.DRAFT &&
                    <Label
                        variant="filled"
                        color="warning"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Draft
                    </Label>
                }
                {status === orderStatus.PLANNED &&
                    <Label
                        variant="filled"
                        color="primary"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Planned
                    </Label>
                }
                {status === orderStatus.PROCESSED &&
                    <Label
                        variant="filled"
                        color="success"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Processed
                    </Label>
                }
                {status === orderStatus.VERIFIED &&
                    <Label
                        variant="filled"
                        color="info"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Verified
                    </Label>
                }
            </TableCell>

            <TableCell align='left' sx={{ textTransform: "capitalize" }}>
                {customerName}
            </TableCell>

            <TableCell align='left'>
                {priority === orderPriority.HIGH &&
                    <Label
                        variant="filled"
                        color="warning"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      High
                    </Label>
                }
                {priority === orderPriority.URGENT &&
                    <Label
                        variant="filled"
                       color="error"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Urgent
                    </Label>
                }
                {priority === orderPriority.LOW &&
                    <Label
                        variant="filled"
                       
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Low
                    </Label>
                }
                {priority === orderPriority.MEDIUM &&
                    <Label
                        variant="filled"
                        color="primary"
                        sx={{ textTransform: "capitalize", mr: 1 }}
                    >
                      Medium
                    </Label>
                }
            </TableCell>

            <TableCell align='left' sx={{ textTransform: "capitalize" }}>
                {addedEmpName}
            </TableCell>

            <TableCell align='left' sx={{ textTransform: "capitalize" }}>
            {new Date(lastUpdate).toDateString()} 
            </TableCell>


            <TableCell align='left' sx={{ textTransform: "capitalize" }}>
                {modifiedEmpName}
            </TableCell>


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
                        <MenuItem onClick={handleClose}>
                            <Iconify icon='eva:edit-fill' sx={{ mr: 3 }} />
                            Edit
                        </MenuItem>
                        <MenuItem onClick={handleDelete}>
                            <Iconify icon='fluent:delete-24-regular' sx={{ mr: 3 }} style={{ color: "red" }} />
                            Delete
                        </MenuItem>
                    </Stack>
                </MenuPopover>
            </TableCell>
        </TableRow>
    );
}
