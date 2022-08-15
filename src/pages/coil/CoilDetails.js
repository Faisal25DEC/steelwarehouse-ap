import { sentenceCase } from 'change-case';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
// @mui
import { alpha, styled, useTheme } from '@mui/material/styles';
import { Box, Tab, Card, Grid, Divider, Container, Typography, Stack } from '@mui/material';
import { Icon } from '@iconify/react';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { HOST_API } from '../../config';
// redux

import { getCoilDetails, downloadCoilPDF } from '../../redux/slices/coil';
import { useDispatch, useSelector } from '../../redux/store';
// routes
import { PATH_COIL, PATH_DASHBOARD } from '../../routes/paths';
// hooks
import useSettings from '../../hooks/useSettings';
// components
import Page from '../../components/Page';

import Markdown from '../../components/Markdown';
import { SkeletonProduct } from '../../components/skeleton';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// sections
import {
  ProductDetailsSummary,
  ProductDetailsReview,
  ProductDetailsCarousel,
} from '../../sections/@dashboard/e-commerce/product-details';





// ----------------------------------------------------------------------

export default function CoilDetails() {
  const theme = useTheme();
  const { themeStretch } = useSettings();
  const acToken = localStorage.getItem('accessToken');
  const dispatch = useDispatch();

  const { id = '' } = useParams();
  const coilImages = {
    images: [`${HOST_API}${id}/QR.png`,
    `${HOST_API}${id}/invoice.png`,
    `${HOST_API}${id}/vehicle.png`,
    `${HOST_API}${id}/testCer.png`

    ],
    accessToken: acToken
  }


  const { coilDetails, isLoading, error } = useSelector((state) => state.coil);
  useEffect(() => {
    dispatch(getCoilDetails(id));
  }, [dispatch, id]);
  
  const downloadPDF = ()=>{
    downloadCoilPDF(id, coilDetails.coilNumber);
  }
  return (
    <Page title="Coil: Coil Details">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Coil Details"
          links={[
            { name: 'List', href: PATH_COIL.list },
            {
              name: 'Details'
            }
          ]}
        />
        {!isLoading && (
          <>
            <Card>
              <Grid container>
                <Grid item xs={12} md={5} lg={6}>
                  <ProductDetailsCarousel product={coilImages} />
                  <Grid key={1} container xs={12} md={12}>
                    <Grid item xs={6} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', m: 1, p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.ys}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              YS
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>
                    <Grid item xs={6} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', m: 1, p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.uts}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              UTS
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>
                    <Grid item xs={6} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', m: 1, mt:2, p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.company}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Company
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>
                    <Grid item xs={6} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', m: 1, mt:2, p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.purpose}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Coil Purpose
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>
                  </Grid>



                </Grid>
                <Grid item xs={12} md={7} lg={6}>
                  <Grid container spacing={2} sx={{ p: 2 }}>
                  <Grid key={1} item xs={12} md={6}>
                      <Card sx={{  alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light, cursor:"pointer" }} onClick={downloadPDF}>
                        <Stack justifyContent="space-around"
  alignItems="center" >
                        <Icon icon="carbon:generate-pdf" fontSize={25} />
                      <Typography variant="body2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                      Download Coil PDF
                          </Typography>
                    
                    </Stack>
                      </Card>
                    </Grid>
                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.coilNumber}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Coil Number
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                   
                  </Grid>


                  <Grid container spacing={3} sx={{ p: 2 }}>
                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 3, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                           Durga Steel Industries
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Party
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 3, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 2, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.grossWeight} KG
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Gross Weight
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                  </Grid>
                  <Grid container spacing={2} sx={{ p: 2 }}>
                    <Grid item xs={12} md={12}>
                      <Card sx={{ p: 3, backgroundColor: theme.palette.primary.main }}>
                        <Stack direction="column" spacing={1} >

                          <Stack direction="row"
                            justifyContent="space-around"
                          >
                            <Typography variant="body2" sx={{ color: 'white' }} noWrap>
                              Current Weight
                            </Typography>


                            <Typography variant="body2" sx={{ color: 'white' }} noWrap>
                              <b>
                                {coilDetails.currentWeight} KG
                              </b>
                            </Typography>

                          </Stack>
                        </Stack>
                      </Card>
                    </Grid>
                  </Grid>

                  <Grid container spacing={2} sx={{ p: 2 }}>
                    <Grid item xs={12} md={12}>
                      <Card sx={{ p: 3, backgroundColor: theme.palette.primary.main }}>
                        <Stack direction="column" spacing={1} >

                          <Stack direction="row"
                            justifyContent="space-around"
                          >
                            <Typography variant="body2" sx={{ color: 'white' }} noWrap>
                              Net Weight
                            </Typography>


                            <Typography variant="body2" sx={{ color: 'white' }} noWrap>
                              <b>
                                {coilDetails.netWeight} KG
                              </b>
                            </Typography>

                          </Stack>
                        </Stack>
                      </Card>
                    </Grid>
                  </Grid>



                  <Grid container spacing={2} sx={{ p: 2 }}>
                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.thick}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Thick in mm
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 2, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.width}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Width in mm
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                  </Grid>


                  <Grid container spacing={3} sx={{ p: 2 }}>
                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.make}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Make
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 2, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.type}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Item
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                  </Grid>

                  <Grid container spacing={3} sx={{ p: 2 }}>
                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.grade}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Grade
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 2, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.subGrade ? coilDetails.subGrade : "--"}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Sub Grade
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>
                    
                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 2, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                          {new Date(coilDetails.addedDate).toLocaleDateString()} - {new Date(coilDetails.addedDate).toLocaleTimeString()}

                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                              Inward Date
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                    <Grid key={1} item xs={12} md={6}>
                      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: theme.palette.primary.light }}>
                        <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 2, alignItems: 'center' }}>
                          <Typography variant="subtitle2" noWrap sx={{ color: 'black', textAlign: 'center' }}>
                            {coilDetails.vehicleNumber}
                          </Typography>
                          <Box sx={{ flexGrow: 1, minWidth: 0, pl: 2, pr: 1, alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: 'black', textAlign: 'center' }} noWrap>
                             Vehicle Number
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Grid>

                  </Grid>


                </Grid>
              </Grid>
            </Card>




          </>
        )}

        {isLoading && <SkeletonProduct />}

        {error && <Typography variant="h6">404 Coil not found</Typography>}
      </Container>
    </Page >
  );
}
