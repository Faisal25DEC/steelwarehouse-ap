import PropTypes from 'prop-types';
import { useState } from 'react';
// @mui
import {
    Paper,
    Table,
    Collapse,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
    Typography,
    IconButton,
    Switch
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Icon } from '@iconify/react';
// components
import Iconify from '../../components/Iconify';
import Label from '../../components/Label';
import CoilSettingTableRow from './CoilSettingTableRow';
// ----------------------------------------------------------------------

CollapsibleTableRow.propTypes = {
    row: PropTypes.object
};

export default function CollapsibleTableRow(props) {
    const { row, handleStatusChange } = props;
    const theme = useTheme();

    const [open, setOpen] = useState(false);
    const { isActive, name, id, addedEmpName, lastUpdatedTime, modifiedEmpName } = row;
    const [active, setActive] = useState(isActive);
    const [showLoading, setShowLoading] = useState(false);

    return (
        <>
            <TableRow>
                <TableCell>
                    {row.subGradeResponseList.length !== 0 ?
                        <IconButton size="small" color={open ? 'primary' : 'default'} onClick={() => setOpen(!open)}>
                            <Iconify icon={open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'} />
                        </IconButton>
                        :
                        ""
                    }
                </TableCell>
                <TableCell component="th" scope="row">
                    {row.name}
                </TableCell>
                <TableCell >
                    <Label
                        variant={theme.palette.mode === 'light' ? 'ghost' : 'filled'}
                        color={active === false ? 'error' : 'success'}
                        sx={{ textTransform: 'capitalize', mr: 1 }}
                    >
                        {active ? "Active" : "Disabled"}
                    </Label>
                    {showLoading ? <Icon icon="line-md:loading-twotone-loop" color={theme.palette.primary} width="25" inline /> :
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
                    }
                </TableCell>
                <TableCell >{row.id}</TableCell>
                <TableCell >{row.addedEmpName}</TableCell>
                <TableCell > {new Date(row.lastUpdatedTime).toDateString()} - {new Date(row.lastUpdatedTime).toLocaleTimeString()}</TableCell>
                <TableCell >{row.modifiedEmpName}</TableCell>
            </TableRow>
            {row.subGradeResponseList.length !== 0 ?
                <TableRow>
                    <TableCell sx={{ py: 0 }} colSpan={8}>
                        <Collapse in={open} unmountOnExit>
                            <Paper sx={{ px: 1, py: 2, mb: 3, borderRadius: 1.5, boxShadow: (theme) => theme.customShadows.z8 }}>
                                <Typography variant="h6" sx={{ m: 2, mt: 0 }}>
                                    Sub Grade
                                </Typography>
                                <Table size="small" aria-label="purchases">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Name</TableCell>
                                            <TableCell>Status</TableCell>
                                            <TableCell >ID</TableCell>
                                            <TableCell >Added By</TableCell>
                                            <TableCell >Last Modified Date</TableCell>
                                            <TableCell >Last Modified By</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {row.subGradeResponseList.map((subgrade) => (
                                      
                                            <TableRow key={subgrade.id}>
                                                <TableCell>
                                                    {subgrade.name}
                                                </TableCell>
                                                <TableCell>  
                                                    <Label
                                                    variant={theme.palette.mode === 'light' ? 'ghost' : 'filled'}
                                                    color={subgrade.isActive === false ? 'error' : 'success'}
                                                    sx={{ textTransform: 'capitalize', mr: 1 }}
                                                >
                                                    {subgrade.isActive === true ? "Active" : "Disabled"}
                                                </Label>
                                                    {showLoading ? <Icon icon="line-md:loading-twotone-loop" color={theme.palette.primary} width="25" inline /> :
                                                        <Switch
                                                            checked={subgrade.isActive}
                                                            onChange={async () => {
                                                                setShowLoading(true);
                                                                if (await handleStatusChange(subgrade.id, !subgrade.isActive, true)) {
                                                                    // subgrade.isActive = !subgrade.isActive;
                                                                }
                                                                setShowLoading(false);
                                                            }}
                                                        />
                                                    }</TableCell>
                                                <TableCell >{subgrade.id}</TableCell>
                                                <TableCell >{subgrade.addedEmpName}</TableCell>
                                                <TableCell >{new Date(subgrade.lastUpdatedTime).toDateString()} - {new Date(subgrade.lastUpdatedTime).toLocaleTimeString()}</TableCell>
                                                <TableCell >{subgrade.modifiedEmpName}</TableCell>
                                            </TableRow>
                                        ))}

                                    </TableBody>
                                </Table>
                            </Paper>
                        </Collapse>
                    </TableCell>
                </TableRow>
                : ""}
        </>
    );
}
