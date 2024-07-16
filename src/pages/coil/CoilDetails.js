import { sentenceCase } from "change-case";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
// @mui
import { alpha, styled, useTheme } from "@mui/material/styles";
import {
  Box,
  Tab,
  Card,
  Grid,
  Divider,
  Container,
  Typography,
  Stack,
  Button,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import { HOST_API } from "../../config";
// redux

import { getCoilDetails, downloadCoilPDF } from "../../redux/slices/coil";
import { useDispatch, useSelector } from "../../redux/store";
// routes
import { PATH_COIL, PATH_DASHBOARD } from "../../routes/paths";
// hooks
import useSettings from "../../hooks/useSettings";
// components
import Page from "../../components/Page";

import Markdown from "../../components/Markdown";
import { SkeletonProduct } from "../../components/skeleton";
import HeaderBreadcrumbs from "../../components/HeaderBreadcrumbs";
// sections
import {
  ProductDetailsSummary,
  ProductDetailsReview,
  ProductDetailsCarousel,
} from "../../sections/@dashboard/e-commerce/product-details";

// ----------------------------------------------------------------------

export default function CoilDetails() {
  const theme = useTheme();
  const { themeStretch } = useSettings();
  const acToken = localStorage.getItem("accessToken");
  const dispatch = useDispatch();

  const { id = "" } = useParams();
  const coilImages = {
    images: [
      // "https://cdn.pixabay.com/photo/2014/06/03/19/38/board-361516_640.jpg",
      // "https://cdn.pixabay.com/photo/2014/06/03/19/38/board-361516_640.jpg",
      // "https://cdn.pixabay.com/photo/2014/06/03/19/38/board-361516_640.jpg",
      `${HOST_API}${id}/QR.png`,
      `${HOST_API}${id}/invoice.png`,
      `${HOST_API}${id}/vehicle.png`,
      `${HOST_API}${id}/testCer.png`,
    ],
    accessToken: acToken,
  };

  const { coilDetails, isLoading, error } = useSelector((state) => state.coil);
  // const coilDetails = {};
  // const isLoading = false;
  // const error = undefined;

  useEffect(() => {
    dispatch(getCoilDetails(id));
  }, [dispatch, id]);

  const downloadPDF = () => {
    downloadCoilPDF(id, coilDetails.coilNumber);
  };
  return (
    <Page title="Coil: Coil Details">
      <Container maxWidth={themeStretch ? false : "lg"}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <HeaderBreadcrumbs
            heading="Coil Details"
            links={[
              { name: "List", href: PATH_COIL.list },
              {
                name: "Details",
              },
            ]}
          />
          <Button
            size="large"
            variant="contained"
            color="primary"
            onClick={downloadPDF}
          >
            <Stack direction="row" spacing={1} alignItems={"center"}>
              <Icon icon="carbon:generate-pdf" fontSize={25} />
              <Typography variant="button">Download</Typography>
            </Stack>
          </Button>
        </Stack>
        {!isLoading && (
          <>
            <Card>
              <Grid container>
                <Grid item xs={12} md={5} lg={6}>
                  <ProductDetailsCarousel product={coilImages} />
                </Grid>
                <Grid item xs={12} md={7} lg={6}>
                  <Stack>
                    <Card
                      sx={{
                        alignItems: "center",
                        p: 2,
                        m: 1,
                        backgroundColor: theme.palette.primary.common,
                      }}
                    >
                      <Typography fontSize={18} fontWeight={"bold"}>
                        Information
                      </Typography>

                      <Box mt={2} container xs={12} md={12}>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Coil Number
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.coilNumber ||
                              "12333333333333333312313131313131313"}
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Party
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            Durga Steel Industries
                          </Typography>
                        </Box>

                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            YS
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.ys || 0}
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            UTS
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.uts || 0}
                          </Typography>
                        </Box>

                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Make
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.make || "what is make"}
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Item
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.type}
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Grade
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.grade}
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Sub Grade
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.subGrade ? coilDetails.subGrade : "--"}
                          </Typography>
                        </Box>
                      </Box>
                    </Card>

                    <Card
                      sx={{
                        height: "100%",
                        alignItems: "center",
                        p: 2,
                        m: 1,
                        backgroundColor: theme.palette.primary.common,
                      }}
                    >
                      <Typography fontSize={18} fontWeight={"bold"}>
                        Dimension
                      </Typography>

                      <Box mt={2} container xs={12} md={12}>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Thickness
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.thick || 0} mm
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Width
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.width || 0} mm
                          </Typography>
                        </Box>

                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Gross Weight
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.grossWeight} KG
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Current Weight
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            <b>{coilDetails.currentWeight} KG</b>
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Net Weight
                          </Typography>

                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            <b>{coilDetails.netWeight} KG</b>
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                    <Card
                      sx={{
                        height: "100%",
                        alignItems: "center",
                        p: 2,
                        m: 1,
                        backgroundColor: theme.palette.primary.common,
                      }}
                    >
                      <Typography fontSize={18} fontWeight={"bold"}>
                        Additional Details
                      </Typography>

                      <Box mt={2} container xs={12} md={12}>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Inward Date
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {new Date(
                              coilDetails.addedDate
                            ).toLocaleDateString()}{" "}
                            -{" "}
                            {new Date(
                              coilDetails.addedDate
                            ).toLocaleTimeString()}
                          </Typography>
                        </Box>
                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Vehicle Number
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.vehicleNumber}
                          </Typography>
                        </Box>

                        <Box
                          mt={1}
                          display="flex"
                          sx={{
                            flexGrow: 1,
                            minWidth: 0,
                            pl: 1,
                            pr: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "black", textAlign: "center" }}
                            noWrap
                          >
                            Coil Purpose
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            noWrap
                            sx={{ color: "black", textAlign: "center" }}
                          >
                            {coilDetails.purpose || "Purpose"}
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Stack>
                </Grid>
              </Grid>
            </Card>
          </>
        )}

        {isLoading && <SkeletonProduct />}

        {error && <Typography variant="h6">404 Coil not found</Typography>}
      </Container>
    </Page>
  );
}
