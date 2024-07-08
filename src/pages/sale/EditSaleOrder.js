import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "../../redux/store";
import { getOrderById } from "src/redux/slices/saleOrder";
import { useParams } from "react-router-dom";
import Page from "src/components/Page";
import { Container } from "@mui/material";
import HeaderBreadcrumbs from "../../components/HeaderBreadcrumbs";
import InvoiceNewEditForm from "../../sections/@dashboard/invoice/new-edit-form";
import LoadingScreen from "../../components/LoadingScreen";
import { PATH_SALE } from "../../routes/paths";
import { getCustomerList } from "src/redux/slices/admin";
import useSettings from "src/hooks/useSettings";

export default function EditSaleOrder() {
  const dispatch = useDispatch();
  const { OrderById, isLoading } = useSelector((state) => state.saleOrder);
  const { customerList } = useSelector((state) => state.admin);

  const { id = "" } = useParams();
  const { themeStretch } = useSettings();

  useEffect(() => {
    dispatch(getOrderById(id));
    dispatch(getCustomerList());
  }, [dispatch]);

  return (
    <Page title="Sale Order: Edit order">
      <Container maxWidth={themeStretch ? false : "lg"}>
        <HeaderBreadcrumbs heading="Edit order" links={[{ name: "Order List", href: PATH_SALE.order.list }, { name: "Edit order" }]} />
        {isLoading ? <LoadingScreen /> : <InvoiceNewEditForm currentInvoice={OrderById} customerList={customerList} isEdit={true} />}
      </Container>
    </Page>
  );
}
