

// @mui
import {
    Box,
    Tab,
    Tabs,
    Card,
    Table,
    Switch,
    Button,
    Tooltip,
    Divider,
    TableBody,
    Container,
    IconButton,
    TableContainer,
    TablePagination,
    FormControlLabel,
  } from '@mui/material';
import Page from '../../components/Page';

import useSettings from '../../hooks/useSettings';

export default function Company() {
    const { themeStretch } = useSettings();

    return (
        <>
            <Page title="Item: List">
                <Container maxWidth={themeStretch ? false : 'lg'}>
                    Working on this
                </Container>
            </Page>
        </>
    )
}